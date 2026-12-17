# Laboratório Montana

Simulador **ilustrativo** que mostra como uma mesa de madeira ficaria com acabamentos Montana. A pessoa escolhe o modelo de mesa, o produto e a cor, e compara a madeira crua com o acabamento arrastando sobre a imagem.

- **Site publicado:** https://laboratorio-montana.informatica-89e.workers.dev
- **Versão:** 1.0.0 (17/12/2026)

> As cores são uma simulação ilustrativa. O resultado real depende da madeira, da preparação e da aplicação.

## Funcionalidades
- 3 modelos de mesa ilustrativos (jantar retangular, redonda e de centro), desenhados em SVG para este projeto. Não são produtos Montana.
- 2 produtos e 13 acabamentos confirmados no site oficial:
  - **Osmocolor Base Solvente** (stain, uso externo e interno): Black, Nogueira, Ipê, Cedro, Mogno, Imbuia, Castanheira, Canela, Natural UV Gold, Transparente, Incolor UV Glass e Branco Neve.
  - **Verniz Premium Copal** (brilhante, uso interno): Incolor (Brilhante).
- Paleta com as miniaturas oficiais de cada cor.
- Comparação antes e depois com mouse, toque (arrastar sobre a imagem) e teclado (barra deslizante).
- Aviso de simulação sempre visível.
- Links para a página oficial do produto e para Onde comprar.
- Transições suaves, com respeito à preferência de movimento reduzido (`prefers-reduced-motion`).
- Layout para celular e computador.
- Rota `/health` para monitoramento.

## Tecnologias
- HTML, CSS e JavaScript puros, sem dependências.
- Cloudflare Workers (módulo ES), com a página embutida no `worker.mjs`.

## Estrutura
| Arquivo | Função |
|---|---|
| `worker.mjs` | Código publicado no Worker `laboratorio-montana`. Contém a página completa (constante `HTML`), cabeçalhos de segurança e as rotas `/`, `/health` e 404. |
| `wrangler.toml` | Configuração para publicar com o Wrangler. |
| `scripts/extract-html.mjs` | Gera `index.html` a partir do `worker.mjs` para abrir o site localmente. |

## Executar localmente
```bash
# Opção 1: com o Wrangler
npx wrangler dev

# Opção 2: gerar index.html e abrir no navegador
node scripts/extract-html.mjs
```
As imagens são carregadas de montana.com.br, então é preciso estar conectado à internet.

## Publicação
- Serviço: Cloudflare Worker `laboratorio-montana`, conta Informatica@montana.com.br, subdomínio workers.dev ativado.
- A v1 foi publicada por envio direto pela API do Cloudflare. **Este repositório não está ligado a deploy automático:** um commit não publica o site sozinho.
- Para publicar uma nova versão: `npx wrangler deploy`.

## Testes feitos na v1 (17/12/2026)
- Sintaxe do JavaScript da página conferida com `node --check`.
- Teste de comportamento com jsdom sobre a página publicada: 3 modelos, 2 produtos, 12 cores no Osmocolor e 1 no Copal; troca de modelo, cor e produto; link do produto atualizado; barra de comparação atualizando o recorte; aviso presente; nenhum erro de JavaScript.
- URL publicada: `/` respondeu 200 (text/html), `/health` 200, rota inexistente 404.
- Todas as imagens oficiais e a logo responderam 200 com tipo de imagem (image/webp e image/svg+xml).
- **Não feito:** teste visual em navegador real e em celular físico.

## Limitações
- Os tons são aproximações calculadas a partir da cor média do centro de cada miniatura oficial.
- A miniatura do Copal Incolor é a imagem `seladora-nitro-incolor`, a mesma usada na página oficial do Copal.
- Se o site da Montana mudar os endereços das imagens, elas deixam de aparecer.
- Fora do escopo: 3D, realidade aumentada, envio de foto, venda, cadastro e cálculo de rendimento.

## Fontes
- Logo: https://montana.com.br/wp-content/themes/montana/assets/logo.svg
- Osmocolor Base Solvente: https://montana.com.br/produto/osmocolor-base-solvente/
- Verniz Premium Copal: https://montana.com.br/produto/verniz-premium-copal/
- Onde comprar: https://montana.com.br/onde-comprar/
- Miniaturas: https://montana.com.br/wp-content/uploads/2024/05/

Marca, logo, nomes e imagens pertencem à Montana Química.
