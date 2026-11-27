# Nunes Marcenaria

Site da Nunes Marcenaria, de móveis planejados na Grande Vitória (ES), feito em React sem etapa de build. As páginas são Início, Projetos, Como trabalhamos, Projete no seu espaço, Orçamento e Nossa história.

## Arquivos

- `index.html`: página que carrega o React e os scripts
- `app.js`: o app em React (React 18 com htm)
- `desenho.js`: desenho dos móveis em canvas, usado no topo e na simulação
- `estilo.css`: estilos do site
- `fotos/`: fotos dos projetos, tiradas do Instagram @nuness.marcenaria
- `planilha/`: script que grava os pedidos de orçamento numa planilha do Google, com o passo a passo no `LEIA-ME.md`

## Como publicar

O site está em https://nunes-marcenaria.netlify.app e o Netlify publica sozinho a cada mudança na branch `main`. Ao mudar `app.js`, `desenho.js` ou `estilo.css`, aumente o número `?v=` no `index.html`.

Os pedidos de orçamento vão para uma planilha do Google. O passo a passo está em `planilha/LEIA-ME.md`, e o endereço do script fica em `PLANILHA_URL`, no começo do `app.js`.
