/**
 * Estrutura dos dados do site.
 *
 * Os arquivos em src/content/ são editados pelo painel /admin (Sveltia CMS).
 * Os esquemas abaixo são propositalmente tolerantes: um campo vazio ou
 * preenchido de forma inesperada vira um valor em branco em vez de quebrar a
 * publicação do site.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texto opcional: vazio, nulo ou ausente vira "". */
const texto = () =>
  z
    .unknown()
    .optional()
    .transform((v) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : ''));

/** Número inteiro opcional (aceita "2024" ou 2024); inválido vira null. */
const numero = () =>
  z.unknown().optional().transform((v) => {
    const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() ? Number(v) : NaN;
    return Number.isFinite(n) ? Math.trunc(n) : null;
  });

/** Verdadeiro/falso opcional. */
const sim = () => z.unknown().optional().transform((v) => v === true || v === 'true');

/** Lista opcional: itens inválidos são descartados em vez de quebrar o site. */
const lista = <T extends z.ZodType>(item: T) =>
  z.unknown().optional().transform((v) => {
    if (!Array.isArray(v)) return [] as z.output<T>[];
    return v.flatMap((x) => {
      const r = item.safeParse(x);
      return r.success ? [r.data as z.output<T>] : [];
    });
  });

/** Valor de uma lista de opções, com valor padrão se vier algo diferente. */
const opcao = <const T extends readonly [string, ...string[]]>(valores: T, padrao: T[number]) =>
  z.unknown().optional().transform((v) => ((valores as readonly unknown[]).includes(v) ? (v as T[number]) : padrao));

/** Carrega um único arquivo JSON como coleção de uma entrada só. */
const arquivoUnico = (pasta: string, arquivo: string) => glob({ pattern: arquivo, base: `./src/content/${pasta}` });

/** Carrega todos os arquivos JSON de uma pasta. */
const pasta = (nome: string) => glob({ pattern: '**/*.json', base: `./src/content/${nome}` });

/* ------------------------------------------------------------------ */

const perfil = defineCollection({
  loader: arquivoUnico('site', 'perfil.json'),
  schema: z.object({
    nome: texto(),
    nome_curto: texto(),
    foto: texto(),
    cargo_pt: texto(),
    cargo_en: texto(),
    departamento_pt: texto(),
    departamento_en: texto(),
    instituicao_pt: texto(),
    instituicao_en: texto(),
    endereco_pt: texto(),
    endereco_en: texto(),
    cv_pt: texto(),
    cv_en: texto(),
    email: texto(),
    lattes: texto(),
    orcid: texto(),
    scholar: texto(),
    arxiv: texto(),
    inspire: texto(),
    github: texto(),
    outros_links: lista(z.object({ nome: texto(), url: texto() })),
    nome_nas_publicacoes: texto(),
    descricao_site_pt: texto(),
    descricao_site_en: texto(),
  }),
});

const inicio = defineCollection({
  loader: arquivoUnico('paginas', 'inicio.json'),
  schema: z.object({
    titulo_pt: texto(),
    titulo_en: texto(),
    texto_pt: texto(),
    texto_en: texto(),
    destaques: lista(
      z.object({
        data: texto(),
        texto_pt: texto(),
        texto_en: texto(),
        link: texto(),
      }),
    ),
  }),
});

const galeria = defineCollection({
  loader: arquivoUnico('paginas', 'galeria.json'),
  schema: z.object({
    fotos: lista(
      z.object({
        imagem: texto(),
        legenda_pt: texto(),
        legenda_en: texto(),
      }),
    ),
  }),
});

const pesquisa = defineCollection({
  loader: arquivoUnico('paginas', 'pesquisa.json'),
  schema: z.object({
    introducao_pt: texto(),
    introducao_en: texto(),
    linhas: lista(
      z.object({
        titulo_pt: texto(),
        titulo_en: texto(),
        descricao_pt: texto(),
        descricao_en: texto(),
        imagem: texto(),
      }),
    ),
  }),
});

const paginaEstudantes = defineCollection({
  loader: arquivoUnico('paginas', 'estudantes.json'),
  schema: z.object({
    introducao_pt: texto(),
    introducao_en: texto(),
  }),
});

const paginaEnsino = defineCollection({
  loader: arquivoUnico('paginas', 'ensino.json'),
  schema: z.object({
    introducao_pt: texto(),
    introducao_en: texto(),
  }),
});

const contato = defineCollection({
  loader: arquivoUnico('paginas', 'contato.json'),
  schema: z.object({
    introducao_pt: texto(),
    introducao_en: texto(),
    email: texto(),
    telefone: texto(),
    sala_pt: texto(),
    sala_en: texto(),
    endereco_pt: texto(),
    endereco_en: texto(),
    horario_pt: texto(),
    horario_en: texto(),
    como_chegar_pt: texto(),
    como_chegar_en: texto(),
    mapa: texto(),
    link_mapa: texto(),
    formulario_servico: opcao(['email', 'formspree', 'web3forms'] as const, 'email'),
    formulario_codigo: texto(),
  }),
});

export const TIPOS_PUBLICACAO = ['artigo', 'preprint', 'congresso', 'livro', 'capitulo', 'tese', 'outro'] as const;

const publicacoes = defineCollection({
  loader: pasta('publicacoes'),
  schema: z.object({
    titulo: texto(),
    autores: texto(),
    ano: numero(),
    tipo: opcao(TIPOS_PUBLICACAO, 'artigo'),
    revista: texto(),
    detalhes: texto(),
    resumo: texto(),
    link: texto(),
    arxiv: texto(),
    pdf: texto(),
    drive: texto(),
  }),
});

export const CATEGORIAS_ESTUDANTE = ['posdoc', 'doutorado', 'mestrado', 'ic', 'egresso'] as const;
export const NIVEIS_EGRESSO = ['', 'posdoc', 'doutorado', 'mestrado', 'ic'] as const;

const estudantes = defineCollection({
  loader: pasta('estudantes'),
  schema: z.object({
    nome: texto(),
    foto: texto(),
    categoria: opcao(CATEGORIAS_ESTUDANTE, 'ic'),
    nivel_egresso: opcao(NIVEIS_EGRESSO, ''),
    projeto_pt: texto(),
    projeto_en: texto(),
    ano_inicio: numero(),
    ano_fim: numero(),
    posicao_atual_pt: texto(),
    posicao_atual_en: texto(),
    link: texto(),
  }),
});

export const TIPOS_MATERIAL = ['aula', 'notas', 'lista', 'video', 'outro'] as const;

const disciplinas = defineCollection({
  loader: pasta('disciplinas'),
  schema: z.object({
    codigo: texto(),
    nome_pt: texto(),
    nome_en: texto(),
    nivel: opcao(['graduacao', 'pos'] as const, 'graduacao'),
    semestre: texto(),
    atual: sim(),
    descricao_pt: texto(),
    descricao_en: texto(),
    materiais: lista(
      z.object({
        titulo_pt: texto(),
        titulo_en: texto(),
        tipo: opcao(TIPOS_MATERIAL, 'aula'),
        data: texto(),
        arquivo: texto(),
        drive: texto(),
      }),
    ),
  }),
});

export const collections = {
  perfil,
  inicio,
  galeria,
  pesquisa,
  paginaEstudantes,
  paginaEnsino,
  contato,
  publicacoes,
  estudantes,
  disciplinas,
};
