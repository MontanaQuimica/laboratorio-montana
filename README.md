# Laboratório Montana

Simulador web de acabamentos Montana em mesas de madeira (entrega v1).

## Funcionalidades
- 3 modelos de mesa ilustrativos (jantar retangular, redonda, de centro). Os desenhos são deste projeto, não são oficiais.
- 2 produtos Montana, 13 acabamentos: Osmocolor Base Solvente (12 cores) e Verniz Premium Copal Incolor (Brilhante).
- Paleta com as miniaturas oficiais carregadas direto de montana.com.br.
- Comparação antes e depois com controle deslizante (mouse, toque e teclado).
- Aviso fixo de que as cores são uma simulação ilustrativa.
- Transições suaves, com respeito a prefers-reduced-motion; layout para celular e computador.
- Link para a página oficial de cada produto.

## Tecnologias
HTML, CSS e JavaScript puros, sem dependências. Publicação em Cloudflare Workers.

## Estrutura
- `index.html`: o site completo (página única).
- `worker.mjs`: Worker que serve o mesmo HTML (conteúdo embutido).

## Execução local
Abra `index.html` no navegador. É preciso internet para carregar a logo e as miniaturas.

## Publicação
O Worker `laboratorio-montana` foi enviado pela API da Cloudflare (script `worker.mjs`) e ativado em workers.dev. Ao alterar `index.html`, o HTML embutido em `worker.mjs` precisa ser atualizado antes de um novo deploy.

## Testes feitos
- Todas as URLs de imagens (logo e 13 miniaturas) retornaram 200 e são imagens.
- Verificação de sintaxe do JavaScript.
- Abertura da URL publicada (ver documento de entrega).

## Limitações
- As cores são aproximações: média do centro de cada miniatura oficial misturada com um tom de madeira crua. O resultado real depende da madeira, da preparação e da aplicação.
- Teste em navegador real (cliques e toque) ainda não executado.
- Linha Moveleira e outras cartelas não incluídas.
- As imagens não são copiadas para o repositório: dependem de montana.com.br.

## Fontes
- https://montana.com.br/produto/osmocolor-base-solvente/
- https://montana.com.br/produto/verniz-premium-copal/
- Logo: https://montana.com.br/wp-content/themes/montana/assets/logo.svg
