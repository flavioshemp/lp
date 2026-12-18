# Ulbra Signature — Home (Fase 1)

Estrutura (uma pasta, caminhos relativos):

- `index.html` — Home completa (cabeçalho, menus, 9 seções e rodapé)
- `css/style.css` — estilos próprios (prefixo `.ulbra-`), carregados depois do Bootstrap 4.3.1
- `js/script.js` — menus, abas, destinos pendentes, parallax do hero, faixa e formulário
- `img/` — imagens otimizadas (WebP). `hero-bg` e `hero-modelo` são a mesma foto da Prancheta 9
  (fotosignature3), com o mesmo enquadramento: fundo e recorte da modelo. Não troque uma sem a outra.

## Hero em camadas
1. Foto original → 2. sombreamento → 3. título "O SEU TEMPO IMPORTA" → 4. recorte da modelo → 5. fade.
As posições ficam nas variáveis CSS `--stage-h`, `--pos-x`, `--l1-*` e `--l2-*` de `.ulbra-hero`,
por breakpoint (mobile, ≥768, ≥992). O texto da direita vira bloco abaixo da foto em telas menores que 1200px.

## Destinos da Fase 2 (pendências sinalizadas)
Links com `data-pending` já apontam para a URL prevista e, por enquanto, mostram o aviso "[FASE 2]":

| Destino | URL prevista | Comportamento atual |
|---|---|---|
| Metodologia | `metodologia/` | menu leva à Smart Week; botão mostra o aviso |
| Gold Curriculum | `gold-curriculum/` | menu leva à seção Gold; botão mostra o aviso |
| 6 áreas | `cursos/<area>/` | abre a aba da área na Home |
| 32 cursos | `cursos/<area>/<curso>/` | aviso |
| 13 unidades | `unidades/<cidade>/` | pré-seleciona a unidade no formulário |
| Inscrição | `inscricao/` (em `data-route-next`) | hoje os botões levam ao formulário da Home (#inscricao) |

Para ativar uma página: remova `data-pending` do link. Para a Inscrição, troque `href="#inscricao"` pelo valor de `data-route-next`.
Quando todas existirem, remova o `.ulbra-toast` do HTML.

## Formulário
`<form id="form-inscricao" data-endpoint="">`: informe a URL do CRM/API para enviar via POST (FormData + `origem=signature-home`).
Marcadores a preencher: `[MENSAGEM DE ERRO]`, `[MENSAGEM DE SUCESSO]` e `[MENSAGEM DE ERRO NO ENVIO]`.
