# Site acadêmico bilíngue (Astro + Sveltia CMS)

Site acadêmico estático, em português (padrão) e inglês, com painel de edição visual e publicação automática no GitHub Pages.

> **Professor(a):** o passo a passo sem termos técnicos está em **[GUIA_DO_PROFESSOR.md](GUIA_DO_PROFESSOR.md)**.

## Tecnologias

- **[Astro 7](https://astro.build)**: gera o site estático, com coleções de conteúdo em `src/content.config.ts`.
- **[Tailwind CSS 4](https://tailwindcss.com)** + `@tailwindcss/typography`. O tema (cores e fontes) fica em `src/styles/global.css`.
- **[Sveltia CMS](https://sveltiacms.app)**: painel em `/admin`, configurado em `public/admin/config.yml`, com login por token do GitHub.
- **GitHub Actions**: `.github/workflows/deploy.yml` gera e publica o site a cada push em `main`/`master`.

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (Node 22.23+; o CI usa a versão de `.nvmrc`) |
| `npm run dev` | Servidor local em `http://localhost:4321` |
| `npm run check` | Verificação de tipos (`astro check`) |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve o `dist/` localmente |

Para editar o conteúdo localmente pelo painel, rode `npm run dev`, abra `http://localhost:4321/admin/index.html` no Chrome ou Edge e escolha **Trabalhar com Repositório Local**.

## Estrutura

```
public/admin/            Painel (Sveltia CMS): index.html + config.yml
public/uploads/          Fotos e arquivos enviados pelo painel
src/content/             Conteúdo em JSON (editado pelo painel)
  site/perfil.json         Barra lateral (perfil, CV, links)
  paginas/*.json           Início, galeria, pesquisa, estudantes, ensino, contato
  publicacoes/*.json       Uma publicação por arquivo
  estudantes/*.json        Um estudante por arquivo
  disciplinas/*.json       Uma disciplina por arquivo (com a lista de materiais)
src/content.config.ts    Esquemas tolerantes: campo vazio ou inválido nunca quebra o build
src/i18n/ui.ts           Textos fixos da interface (PT/EN) e mapa de rotas
src/views/               Páginas, compartilhadas entre PT e EN
src/pages/               Rotas: /, /pesquisa/, … e /en/, /en/research/, …
src/components/          Barra lateral, cabeçalho, carrossel, botões de recurso, ícones
```

## Decisões importantes

- **Endereço e caminho base automáticos.** O workflow passa `SITE` e `BASE_PATH` vindos de `actions/configure-pages`, e `astro.config.mjs` os usa. Funciona igual para `usuario.github.io`, `usuario.github.io/repo/` e domínio próprio. Os caminhos `/uploads/...` gravados pelo CMS recebem o prefixo base em tempo de build (`url()` em `src/lib/utils.ts`), inclusive dentro de textos em Markdown.
- **Repositório do CMS automático.** Uma integração em `astro.config.mjs` grava `backend.repo` (a partir de `GITHUB_REPOSITORY`) e `site_url` no `dist/admin/config.yml` publicado.
- **Idioma.** Português é o padrão. O seletor PT | EN leva à página equivalente, mantém a âncora `#` e grava a escolha em `localStorage` (`site-lang`). Um script inline no `<head>` respeita essa escolha nas visitas seguintes. Campos `_en` vazios caem para `_pt`.
- **Botões de recurso** (`src/components/ResourceButtons.astro`). Arquivo enviado → "Baixar PDF"; link do Drive → "Acessar no Google Drive"; YouTube → "Assistir ao vídeo"; DOI/arXiv → rótulos próprios.
- **Formulário de contato.** Usa Formspree ou Web3Forms (via `fetch`, com mensagens de sucesso e erro) ou, sem configuração, `mailto:`.
- **Imagens.** O Sveltia converte fotos para WebP com no máximo 2000 px antes do envio. O limite é de 20 MB por arquivo.
# mateusfam.github.io
