import { marked } from 'marked';
import type { Lang } from '../i18n/ui';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** É um endereço externo (http, e-mail, telefone...)? */
export function isExternal(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) || /^(mailto|tel|data):/i.test(href);
}

/**
 * Monta o endereço final de uma página ou arquivo do site, respeitando o
 * caminho base do GitHub Pages (ex.: usuario.github.io/repositorio/).
 * Links externos são devolvidos sem alteração.
 */
export function url(path: string | undefined | null): string {
  const p = (path ?? '').trim();
  if (!p) return '';
  if (isExternal(p) || p.startsWith('#')) return p;
  return `${BASE}${p.startsWith('/') ? p : `/${p}`}`;
}

/** Adiciona https:// a links colados sem o protocolo (ex.: "orcid.org/..."). */
export function externalUrl(href: string): string {
  const h = href.trim();
  if (!h) return '';
  if (isExternal(h) || h.startsWith('/')) return url(h);
  if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(h)) return `https://${h}`;
  return url(h);
}

/** Converte texto com formatação Markdown (negrito, listas, links...) em HTML. */
export function markdown(text: string | undefined | null): string {
  const src = (text ?? '').trim();
  if (!src) return '';
  const html = marked.parse(src, { async: false, gfm: true, breaks: true }) as string;
  // Corrige imagens e arquivos enviados pelo painel quando o site usa caminho base.
  return html.replace(/(\s(?:src|href))="\/(?!\/)([^"]*)"/g, (_m, attr: string, rest: string) => `${attr}="${url(`/${rest}`)}"`);
}

/** Markdown de uma linha só (sem o parágrafo em volta). */
export function markdownInline(text: string | undefined | null): string {
  const src = (text ?? '').trim();
  if (!src) return '';
  return marked.parseInline(src, { async: false, gfm: true }) as string;
}

/** Lê uma data "AAAA-MM-DD" (ou ISO completa). Retorna null se inválida. */
export function parseDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value?.trim() ?? '');
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Formata uma data por extenso no idioma da página. */
export function formatDate(value: string | Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
  const d = value instanceof Date ? value : parseDate(value);
  if (!d) return '';
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

/** Iniciais para usar quando não há foto (ex.: "Ana Souza" → "AS"). */
export function initials(name: string): string {
  const ignore = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'prof.', 'profa.', 'dr.', 'dra.']);
  const parts = name
    .split(/\s+/)
    .filter((p) => p && !ignore.has(p.toLowerCase()));
  if (!parts.length) return '?';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** Identifica o tipo de link para escolher o rótulo do botão. */
export function linkKind(href: string): 'doi' | 'arxiv' | 'drive' | 'lattes' | 'github' | 'youtube' | 'pdf' | 'other' {
  const h = href.toLowerCase();
  if (h.includes('doi.org/')) return 'doi';
  if (h.includes('arxiv.org')) return 'arxiv';
  if (h.includes('drive.google.') || h.includes('docs.google.')) return 'drive';
  if (h.includes('lattes.cnpq.br')) return 'lattes';
  if (h.includes('github.com')) return 'github';
  if (h.includes('youtube.com') || h.includes('youtu.be')) return 'youtube';
  if (/\.pdf(\?|#|$)/.test(h)) return 'pdf';
  return 'other';
}

/** Extensão do arquivo, em minúsculas (ex.: "pdf"). */
export function fileExtension(path: string): string {
  const m = /\.([a-z0-9]+)(?:[?#].*)?$/i.exec(path);
  return m ? m[1].toLowerCase() : '';
}

/**
 * Aceita tanto o link de "Incorporar um mapa" do Google Maps quanto o código
 * <iframe ...> inteiro colado pelo professor, e devolve só o endereço.
 */
export function mapEmbedSrc(value: string): string {
  const v = value.trim();
  if (!v) return '';
  const m = /src\s*=\s*["']([^"']+)["']/i.exec(v);
  const src = (m ? m[1] : v).replace(/&amp;/g, '&');
  return /^https:\/\//i.test(src) ? src : '';
}

/** Escapa texto para uso seguro dentro de HTML. */
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Destaca (em negrito) o nome do professor na lista de autores. */
export function highlightAuthor(authors: string, names: string): string {
  const html = escapeHtml(authors);
  const variants = names
    .split(/[;\n]/)
    .map((n) => n.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((v) => escapeHtml(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!variants.length) return html;
  return html.replace(new RegExp(variants.join('|'), 'g'), (m) => `<strong>${m}</strong>`);
}

/** Data da publicação do site (momento em que foi gerado). */
export const BUILD_DATE = new Date();
