import { expect, test } from '@playwright/test'

test.describe('navegação', () => {
  test('a raiz leva ao português', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/pt$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Produção audiovisual')
  })

  test('a página inicial mostra trabalhos, sobre, serviços e contato', async ({ page }) => {
    await page.goto('/pt')
    await expect(page.getByRole('heading', { level: 2, name: 'Trabalhos' })).toBeVisible()
    await expect(page.locator('#trabalhos article:visible')).toHaveCount(3)
    await expect(page.locator('#sobre')).toContainText('Do planejamento à edição')
    await expect(page.locator('#trabalhos article').first()).toContainText('novembro de 2026')
    await expect(page.locator('#servicos li')).toHaveCount(9)
    await expect(page.getByRole('heading', { name: 'Como funciona' })).toBeVisible()
    await expect(page.locator('#processo li')).toHaveCount(5)
    await expect(
      page.getByRole('heading', { name: 'Vamos conversar sobre o seu projeto.' }),
    ).toBeVisible()
  })

  test('mostra 3 trabalhos e abre o restante em "Ver mais"', async ({ page }) => {
    await page.goto('/pt')
    const trabalhos = page.locator('#trabalhos')
    await expect(trabalhos.locator('article:visible')).toHaveCount(3)
    const verMais = trabalhos.getByRole('button', { name: 'Ver mais trabalhos (8)' })
    await expect(verMais).toHaveAttribute('aria-expanded', 'false')
    await verMais.click()
    await expect(trabalhos.locator('article:visible')).toHaveCount(11)
    await expect(trabalhos.getByRole('button', { name: 'Ver menos' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(trabalhos.getByRole('link', { name: /^Janaína Moura Bayma/ })).toBeFocused()
    await trabalhos.getByRole('button', { name: 'Ver menos' }).click()
    await expect(trabalhos.locator('article:visible')).toHaveCount(3)
  })

  test('na home, cada frame abre a prévia da publicação', async ({ page }) => {
    await page.goto('/pt')
    const linha = page.locator('#trabalhos article').first()
    const frames = linha.getByRole('button', { name: /Ver prévia/ })
    await expect(frames).toHaveCount(3)
    await frames.first().click()
    const preview = page.getByRole('dialog')
    await expect(preview).toBeVisible()
    await expect(preview.locator('iframe')).toHaveAttribute(
      'src',
      'https://www.instagram.com/reel/DfF5i4RswKd/embed/',
    )
    await page.keyboard.press('Escape')
    await expect(preview).toBeHidden()
    await expect(frames.first()).toBeFocused()
    await expect(linha.getByRole('link', { name: /^Dr\. Felipe Bayma/ })).toHaveAttribute(
      'href',
      '/pt/projetos/bayma-advocacia',
    )
  })

  test('o contato tem WhatsApp e telefone clicáveis, sem e-mail', async ({ page }) => {
    await page.goto('/pt')
    const contato = page.locator('#contato')
    await expect(contato.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/5561993774395/,
    )
    await expect(contato.getByRole('link', { name: /Telefone/ })).toHaveAttribute(
      'href',
      'tel:+5561993774395',
    )
    await expect(contato).toContainText('(61) 99377-4395')
    await expect(contato.locator('a[href^="mailto:"]')).toHaveCount(0)
  })

  test('abre o detalhe de um trabalho e a prévia com link para o Instagram', async ({ page }) => {
    await page.goto('/pt')
    await page
      .locator('#trabalhos')
      .getByRole('link', { name: /^Dr\. Felipe Bayma/ })
      .click()
    await expect(page).toHaveURL(/\/pt\/projetos\/bayma-advocacia$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Dr. Felipe Bayma' })).toBeVisible()
    const publicacoes = page
      .getByRole('region', { name: 'Publicações' })
      .getByRole('button', { name: /Ver prévia/ })
    await expect(publicacoes).toHaveCount(3)
    await publicacoes.first().click()
    const preview = page.getByRole('dialog')
    await expect(preview.getByRole('heading')).toHaveText('Dr. Felipe Bayma · Reel 01')
    const instagram = preview.getByRole('link', { name: /Abrir no Instagram/ })
    await expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/reel/DfF5i4RswKd/')
    await expect(instagram).toHaveAttribute('target', '_blank')
    await preview.getByRole('button', { name: 'Fechar prévia' }).click()
    await expect(preview).toBeHidden()
    await expect(page.getByRole('link', { name: /Próximo trabalho/ })).toBeVisible()
  })

  test('vídeos locais (perfil privado) tocam no próprio site', async ({ page }) => {
    await page.goto('/pt/projetos/ijmelc')
    await expect(page.getByRole('link', { name: /@institutojardinsmangueiral/ })).toHaveAttribute(
      'href',
      'https://www.instagram.com/institutojardinsmangueiral/',
    )
    const videos = page
      .getByRole('region', { name: 'Publicações' })
      .getByRole('button', { name: /Ver prévia/ })
    await expect(videos).toHaveCount(3)
    await videos.nth(1).click()
    const preview = page.getByRole('dialog')
    const video = preview.locator('video')
    await expect(video).toHaveAttribute('src', '/trabalhos/ijmelc/video-02.mp4')
    await expect(video).toHaveAttribute('controls', '')
    await expect(preview.locator('iframe')).toHaveCount(0)
    await expect(preview.getByRole('link', { name: /Abrir no Instagram/ })).toHaveCount(0)
    const resposta = await page.request.get('/trabalhos/ijmelc/video-02.mp4', {
      headers: { Range: 'bytes=0-1023' },
    })
    expect(resposta.status()).toBeLessThan(300)
  })

  test('linha com mais de 4 publicações mostra 3 frames e o bloco "+N"', async ({ page }) => {
    await page.goto('/pt')
    const linha = page.locator('#trabalhos article').nth(1)
    await expect(linha.getByRole('button', { name: /Ver prévia/ })).toHaveCount(3)
    const mais = linha.getByRole('link', {
      name: 'Dra. Isadora França Neves: ver as 9 publicações',
    })
    await expect(mais).toContainText('+6')
    await expect(mais).toHaveAttribute('href', '/pt/projetos/isadora-franca')
  })

  test('o detalhe mostra a posição na série e onde assistir', async ({ page }) => {
    await page.goto('/pt/projetos/isadora-franca')
    await expect(page.getByText('Trabalho 2 de 11')).toBeAttached()
    await expect(page.getByRole('heading', { name: 'Onde assistir' })).toBeVisible()
    await expect(page.getByText(/original fica no Instagram/)).toBeVisible()
    await page.goto('/pt/projetos/ijmelc')
    await expect(page.getByText('Os vídeos tocam aqui mesmo, com som e controles.')).toBeVisible()
  })

  test('mostra os depoimentos reais no build de produção', async ({ page }) => {
    await page.goto('/pt')
    const secao = page.locator('#depoimentos')
    await expect(secao).toHaveCount(1)
    await expect(secao.getByText('Lucas Martins')).toBeVisible()
    await expect(secao.getByText('Mariana Costa')).toBeVisible()
    await expect(secao.getByText('Beatriz Almeida')).toBeVisible()
  })

  test('mostra a página não encontrada no idioma certo', async ({ page }) => {
    const resposta = await page.goto('/en/nada-aqui')
    expect(resposta?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'This page has left the frame.',
    )
  })

  test('slug inexistente responde 404', async ({ page }) => {
    const resposta = await page.goto('/pt/projetos/nao-existe')
    expect(resposta?.status()).toBe(404)
  })
})

test.describe('hero', () => {
  test('imagem do trabalho, pedido de orçamento e clientes', async ({ page }) => {
    await page.goto('/pt')
    const hero = page.locator('section[aria-labelledby="hero-titulo"]')
    await expect(hero).toContainText('Matheus dos Santos Lucas · Videomaker')
    await expect(hero).toContainText('Trabalho para Dra. Isadora França Neves')
    await expect(
      hero.getByRole('link', { name: /Ver trabalho: Dra\. Isadora França Neves/ }),
    ).toHaveAttribute('href', '/pt/projetos/isadora-franca')
    const orcamento = hero.getByRole('link', { name: /Pedir orçamento/ })
    await expect(orcamento).toHaveAttribute('href', /^https:\/\/wa\.me\/5561993774395\?text=/)
    await expect(orcamento).toHaveAttribute('target', '_blank')
    await expect(hero.getByRole('list').getByRole('link')).toHaveCount(11)
  })

  test('o tríptico mostra os três destaques do perfil, cada um levando ao trabalho', async ({
    page,
  }) => {
    await page.goto('/pt')
    const hero = page.locator('section[aria-labelledby="hero-titulo"]')
    await expect(hero.getByRole('link', { name: /Ver trabalho: / })).toHaveCount(3)
    await expect(hero.getByRole('link', { name: /Ver trabalho: Ritmo de Rua/ })).toHaveAttribute(
      'href',
      '/pt/projetos/ritmo-de-rua',
    )
  })
})

test.describe('preferências', () => {
  test('troca o idioma mantendo a página e o tema', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/pt/projetos/isadora-franca')
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    await page.getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL(/\/en\/projetos\/isadora-franca$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByText('Lawyer, professor and speaker')).toBeVisible()
    await expect(page.locator('html')).not.toHaveClass(/dark/)
  })

  test('segue o tema do sistema na primeira visita', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/pt')
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('guarda o tema escolhido entre visitas e idiomas', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/pt')
    await page.getByRole('button', { name: 'Usar tema claro' }).click()
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    await page.reload()
    await expect(page.locator('html')).not.toHaveClass(/dark/)

    await page.goto('/en')
    await expect(page.locator('html')).not.toHaveClass(/dark/)
    await expect(page.getByRole('button', { name: 'Use dark theme' })).toBeVisible()
  })
})

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'só em telas pequenas')

  test('o menu abre, navega e fecha', async ({ page }) => {
    await page.goto('/pt')
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    const menu = page.getByRole('dialog')
    await expect(menu).toBeVisible()
    await menu.getByRole('link', { name: 'Contato' }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/#contato$/)
  })

  test('não há rolagem horizontal, da largura mínima (320 px) para cima', async ({ page }) => {
    for (const largura of [320, 390, 412]) {
      await page.setViewportSize({ width: largura, height: 800 })
      for (const caminho of ['/pt', '/en/projetos/bayma-advocacia']) {
        await page.goto(caminho)
        const excesso = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        )
        expect(excesso, `${caminho} em ${largura} px`).toBeLessThanOrEqual(0)
      }
    }
  })
})
