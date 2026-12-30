# blog.enoque.dev

URL: https://blog.enoque.dev

Blog com artigos e trilhas de estudo sobre Java, AWS, DevOps e Observabilidade, em português e inglês. Construído com [Hugo](https://gohugo.io) extended e o tema [hugo-book](https://github.com/alex-shpak/hugo-book) (submódulo).

O site principal fica em [enoqueleal.github.io](https://github.com/enoqueleal/enoqueleal.github.io), publicado em https://enoque.dev, e os quizzes, como o Design Patterns Quiz, em [quizzes.enoque.dev](https://github.com/enoqueleal/quizzes.enoque.dev), publicado em https://quizzes.enoque.dev. O blog morava lá, em `blog/`, até dezembro de 2026; o histórico dos arquivos veio junto.

## Clonar

```sh
git clone --recurse-submodules git@github.com:enoqueleal/blog.enoque.dev.git
# se já clonou sem submódulos:
git submodule update --init --recursive
```

## Hugo


**Versão do Hugo: `0.158.0` extended**, a mesma usada no CI (`HUGO_VERSION` em `.github/workflows/deploy.yml`). Ao atualizar uma, atualize a outra.

Instalação no macOS sem Homebrew: baixe `hugo_extended_<versão>_darwin-universal.pkg` em https://github.com/gohugoio/hugo/releases, instale e confira:

```sh
hugo version   # deve mostrar a versão acima com "+extended"
```

Comandos, a partir da raiz do repositório:

```sh
hugo server                                       # desenvolvimento em http://localhost:1313/
hugo new content.pt/posts/meu-artigo.md           # novo artigo em português
hugo new content.en/posts/meu-artigo.md           # tradução (mesmo nome de arquivo = páginas vinculadas)
hugo new content.pt/docs/java/streams.md          # nova página na trilha Java
```

### Organização

| Pasta | No menu | URL (PT / EN) | Para quê |
|---|---|---|---|
| `posts/` | **Artigos** (a home é a lista; não aparecem um a um) | `/posts/<slug>/` · `/en/posts/<slug>/` | Textos com data e tags, em ordem cronológica, com RSS (`/posts/index.xml`) |
| `docs/` | **Trilhas**, em árvore | `/trilhas/<trilha>/` · `/en/tracks/<trilha>/` | Conteúdo de referência por assunto: `java`, `aws`, `devops`, `observability` |
| `sobre.md` | **Sobre** | `/sobre/` · `/en/about/` | Resumo do blog: propósito, temas e organização |

- Os artigos nascem com `draft: true`. Remova a linha para publicar. Use `tags` (ex.: `["java", "aws"]`) e, se quiser, `summary` para o resumo da lista. As tags são hashtags: só minúsculas e dígitos, sem acento, espaço ou hífen (`bancodedados`), exibidas como `#java`.
- **A home do blog é a lista de artigos**, paginada e em cartões, gerada por `layouts/home.html` (lista em `layouts/_partials/docs/post-list.html`, cartão em `post-card.html`; as páginas de tag usam os mesmos). `/posts/` e `/en/posts/` redirecionam para a home (`aliases` no `_index.md` de cada idioma); a seção `posts/` só gera o RSS (`outputs: [rss]`).
- O item **Artigos** do menu fica em `languages.<idioma>.menus.before`, no `hugo.yaml`, para ter o nome traduzido. As redes e enoque.dev (`menus.after`) são uma lista só, compartilhada pelos dois idiomas com a âncora YAML `&menuAfter`.
- `BookSection: /` faz o menu mostrar **todas as pastas de primeiro nível**. Uma pasta nova nesse nível aparece no menu, a menos que o `_index.md` dela tenha `bookHidden: true`.
- **Trilhas** aparece recolhida no menu (`bookCollapseSection: true` em `docs/_index.md`). O texto e a seta abrem e fecham a seção, graças ao override `layouts/_partials/docs/menu-filetree.html`, e ela vem aberta quando o leitor está numa trilha. Uma trilha com subpáginas também fica recolhível, como Java e o Car Store. Com `bookMenuOverview: true` no `_index.md`, ela ganha o subitem "Visão geral", que leva à página da própria seção, já que o título só abre e fecha. **Artigos** não tem subitens.
- Links internos usam o caminho do conteúdo (`/docs/java/`), não a URL final; o tema avisa no build se o destino não existir.
- Ícones do menu ficam em `assets/icons/` (licenças em `LICENSES.md`).
- O Google Analytics só é incluído no build de produção, então o `hugo server` não coleta métricas.

### Car Store (trilha Java)

O Car Store é uma série de vídeo-aulas em 8 laboratórios: uma aplicação Java Web construída do zero. Fica em `docs/java/carstore/`, com um bundle por lab (`lab-1/` … `lab-8/`).

- **Ordem:** vem de `weight`. A `date` é a data de publicação do primeiro vídeo do lab, exibida abaixo do título pelo shortcode `{{</* video-date */>}}`.
- **Vídeos:** use `{{</* video id="<id>" title="<título no YouTube>" */>}}`.
  - A capa vem do YouTube (`i.ytimg.com/vi/<id>/maxresdefault.jpg`, sem cookies e sem referrer). Trocar a capa no canal atualiza o blog, depois do cache do YouTube. Sem capa em alta resolução, o `video-embed.js` usa a `hqdefault`.
  - O player, de `youtube-nocookie.com`, carrega só no clique; sem JavaScript, vira um link para o YouTube.
  - Na versão em inglês, aparece "Video in Portuguese.".
- **Imagens:** todas as imagens do blog carregam sob demanda (`loading="lazy"`, com largura e altura), pelo render hook `layouts/_markup/render-image.html`. Os GIFs dos labs ficam no formato original.
- **Traduções:** não copie as imagens para o bundle em inglês. Quando a imagem não está no bundle da tradução, o Hugo usa a do bundle em português, e o build publica um arquivo só.
- **Lista de subpáginas:** a página da série e a página Java usam `{{</* child-pages */>}}`, que ignora rascunhos. O shortcode `section` do tema está depreciado.
- **Rascunhos:** o Lab 8 é rascunho nos dois idiomas, porque o texto está incompleto. Os labs 1 a 7 e a página da série estão publicados em PT e EN. Uma tradução nova nasce com `draft: true` e só é publicada depois da revisão do autor.

### Tema claro/escuro

O menu do blog tem o seletor Automático/Claro/Escuro. A escolha (`preferredTheme`: `auto`, `light` ou `dark`) segue o contrato de preferências descrito abaixo e também vale no quiz do site principal.

### Identidade visual

O blog usa a mesma identidade do site e do quiz: verde-água, Roboto nos títulos e Open Sans no texto.

- **Cores:** variáveis no início de `assets/styles/custom.css`, uma por papel (fundo, texto, link, destaque, foco…), nos temas claro e escuro. Os valores vêm da paleta do quiz (`design-patterns-quiz/style.css`, no repositório [enoqueleal.github.io](https://github.com/enoqueleal/enoqueleal.github.io)). Para mudar uma cor, troque a variável, não as regras.
- **Sem editar o tema:** as variáveis do hugo-book ficam em `@layer theme`, e o `custom.css`, fora de camada, as sobrescreve.
- **Fontes:** em `static/fonts/` (Fontsource 5.3.0, licença OFL nos arquivos `LICENSE-*.txt`), declaradas no `custom.css`. O `inject/head.html` faz `preload` das duas usadas em toda página.
- **Contraste:** o verde `#83af9d` é só decorativo (traços e barras); os links usam `#3d6b5a` no claro e `#93c5b1` no escuro. O teste `e2e/tests/identity.spec.ts` confere cores, fontes e acessibilidade (axe-core) nos dois temas.
- **Marca:** o ícone `</>` vem de `layouts/_partials/docs/brand.html`, override do partial do tema. Ele vale para o menu lateral e o cabeçalho do celular.
- **Cartões:** na lista de artigos e nas páginas de tag, cada artigo é um cartão, só por CSS (`.book-post:has(> h2)`). A página do artigo, cujo título é `h1`, não vira cartão. As capas aparecem inteiras, na proporção do arquivo. O link do título cobre o cartão inteiro, também por CSS; não ponha outro link em volta.
- **Capas da lista:** o build gera versões WebP de até 640 e 1280 px a partir do `thumbnail.*`. O arquivo original continua sendo a capa do artigo e a imagem de compartilhamento.
- **Leitura:** no computador, artigos, labs, trilhas e Sobre usam texto de 18 px em coluna de 46rem. No celular, 16 px.

### Leitura e navegação

- **Busca:** `assets/search.js` é um override do tema, com o título inteiro nos resultados e a mensagem de busca sem resultado. As mudanças estão marcadas com `blog:`; ao atualizar o tema, compare os dois arquivos.
- **Código:** as cores ficam no `custom.css` (`noClasses: false` no `hugo.yaml`). Ao trocar o estilo, gere as regras com `hugo gen chromastyles`. O botão "Copiar" vem de `assets/code-copy.js`, só nas páginas com código.
- **Continue lendo:** até 3 artigos no fim de cada artigo, primeiro os que têm mais tags em comum e depois os mais recentes (`layouts/_partials/docs/post-prev-next.html`). Não precisa de configuração; capriche nas tags.
- **Tags e sumário no celular:** o botão da direita do cabeçalho abre um painel sobre a página (`custom.css`). Ele abre sem JavaScript; `assets/toc-panel.js` cuida de fechar ao tocar fora, escolher um item ou apertar Esc. Num artigo sem seções, o botão não aparece.
- **Página 404:** `layouts/404.html`, uma só para os dois idiomas, porque o GitHub Pages só serve o `/404.html`. Ela não grava o idioma preferido.
- **Tags:** `/tags/` e `/en/tags/` listam todas as tags (`layouts/taxonomy.html`); a página de cada uma é `layouts/term.html`.
- **Compartilhamento:** os artigos usam a própria capa; as outras páginas, `static/images/compartilhar.png` (1200×630), definida em `params.images`.

### Comentários

Os artigos têm comentários com o [Giscus](https://giscus.app), guardados no GitHub Discussions deste repositório. Para comentar, o leitor entra com a conta do GitHub.

- **Configuração:** `params.giscus` no `hugo.yaml`. Sem `categoryId`, os comentários não aparecem. Os IDs são públicos.
- **Onde aparecem:** só nos artigos, pelo `cascade` do `hugo.yaml`. Para desligar em um artigo, use `BookComments: false` no front matter.
- **Discussão:** criada no primeiro comentário ou reação e identificada pela pasta do artigo, então as versões PT e EN compartilham a conversa. Renomear a pasta de um artigo publicado desliga a página dos comentários antigos.
- **Código:** `layouts/_partials/docs/comments.html`, override do partial do tema, e `assets/comments.js`, que acompanha o seletor de tema.

## Preferências compartilhadas com enoque.dev

O blog, o site principal e os quizzes compartilham duas preferências:
- `preferredLanguage`: `pt` ou `en`. O blog grava o idioma da página aberta.
- `preferredTheme`: `auto`, `light` ou `dark`. O blog grava a escolha do seletor de tema.

Como o blog, o site e os quizzes estão em origens diferentes, o `localStorage` não basta. O contrato é:

- **Gravação:** um cookie com o mesmo nome e `Domain=enoque.dev`, `Path=/`, `SameSite=Lax`, `Secure` e validade de um ano. O cookie vale em `enoque.dev` e em todos os subdomínios. A mesma preferência também vai para o `localStorage`, como reserva.
- **Leitura:** o cookie, se existir. Senão, o `localStorage`, e um valor válido encontrado lá é gravado no cookie. O valor legado `pt-BR` vira `pt`.
- **Ambiente local:** fora de `enoque.dev`, como em `localhost`, o cookie é gravado sem `Domain`.

O contrato é o mesmo nos três repositórios: `assets/prefs.js` aqui, `js/prefs.js` no site e `shared/prefs.js` nos quizzes, cópias idênticas. Uma mudança nele precisa ser feita nos três. Os testes e2e comparam as cópias quando os clones estão lado a lado.

## Deploy

Todo push na `master` dispara `.github/workflows/deploy.yml`, que builda o blog com o Hugo da versão acima e publica no GitHub Pages.

Requer, em Settings → Pages:
- **Source:** GitHub Actions;
- **Custom domain:** `blog.enoque.dev`, com "Enforce HTTPS".

No Cloudflare, `blog` é um `CNAME` para `enoqueleal.github.io`, em "DNS only".

Para simular o build de produção localmente:

```sh
rm -rf public && HUGO_ENVIRONMENT=production hugo --minify --gc --baseURL http://localhost:8000/
python3 -m http.server 8000 --directory public
```
