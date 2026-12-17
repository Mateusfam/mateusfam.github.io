/**
 * Leitura dos dados editados pelo painel /admin.
 * Se algum arquivo for apagado por engano, o site continua funcionando com
 * valores em branco em vez de falhar.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

type Singleton = 'perfil' | 'inicio' | 'galeria' | 'pesquisa' | 'paginaEstudantes' | 'paginaEnsino' | 'contato';

async function single<C extends Singleton>(collection: C, id: string): Promise<CollectionEntry<C>['data']> {
  const entry = await getEntry(collection, id);
  if (entry) return entry.data as CollectionEntry<C>['data'];
  // Arquivo ausente: devolve um objeto vazio; os componentes tratam campos vazios.
  return new Proxy({} as Record<string, unknown>, {
    get: (_t, key) => (typeof key === 'string' && /^(fotos|linhas|destaques|outros_links)$/.test(key) ? [] : ''),
  }) as CollectionEntry<C>['data'];
}

export const getPerfil = () => single('perfil', 'perfil');
export const getInicio = () => single('inicio', 'inicio');
export const getGaleria = () => single('galeria', 'galeria');
export const getPesquisa = () => single('pesquisa', 'pesquisa');
export const getPaginaEstudantes = () => single('paginaEstudantes', 'estudantes');
export const getPaginaEnsino = () => single('paginaEnsino', 'ensino');
export const getContato = () => single('contato', 'contato');

/** Publicações da mais recente para a mais antiga. */
export async function getPublicacoes() {
  const all = await getCollection('publicacoes');
  return all
    .map((e) => e.data)
    .filter((p) => p.titulo)
    .sort((a, b) => (b.ano ?? 0) - (a.ano ?? 0) || a.titulo.localeCompare(b.titulo, 'pt-BR'));
}

/** Estudantes em ordem alfabética (ex-alunos: os que concluíram mais recentemente primeiro). */
export async function getEstudantes() {
  const all = await getCollection('estudantes');
  return all
    .map((e) => e.data)
    .filter((s) => s.nome)
    .sort((a, b) => {
      if (a.categoria === 'egresso' && b.categoria === 'egresso') {
        const diff = (b.ano_fim ?? 0) - (a.ano_fim ?? 0);
        if (diff) return diff;
      }
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });
}

/** Disciplinas: as do semestre atual primeiro, depois das mais recentes para as mais antigas. */
export async function getDisciplinas() {
  const all = await getCollection('disciplinas');
  return all
    .map((e) => e.data)
    .filter((d) => d.nome_pt || d.nome_en)
    .sort(
      (a, b) =>
        Number(b.atual) - Number(a.atual) ||
        b.semestre.localeCompare(a.semestre, 'pt-BR', { numeric: true }) ||
        (a.nome_pt || a.nome_en).localeCompare(b.nome_pt || b.nome_en, 'pt-BR'),
    );
}
