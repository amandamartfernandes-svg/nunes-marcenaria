# Planilha de pedidos de orçamento

Cada pedido enviado pelo formulário do site vira uma linha nova na aba **Pedidos** de uma planilha do Google, na hora do envio. Quando o cliente fez uma simulação, a imagem vai para a pasta "Nunes Marcenaria - simulações do site" no Google Drive e a planilha guarda o link. A coluna **Status** começa como "Novo" para a Nunes acompanhar o atendimento.

O ideal é fazer a instalação na conta Google da própria Nunes, para os pedidos chegarem direto para eles.

## Instalação (uns 5 minutos)

1. Crie uma planilha nova no Google Planilhas, por exemplo "Pedidos do site".
2. No menu **Extensões**, abra o **Apps Script**.
3. Apague o código que aparece e cole o conteúdo do arquivo `Codigo.gs` desta pasta. Salve.
4. Clique em **Implantar** > **Nova implantação**, escolha o tipo **App da Web** e preencha:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
5. Clique em **Implantar** e autorize o acesso quando o Google pedir. Ele pede acesso à planilha e ao Drive porque o script grava as linhas e salva as imagens das simulações.
6. Copie o endereço do app da Web, que termina em `/exec`.
7. No arquivo `app.js` do site, cole esse endereço entre as aspas da linha `const PLANILHA_URL = "";` e publique de novo.

Para conferir se está no ar, abra o endereço `/exec` no navegador: deve aparecer a mensagem "Planilha de pedidos da Nunes Marcenaria no ar."

## Observações

- O formulário só funciona com a planilha quando o site está publicado (GitHub Pages ou outro endereço). No protótipo do Claude, a página não consegue enviar para fora e mostra um aviso.
- Se mudar o código do script depois, use **Implantar** > **Gerenciar implantações** > editar > **Nova versão**, para manter o mesmo endereço.
- O site tem um campo escondido que barra envios automáticos de robôs, e o script impede que um texto digitado vire fórmula na planilha.
