// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/*
 * Endereço do site e caminho base.
 *
 * Não é preciso editar nada aqui: na publicação pelo GitHub Actions
 * (.github/workflows/deploy.yml) o próprio GitHub informa o endereço certo,
 * seja ele:
 *   - https://usuario.github.io/            (repositório "usuario.github.io")
 *   - https://usuario.github.io/repositorio/ (qualquer outro nome de repositório)
 *   - https://www.seudominio.com.br/          (domínio próprio configurado no GitHub Pages)
 */
const site = process.env.SITE || undefined;
const base = process.env.BASE_PATH || '/';

/**
 * Preenche automaticamente o repositório do painel /admin (Sveltia CMS)
 * com o nome do repositório do GitHub em que o site está sendo publicado.
 * @returns {import('astro').AstroIntegration}
 */
function configurarPainelAdmin() {
  return {
    name: 'configurar-painel-admin',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const repo = process.env.GITHUB_REPOSITORY;
        const arquivo = new URL('admin/config.yml', dir);
        let texto = await readFile(arquivo, 'utf8');
        if (repo) {
          texto = texto.replace(/^([ \t]*repo:).*$/m, `$1 ${repo}`);
          logger.info(`Painel /admin conectado ao repositório ${repo}`);
        }
        if (site) {
          // Endereço público do site, usado pelos links "Ver no site" do painel.
          const enderecoCompleto = new URL(base, site).href;
          texto = texto.replace(/^site_url:.*\n?/m, '');
          texto = texto.replace(/^(app_title:.*)$/m, `$1\nsite_url: ${enderecoCompleto}`);
        }
        await writeFile(arquivo, texto);
      },
    },
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [configurarPainelAdmin()],
  vite: {
    plugins: [tailwindcss()],
  },
});
