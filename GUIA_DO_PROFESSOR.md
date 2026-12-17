# Guia do Professor: seu site acadêmico

Este guia explica, passo a passo e sem termos técnicos, como colocar o seu site no ar e como atualizá-lo depois.

**O que você tem nas mãos:**

- Um site acadêmico completo, em **português e inglês**, com as páginas **Início, Pesquisa, Estudantes, Ensino e Contato**.
- Um **painel de edição visual** (em `seusite/admin`) para trocar textos, fotos, artigos e aulas **sem programar**.
- Hospedagem **gratuita** no GitHub Pages. Cada alteração feita no painel é publicada sozinha em cerca de 2 minutos.

> Os dados que vêm no site (a "Profa. Helena Vasconcelos", os estudantes, os artigos e as fotos) são **exemplos fictícios**. Eles estão lá para você ver como cada parte funciona. A seção 4 explica como trocá-los pelos seus.

## Sumário

1. [Colocar o site no ar (uma única vez)](#1-colocar-o-site-no-ar-uma-única-vez)
2. [Entrar no painel de edição (uma única vez por computador)](#2-entrar-no-painel-de-edição)
3. [Usar o painel: o dia a dia](#3-usar-o-painel-o-dia-a-dia)
4. [Trocar os dados de exemplo pelos seus](#4-trocar-os-dados-de-exemplo-pelos-seus)
5. [Problemas comuns e soluções](#5-problemas-comuns-e-soluções)

---

## 1. Colocar o site no ar (uma única vez)

### 1.1 Criar uma conta no GitHub

O GitHub é o serviço gratuito que vai guardar e publicar o seu site.

1. Acesse **https://github.com/signup**.
2. Informe seu e-mail, crie uma senha e escolha um **nome de usuário**.
   - Escolha com cuidado: ele fará parte do endereço do site. Por exemplo, o usuário `helenavasconcelos` terá o site em `https://helenavasconcelos.github.io`.
3. Confirme o e-mail que o GitHub enviar.

### 1.2 Enviar os arquivos do site para o GitHub

Escolha **um** dos dois caminhos abaixo. O caminho A é o mais fácil.

#### Caminho A (recomendado): programa GitHub Desktop

1. Baixe e instale o **GitHub Desktop**: https://desktop.github.com
2. Abra o programa e entre com a sua conta do GitHub (**Sign in to GitHub.com**).
3. No menu, clique em **File → Add local repository…** e escolha a pasta deste site (a pasta onde está este guia).
4. O programa vai avisar que a pasta "não é um repositório". Clique no link **create a repository**. Na janela que abrir:
   - em **Git ignore** e **License**, deixe **None**;
   - deixe **Initialize this repository with a README** **desmarcado**;
   - clique em **Create repository**.
5. Clique no botão azul **Publish repository**. Na janela que abrir:
   - em **Name**, escreva `SEUUSUARIO.github.io`, trocando `SEUUSUARIO` pelo seu nome de usuário do GitHub (ex.: `helenavasconcelos.github.io`);
   - **desmarque** a opção **Keep this code private**. O plano gratuito só publica sites de repositórios públicos;
   - clique em **Publish repository**.

Pronto: os arquivos estão no GitHub. O GitHub Desktop já deixa de fora, sozinho, as pastas que não devem ser enviadas.

#### Caminho B: pelo site do GitHub, sem instalar nada

1. Acesse **https://github.com/new**.
2. Em **Repository name**, escreva `SEUUSUARIO.github.io` (trocando pelo seu usuário). Marque **Public** e clique em **Create repository**.
3. Na página seguinte, clique no link **uploading an existing file**.
4. Abra a pasta do site no seu computador e **arraste para a página** todos os arquivos e pastas, **exceto** as pastas `node_modules`, `dist` e `.astro`, caso existam.
   - **Atenção:** a pasta **`.github`** é essencial, porque é ela que publica o site automaticamente. No Mac ela fica escondida: na pasta do site, aperte **Cmd + Shift + .** (ponto) para mostrá-la. No Windows ela aparece normalmente.
5. Espere o envio terminar e clique em **Commit changes**.

> **Sobre o nome do repositório:** com o nome `SEUUSUARIO.github.io`, o endereço fica `https://SEUUSUARIO.github.io`. Se você usar outro nome (ex.: `meu-site`), o endereço passa a ser `https://SEUUSUARIO.github.io/meu-site/`. Os dois funcionam, porque o site se ajusta sozinho.

### 1.3 Ativar o GitHub Pages (5 cliques)

1. Na página do seu repositório no GitHub, clique em **Settings** (Configurações), no alto, à direita.
2. No menu da esquerda, clique em **Pages**.
3. Em **Build and deployment → Source**, escolha **GitHub Actions**.
4. Clique na aba **Actions**, no alto da página, e depois em **Publicar site**, no menu da esquerda.
5. Clique em **Run workflow** e, em seguida, no botão verde **Run workflow**.

Aguarde de 1 a 3 minutos. Quando aparecer um **✓ verde**, o site está no ar em:

**`https://SEUUSUARIO.github.io`**

> Se aparecer um **✗ vermelho** logo no primeiro envio, não se preocupe: isso acontece quando os arquivos chegam antes de o GitHub Pages estar ativado. Depois de fazer o passo 3, repita os passos 4 e 5.

---

## 2. Entrar no painel de edição

O painel fica em **`https://SEUUSUARIO.github.io/admin/`**. Há também um link discreto **"Editar site"** no rodapé de todas as páginas.

Para entrar, você precisa de uma "chave" do GitHub, chamada **token de acesso**. Ela é criada **uma única vez**.

### 2.1 Gerar o token de acesso

1. No GitHub, clique na sua foto (canto superior direito) → **Settings**.
2. No fim do menu da esquerda, clique em **Developer settings**.
3. Clique em **Personal access tokens → Fine-grained tokens** e depois em **Generate new token**.
4. Preencha:
   - **Token name:** `Painel do site`.
   - **Expiration:** escolha o **prazo mais longo** oferecido (se aparecer a opção **No expiration**, pode usá-la).
   - **Repository access:** marque **Only select repositories** e escolha o repositório do seu site.
   - **Permissions → Repository permissions → Contents:** mude para **Read and write**.
5. Clique em **Generate token** no fim da página.
6. **Copie o código que aparece** (começa com `github_pat_`). Guarde-o em lugar seguro, como uma senha: o GitHub só o mostra uma vez.

### 2.2 Entrar no painel

1. Abra `https://SEUUSUARIO.github.io/admin/`.
2. Clique em **Entrar Usando Token de Acesso** (em inglês: *Sign In Using Access Token*).
3. Cole o token e confirme.

O navegador **lembra** do acesso. Em outro computador ou navegador, basta repetir a seção 2.2 com o mesmo token. Se o token vencer, gere um novo (seção 2.1) e entre de novo.

> **O painel apareceu em inglês?** Ele segue o idioma do navegador. Para mudar, abra o menu do canto superior direito → **Settings** e escolha **Português (Brasil)** em **Language**.

---

## 3. Usar o painel: o dia a dia

### Como funciona

- À esquerda ficam as seções do site. Clique em uma delas, altere o que quiser e clique em **Salvar**.
- Cada vez que você salva, o site é **atualizado sozinho em cerca de 2 minutos**. Se a página não mudar, aperte **Ctrl + F5** (no Mac, **Cmd + Shift + R**) para recarregar.
- Cada campo tem uma **dica** logo abaixo explicando o que preencher.
- Quase todo texto tem duas versões: **(Português)** e **(Inglês)**. Se a versão em inglês ficar vazia, o site mostra a versão em português no lugar. Assim nada fica em branco.
- Textos maiores têm botões de **negrito**, *itálico*, listas e links, como num editor de texto comum.

### 3.1 Adicionar fotos no carrossel da página inicial

1. No painel, clique em **Galeria de fotos (carrossel)**.
2. Clique em **Adicionar** (Foto).
3. No campo **Foto**, clique em **Escolher Arquivo** e selecione a imagem no computador.
   - Pode enviar fotos direto do celular: elas são **reduzidas automaticamente** antes do envio.
   - Fotos **na horizontal** ficam melhores no carrossel.
4. Escreva a **Legenda (Português)** e a **Legenda (Inglês)**.
5. Para mudar a ordem, **arraste** as fotos na lista. Para tirar uma foto, use **Remover Este Item**.
6. Clique em **Salvar**.

No site, os visitantes podem passar as fotos pelas setas, pelas miniaturas ou deslizando o dedo no celular, e **clicar para ampliar**.

### 3.2 Cadastrar um artigo ou publicação

1. Clique em **Publicações (artigos)** → **Novo**.
2. Preencha **Título**, **Autores**, **Ano**, **Tipo** e **Revista**.
   - Seu nome aparece em **negrito** na lista de autores automaticamente. Para isso, vá em **Perfil (barra lateral)** e preencha **Seu nome nas publicações** (ex.: `H. D. Vasconcelos; Vasconcelos, H. D.`).
3. Se quiser, cole o **Resumo**. No site, ele fica escondido atrás de um botão "Resumo".
4. Adicione os links e arquivos que tiver. Cada um vira um botão automaticamente:

| Você preenche… | Aparece no site o botão… |
|---|---|
| **Link do artigo** com `doi.org` | **DOI** |
| **Link do artigo** com outro endereço | **Página do artigo** |
| **Link do arXiv** | **arXiv** |
| **Enviar PDF do artigo** (arquivo até 20 MB) | **Baixar PDF** |
| **Link do Google Drive** | **Acessar no Google Drive** |

5. Clique em **Salvar**. As publicações são organizadas por ano, da mais recente para a mais antiga.

### 3.3 Disciplinas e aulas (com link do Google Drive)

1. Clique em **Disciplinas e materiais de aula**.
2. Para uma disciplina nova, clique em **Novo**. Para uma já cadastrada, clique nela.
3. Preencha nome, código, nível (graduação ou pós) e semestre. Ligue **Estou lecionando neste semestre** para a disciplina aparecer no topo, com o selo "Semestre atual".
4. Em **Aulas e materiais**, clique em **Adicionar** para cada aula, nota, lista ou vídeo. Para cada material, escolha **uma** das duas formas:
   - **Enviar arquivo (PDF leve):** para PDFs pequenos (até 20 MB). O site mostra o botão **Baixar PDF**.
   - **OU link do Google Drive:** para arquivos grandes, vídeos e gravações. O site mostra o botão **Acessar no Google Drive**.
   - Se deixar os dois vazios, o site mostra "Material em breve".
5. Clique em **Salvar**.

**Como pegar o link do Google Drive:**

1. No Google Drive, clique com o botão direito no arquivo → **Compartilhar** → **Compartilhar**.
2. Em **Acesso geral**, troque "Restrito" por **Qualquer pessoa com o link** (como **Leitor**).
3. Clique em **Copiar link** e cole no campo **OU link do Google Drive** do painel.

> Links do YouTube também funcionam nesse campo e viram o botão **Assistir ao vídeo**.

### 3.4 Estudantes e ex-alunos

1. Clique em **Estudantes e ex-alunos** → **Novo**.
2. Preencha nome, foto (opcional; sem foto, o site mostra as iniciais), **categoria**, tema do projeto e ano de início.
3. Quando o estudante concluir, abra o cadastro e:
   - mude a **categoria** para **Ex-aluno(a) / egresso(a)**;
   - escolha o **nível concluído** e o **ano de conclusão**;
   - se souber, preencha **Onde está hoje**.

### 3.5 Avisos e destaques da página inicial

Em **Página inicial → Destaques e avisos**, clique em **Adicionar** para publicar uma notícia curta (artigo aceito, defesa, vagas…). O site sempre mostra as mais recentes primeiro. Avisos antigos podem ser removidos com **Remover Este Item**.

### 3.6 Perfil, foto e currículo (CV)

Em **Perfil (barra lateral)** você muda a foto, o nome, o cargo, o endereço, o **PDF do CV** (botão azul "Baixar CV") e os links de **Lattes, ORCID, Google Scholar, arXiv, INSPIRE-HEP, GitHub e e-mail**. Um link deixado em branco esconde o ícone correspondente.

### 3.7 Formulário de contato

O formulário da página **Contato** já funciona sem configurar nada: ao clicar em **Enviar mensagem**, abre o programa de e-mail do visitante com a mensagem pronta.

Se preferir receber as mensagens **direto no seu e-mail**, sem depender do programa do visitante, use um destes serviços gratuitos:

**Opção 1: Web3Forms (o mais simples)**

1. Acesse **https://web3forms.com**, digite o seu e-mail no campo da página inicial e confirme.
2. Você recebe por e-mail uma **Access Key**, um código longo.
3. No painel, abra **Contato** e escolha **Web3Forms** em "Formulário de contato".
4. Cole a Access Key em **Código do formulário** e clique em **Salvar**.

**Opção 2: Formspree**

1. Crie uma conta em **https://formspree.io** e clique em **New Form**.
2. Copie o endereço do formulário, que tem o formato `https://formspree.io/f/xxxxxxx`.
3. No painel, abra **Contato** e escolha **Formspree**.
4. Cole o endereço em **Código do formulário** e clique em **Salvar**.
5. Na primeira mensagem recebida, o Formspree pede uma confirmação por e-mail: basta clicar no link.

Os dois têm plano gratuito com limite mensal de mensagens, mais que suficiente para um site acadêmico.

### 3.8 Mapa na página de contato

1. No Google Maps, procure o seu prédio e clique em **Compartilhar**.
2. Abra a aba **Incorporar um mapa** e clique em **COPIAR HTML**.
3. No painel, em **Contato → Mapa (código do Google Maps)**, cole o código inteiro.
4. Para o botão **Ver rotas no mapa**, volte em **Compartilhar → Copiar link** e cole em **Link para rotas**.
5. Clique em **Salvar**.

---

## 4. Trocar os dados de exemplo pelos seus

Faça uma vez, logo no começo:

1. **Perfil (barra lateral):** troque nome, foto, cargo, endereço, CV e links.
2. **Página inicial:** escreva sua apresentação e apague os avisos de exemplo (**Remover Este Item**).
3. **Galeria de fotos:** remova as 4 ilustrações de exemplo e adicione as suas fotos.
4. **Pesquisa:** reescreva a introdução e as linhas de pesquisa.
5. **Publicações, Estudantes e Disciplinas:** apague os itens de exemplo e depois cadastre os seus. Para apagar: na lista, marque a caixinha ao lado dos itens e clique em **Excluir**; ou abra o item e use **Excluir Entrada**, que fica no menu de três pontinhos (**⋮**) no topo do editor.
6. **Contato:** troque e-mail, telefone, sala, horário e as instruções de como chegar.

> Os arquivos de exemplo (ilustrações e PDFs) ficam em **Recursos**, no painel, e também podem ser excluídos por lá.

---

## 5. Problemas comuns e soluções

**Salvei, mas o site não mudou.**
Espere 2 ou 3 minutos e recarregue com **Ctrl + F5**. Para acompanhar, abra a aba **Actions** do repositório no GitHub: 🟡 amarelo significa publicando, ✓ verde significa publicado.

**Apareceu um ✗ vermelho na aba Actions.**
Clique na linha com o ✗ e depois em **Re-run jobs → Re-run all jobs**. Se o erro continuar, desfaça a última alteração feita no painel e salve de novo.

**O site mostra "404 – Página não encontrada" logo após a criação.**
Confira se, em **Settings → Pages → Source**, está selecionado **GitHub Actions**, e rode a publicação de novo (seção 1.3, passos 4 e 5).

**O painel não aceita meu token.**
Confira na seção 2.1 se o token dá acesso ao repositório **certo** e se a permissão **Contents** está em **Read and write**. Se ele tiver vencido, gere outro.

**Quero enviar um arquivo maior que 20 MB.**
Use o Google Drive e cole o link (seção 3.3). Isso deixa o site leve e rápido.

**Quero usar um endereço próprio (ex.: `www.meusite.com.br`).**
Em **Settings → Pages → Custom domain**, digite o domínio e siga as instruções do GitHub. O site se ajusta ao novo endereço sozinho na próxima publicação.

**Como o visitante troca de idioma?**
Pelo botão **PT | EN** no topo de todas as páginas. O site continua na mesma página e na mesma seção, e o navegador do visitante lembra a escolha nas próximas visitas. Quem entra pela primeira vez vê o site em português.

---

### Para quem for mexer no código (opcional)

Você **não** precisa disto para usar o site. Informações técnicas para quem for alterar o código estão no arquivo `README.md`.
