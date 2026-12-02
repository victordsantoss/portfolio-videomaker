import { expect, test } from '@playwright/test'

test.describe('navegação', () => {
  test('a raiz leva ao português', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/pt$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Vídeos profissionais')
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
    const verMais = trabalhos.getByRole('button', { name: 'Ver mais trabalhos (4)' })
    await expect(verMais).toHaveAttribute('aria-expanded', 'false')
    await verMais.click()
    await expect(trabalhos.locator('article:visible')).toHaveCount(7)
    await expect(trabalhos.getByRole('button', { name: 'Ver menos' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(trabalhos.getByRole('link', { name: /^Janyana Bayma/ })).toBeFocused()
    await trabalhos.getByRole('button', { name: 'Ver menos' }).click()
    await expect(trabalhos.locator('article:visible')).toHaveCount(3)
  })

  test('na home, cada frame é um link próprio para a publicação', async ({ page }) => {
    await page.goto('/pt')
    const linha = page.locator('#trabalhos article').first()
    const frames = linha.locator('a[href^="https://www.instagram.com/"]')
    await expect(frames).toHaveCount(4)
    await expect(frames.first()).toHaveAttribute('target', '_blank')
    await expect(linha.getByRole('link', { name: /^Bayma Advocacia/ })).toHaveAttribute(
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

  test('abre o detalhe de um trabalho e leva às publicações no Instagram', async ({ page }) => {
    await page.goto('/pt')
    await page
      .locator('#trabalhos')
      .getByRole('link', { name: /^Bayma Advocacia/ })
      .click()
    await expect(page).toHaveURL(/\/pt\/projetos\/bayma-advocacia$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Bayma Advocacia' })).toBeVisible()
    const publicacoes = page
      .getByRole('region', { name: 'Publicações' })
      .locator('a[href^="https://www.instagram.com/"][target="_blank"]')
    await expect(publicacoes).toHaveCount(4)
    await expect(publicacoes.first()).toHaveAttribute(
      'href',
      'https://www.instagram.com/reel/DfF5i4RswKd/',
    )
    await expect(page.getByRole('link', { name: /Próximo trabalho/ })).toBeVisible()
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
    await expect(hero).toContainText('Trabalho para Isadora França')
    await expect(hero.getByRole('link', { name: /Ver trabalho: Isadora França/ })).toHaveAttribute(
      'href',
      '/pt/projetos/isadora-franca',
    )
    const orcamento = hero.getByRole('link', { name: /Pedir orçamento/ })
    await expect(orcamento).toHaveAttribute('href', /^https:\/\/wa\.me\/5561993774395\?text=/)
    await expect(orcamento).toHaveAttribute('target', '_blank')
    await expect(hero.getByRole('list').getByRole('link')).toHaveCount(7)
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
