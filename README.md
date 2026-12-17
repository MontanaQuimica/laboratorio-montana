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
- `README.md`: este documento.

Observação: o script do Worker usado na publicação (que serve o mesmo HTML embutido) foi enviado diretamente à Cloudflare por API e não está versionado neste repositório.

## Execução local
Abra `index.html` no navegador. É preciso internet para carregar a logo e as miniaturas.

## Publicação
O Worker `laboratorio-montana` foi enviado pela API da Cloudflare e ativado em workers.dev. O Worker embute o conteúdo de `index.html`; ao alterar o arquivo, é preciso gerar e enviar um novo deploy do Worker.

## Testes feitos
- Todas as URLs de imagens (logo e 13 miniaturas) retornaram 200 e são imagens.
- Verificação de sintaxe do JavaScript.
- Abertura da URL publicada por requisição HTTP (ver documento de entrega).

## Limitações
- As cores são aproximações: média do centro de cada miniatura oficial misturada com um tom de madeira crua. O resultado real depende da madeira, da preparação e da aplicação.
- Teste em navegador real (cliques e toque) ainda não executado.
- Linha Moveleira e outras cartelas não incluídas.
- As imagens não são copiadas para o repositório: dependem de montana.com.br.

## Fontes
- https://montana.com.br/produto/osmocolor-base-solvente/
- https://montana.com.br/produto/verniz-premium-copal/
- Logo: https://montana.com.br/wp-content/themes/montana/assets/logo.svg
