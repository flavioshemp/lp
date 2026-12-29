# Ulbra Signature — site (versão de 29/12/2026)

Site estático: HTML, CSS e JS, sem etapa de build. Basta publicar esta pasta inteira num servidor web.
Todos os caminhos são relativos, então funciona em qualquer subpasta.

Prévia atual: https://flavioshemp.github.io/lp/signature/

## Páginas

| Página | Arquivo |
|---|---|
| Home | `index.html` |
| Curso de Biomedicina (modelo das páginas de curso) | `cursos/saude/biomedicina/index.html` |
| Metodologia | `metodologia/index.html` |
| Gold Curriculum | `gold-curriculum/index.html` |

## Estrutura

- `css/style.css`: estilos próprios, todos com o prefixo `.ulbra-`, carregados depois do Bootstrap.
- `js/script.js`: menu do celular (painel com fundo desfocado), rolagem suave, carrosséis, cartões que viram (`[data-flip]`), FAQ, filtro de cursos por unidade e formulário.
- `img/`: imagens em WebP (`-sm` = versão para celular), logos em PNG e `compartilhar.jpg` (prévia de compartilhamento).
  - `img/cursos/`: fotos das páginas de curso.
  - `img/paginas/`: fotos e ícones da Metodologia e do Gold Curriculum.

## Dependências (CDN)

- Bootstrap **4.3.1** (CSS e `bootstrap.bundle.min.js`) e jQuery 3.3.1 slim, via jsDelivr. Não usar classes do Bootstrap 5.
- Google Fonts: Inter e Playfair Display.
- Cores da marca: `#0D3634`, `#045A52`, `#91BAA3`, `#F5CE99`, `#CCA269`, `#66563D` (variáveis `--ulbra-*` no topo do CSS).

## Topo da Home (hero em camadas)

1. Foto (`hero-bg`) → 2. sombreamento → 3. título "O SEU TEMPO IMPORTA" → 4. recorte da modelo (`hero-modelo`) → 5. degradê.
`hero-bg` e `hero-modelo` têm o mesmo enquadramento: não troque um sem o outro.
As posições ficam nas variáveis `--stage-h`, `--pos-x`, `--l1-*` e `--l2-*` de `.ulbra-hero`, por breakpoint.

## O que precisa ser ligado ou preenchido

1. **Formulário** (Home e páginas de curso): `<form id="form-inscricao" data-endpoint="">`. Coloque em `data-endpoint` a URL do CRM/API; o envio é POST com FormData.
   Textos a preencher: `[MENSAGEM DE ERRO]`, `[MENSAGEM DE SUCESSO]` e `[MENSAGEM DE ERRO NO ENVIO]`.
2. **Filtro de cursos por unidade** (Home, seção "Escolha a sua área"): cada curso tem `data-unidades="..."`.
   **Os vínculos atuais são de exemplo.** Substitua pelos reais: lista de slugs das unidades separados por espaço, como `canoas-rs torres-rs`.
   Os valores das opções do filtro são os mesmos slugs.
3. **Páginas de curso que ainda não existem**: os links com `data-pending` mostram o aviso "[FASE 2]".
   Ao criar a página do curso, tire o `data-pending` do link. Hoje só a Biomedicina está pronta, e ela serve de modelo para as outras.
   Quando todas existirem, o `.ulbra-toast` pode sair do HTML.
4. **Endereço final do site**: as tags de compartilhamento (`og:url`, `og:image`, `twitter:image`) apontam para
   `https://flavioshemp.github.io/lp/signature/`. Troque pelo domínio definitivo em todas as páginas. A imagem é `img/compartilhar.jpg` (1200×630).
5. **Política de Privacidade** (rodapé): o link está com `href="#"`.

## Comportamento no celular

- O menu abre como um painel no topo, com o resto da página desfocado por trás. Tocar fora do painel fecha o menu.
- A barra do menu fica translúcida, com desfoque, ao rolar a página.
- Nenhuma página deve rolar para o lado. Foi testado em 360, 390 e 768 px.
