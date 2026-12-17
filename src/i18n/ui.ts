/**
 * Textos fixos da interface, em português e inglês.
 * (Os textos de conteúdo — apresentação, artigos, disciplinas etc. — são
 * editados pelo painel /admin.)
 */
export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

/** Páginas do menu principal e seus endereços em cada idioma. */
export const ROUTES = {
  home: { pt: '/', en: '/en/' },
  research: { pt: '/pesquisa/', en: '/en/research/' },
  students: { pt: '/estudantes/', en: '/en/students/' },
  teaching: { pt: '/ensino/', en: '/en/teaching/' },
  contact: { pt: '/contato/', en: '/en/contact/' },
} as const;
export type PageKey = keyof typeof ROUTES;
export const NAV_ORDER: PageKey[] = ['home', 'research', 'students', 'teaching', 'contact'];

const pt = {
  'meta.htmlLang': 'pt-BR',
  'meta.ogLocale': 'pt_BR',
  'nav.home': 'Início',
  'nav.research': 'Pesquisa',
  'nav.students': 'Estudantes',
  'nav.teaching': 'Ensino',
  'nav.contact': 'Contato',
  'nav.main': 'Menu principal',
  'nav.skip': 'Pular para o conteúdo',

  'lang.label': 'Idioma',
  'lang.pt': 'Português',
  'lang.en': 'English',
  'lang.switchTo': 'Ver esta página em',

  'profile.cv': 'Baixar CV (PDF)',
  'profile.links': 'Perfis e contato',
  'profile.show': 'Mostrar perfil completo',
  'profile.hide': 'Ocultar perfil',
  'profile.photoAlt': 'Foto de',
  'profile.email': 'E-mail',
  'profile.lattes': 'Currículo Lattes',
  'profile.orcid': 'ORCID',
  'profile.scholar': 'Google Scholar',
  'profile.arxiv': 'arXiv',
  'profile.inspire': 'INSPIRE-HEP',
  'profile.github': 'GitHub',
  'profile.address': 'Endereço',

  'home.news': 'Destaques e avisos',
  'home.gallery': 'Galeria de fotos',
  'home.readMore': 'Saiba mais',

  'carousel.label': 'Galeria de fotos',
  'carousel.prev': 'Foto anterior',
  'carousel.next': 'Próxima foto',
  'carousel.slide': 'Foto {n} de {total}',
  'carousel.goTo': 'Ir para a foto {n}',
  'carousel.enlarge': 'Ampliar foto',
  'carousel.close': 'Fechar',
  'carousel.lightbox': 'Foto ampliada',
  'carousel.thumbs': 'Miniaturas das fotos',

  'research.lines': 'Linhas de pesquisa',
  'research.publications': 'Publicações',
  'research.count.one': '1 publicação',
  'research.count.other': '{n} publicações',
  'research.noYear': 'Sem data',
  'research.abstract': 'Resumo',
  'research.empty': 'Nenhuma publicação cadastrada ainda.',
  'research.type.artigo': 'Artigo',
  'research.type.preprint': 'Preprint',
  'research.type.congresso': 'Congresso',
  'research.type.livro': 'Livro',
  'research.type.capitulo': 'Capítulo de livro',
  'research.type.tese': 'Tese / Dissertação',
  'research.type.outro': 'Outro',

  'res.pdf': 'Baixar PDF',
  'res.file': 'Baixar arquivo',
  'res.drive': 'Acessar no Google Drive',
  'res.doi': 'DOI',
  'res.arxiv': 'arXiv',
  'res.link': 'Página do artigo',
  'res.video': 'Assistir ao vídeo',
  'res.open': 'Acessar link',
  'res.soon': 'Material em breve',
  'res.newTab': '(abre em nova aba)',

  'students.cat.posdoc': 'Pós-doutorado',
  'students.cat.doutorado': 'Doutorado',
  'students.cat.mestrado': 'Mestrado',
  'students.cat.ic': 'Iniciação Científica',
  'students.cat.egresso': 'Ex-alunos',
  'students.level.posdoc': 'Pós-doutorado',
  'students.level.doutorado': 'Doutorado',
  'students.level.mestrado': 'Mestrado',
  'students.level.ic': 'Iniciação Científica',
  'students.project': 'Projeto',
  'students.present': 'atual',
  'students.now': 'Atualmente',
  'students.empty': 'Nenhum estudante cadastrado ainda.',
  'students.website': 'Site',
  'students.lattes': 'Lattes',
  'students.github': 'GitHub',
  'students.profile': 'Perfil',

  'teaching.courses': 'Disciplinas',
  'teaching.graduacao': 'Graduação',
  'teaching.pos': 'Pós-graduação',
  'teaching.current': 'Semestre atual',
  'teaching.materials': 'Aulas e materiais',
  'teaching.noMaterials': 'Os materiais desta disciplina serão publicados em breve.',
  'teaching.empty': 'Nenhuma disciplina cadastrada ainda.',
  'teaching.type.aula': 'Aula',
  'teaching.type.notas': 'Notas de aula',
  'teaching.type.lista': 'Lista de exercícios',
  'teaching.type.video': 'Vídeo',
  'teaching.type.outro': 'Material',

  'contact.info': 'Informações de contato',
  'contact.email': 'E-mail',
  'contact.phone': 'Telefone',
  'contact.office': 'Sala',
  'contact.address': 'Endereço',
  'contact.hours': 'Horário de atendimento',
  'contact.directions': 'Como chegar',
  'contact.openMap': 'Ver rotas no mapa',
  'contact.mapTitle': 'Mapa com a localização',
  'contact.form': 'Envie uma mensagem',
  'contact.form.name': 'Seu nome',
  'contact.form.email': 'Seu e-mail',
  'contact.form.subject': 'Assunto',
  'contact.form.message': 'Mensagem',
  'contact.form.send': 'Enviar mensagem',
  'contact.form.sending': 'Enviando…',
  'contact.form.success': 'Mensagem enviada com sucesso! Obrigado pelo contato.',
  'contact.form.error': 'Não foi possível enviar a mensagem agora. Tente novamente ou escreva diretamente para o e-mail acima.',
  'contact.form.mailtoNote': 'Ao clicar em “Enviar mensagem”, o seu programa de e-mail será aberto com a mensagem já preenchida.',
  'contact.form.required': 'Campos obrigatórios',
  'contact.form.defaultSubject': 'Contato pelo site',

  'footer.updated': 'Última atualização',
  'footer.admin': 'Editar site',
  'footer.top': 'Voltar ao topo',

  'notFound.title': 'Página não encontrada',
  'notFound.text': 'O endereço acessado não existe ou foi alterado.',
  'notFound.back': 'Voltar para a página inicial',
};

type Dict = Record<keyof typeof pt, string>;

const en: Dict = {
  'meta.htmlLang': 'en',
  'meta.ogLocale': 'en_US',
  'nav.home': 'Home',
  'nav.research': 'Research',
  'nav.students': 'Students',
  'nav.teaching': 'Teaching',
  'nav.contact': 'Contact',
  'nav.main': 'Main menu',
  'nav.skip': 'Skip to content',

  'lang.label': 'Language',
  'lang.pt': 'Português',
  'lang.en': 'English',
  'lang.switchTo': 'View this page in',

  'profile.cv': 'Download CV (PDF)',
  'profile.links': 'Profiles and contact',
  'profile.show': 'Show full profile',
  'profile.hide': 'Hide profile',
  'profile.photoAlt': 'Photo of',
  'profile.email': 'Email',
  'profile.lattes': 'Lattes CV',
  'profile.orcid': 'ORCID',
  'profile.scholar': 'Google Scholar',
  'profile.arxiv': 'arXiv',
  'profile.inspire': 'INSPIRE-HEP',
  'profile.github': 'GitHub',
  'profile.address': 'Address',

  'home.news': 'News and announcements',
  'home.gallery': 'Photo gallery',
  'home.readMore': 'Read more',

  'carousel.label': 'Photo gallery',
  'carousel.prev': 'Previous photo',
  'carousel.next': 'Next photo',
  'carousel.slide': 'Photo {n} of {total}',
  'carousel.goTo': 'Go to photo {n}',
  'carousel.enlarge': 'Enlarge photo',
  'carousel.close': 'Close',
  'carousel.lightbox': 'Enlarged photo',
  'carousel.thumbs': 'Photo thumbnails',

  'research.lines': 'Research interests',
  'research.publications': 'Publications',
  'research.count.one': '1 publication',
  'research.count.other': '{n} publications',
  'research.noYear': 'Undated',
  'research.abstract': 'Abstract',
  'research.empty': 'No publications listed yet.',
  'research.type.artigo': 'Journal article',
  'research.type.preprint': 'Preprint',
  'research.type.congresso': 'Conference',
  'research.type.livro': 'Book',
  'research.type.capitulo': 'Book chapter',
  'research.type.tese': 'Thesis / Dissertation',
  'research.type.outro': 'Other',

  'res.pdf': 'Download PDF',
  'res.file': 'Download file',
  'res.drive': 'Open in Google Drive',
  'res.doi': 'DOI',
  'res.arxiv': 'arXiv',
  'res.link': 'Article page',
  'res.video': 'Watch video',
  'res.open': 'Open link',
  'res.soon': 'Coming soon',
  'res.newTab': '(opens in a new tab)',

  'students.cat.posdoc': 'Postdoctoral researchers',
  'students.cat.doutorado': 'PhD students',
  'students.cat.mestrado': "Master's students",
  'students.cat.ic': 'Undergraduate researchers',
  'students.cat.egresso': 'Alumni',
  'students.level.posdoc': 'Postdoc',
  'students.level.doutorado': 'PhD',
  'students.level.mestrado': "Master's",
  'students.level.ic': 'Undergraduate research',
  'students.project': 'Project',
  'students.present': 'present',
  'students.now': 'Currently',
  'students.empty': 'No students listed yet.',
  'students.website': 'Website',
  'students.lattes': 'Lattes',
  'students.github': 'GitHub',
  'students.profile': 'Profile',

  'teaching.courses': 'Courses',
  'teaching.graduacao': 'Undergraduate',
  'teaching.pos': 'Graduate',
  'teaching.current': 'Current semester',
  'teaching.materials': 'Lectures and materials',
  'teaching.noMaterials': 'Materials for this course will be posted soon.',
  'teaching.empty': 'No courses listed yet.',
  'teaching.type.aula': 'Lecture',
  'teaching.type.notas': 'Lecture notes',
  'teaching.type.lista': 'Problem set',
  'teaching.type.video': 'Video',
  'teaching.type.outro': 'Material',

  'contact.info': 'Contact information',
  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.office': 'Office',
  'contact.address': 'Address',
  'contact.hours': 'Office hours',
  'contact.directions': 'How to get here',
  'contact.openMap': 'Get directions',
  'contact.mapTitle': 'Location map',
  'contact.form': 'Send a message',
  'contact.form.name': 'Your name',
  'contact.form.email': 'Your email',
  'contact.form.subject': 'Subject',
  'contact.form.message': 'Message',
  'contact.form.send': 'Send message',
  'contact.form.sending': 'Sending…',
  'contact.form.success': 'Your message was sent. Thank you for getting in touch!',
  'contact.form.error': 'The message could not be sent right now. Please try again or write directly to the email address above.',
  'contact.form.mailtoNote': 'When you click “Send message”, your email app will open with the message ready to send.',
  'contact.form.required': 'Required fields',
  'contact.form.defaultSubject': 'Message from the website',

  'footer.updated': 'Last updated',
  'footer.admin': 'Edit site',
  'footer.top': 'Back to top',

  'notFound.title': 'Page not found',
  'notFound.text': 'The address you tried does not exist or has changed.',
  'notFound.back': 'Back to the home page',
};

export type UIKey = keyof typeof pt;
const dictionaries: Record<Lang, Dict> = { pt, en };

/** Devolve a função de tradução para o idioma indicado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    let s = dictionaries[lang][key] ?? dictionaries.pt[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

/** Escolhe o campo _pt ou _en de um registro; se o do idioma estiver vazio, usa o outro. */
export function pick<T extends Record<string, unknown>>(obj: T, field: string, lang: Lang): string {
  const own = obj[`${field}_${lang}`];
  const other = obj[`${field}_${lang === 'pt' ? 'en' : 'pt'}`];
  if (typeof own === 'string' && own.trim()) return own;
  return typeof other === 'string' ? other : '';
}
