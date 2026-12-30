# Porsche Sales Intelligence Dashboard

Dashboard interativo em HTML, CSS e JavaScript para analisar a concentração geográfica das vendas Porsche, os métodos de pagamento e a situação das entregas.

> **Status de publicação:** projeto preparado para GitHub Pages. O endereço público será preenchido depois que o repositório for criado e o primeiro deploy concluir. Não existe URL publicada nesta versão do pacote.

## Acessar e executar localmente

1. Baixe ou clone este repositório.
2. Abra `index.html` em um navegador moderno (Chrome, Edge ou Firefox).
3. Mantenha a conexão com a internet ativa para carregar o Chart.js pelo CDN.

Não há etapa de build: o próprio `index.html` contém a estrutura, os estilos, a lógica de filtros e os registros usados pelo dashboard. A imagem panorâmica do cabeçalho está em `assets/porsche-911-hero.webp` e é carregada como arquivo local, para funcionar também no GitHub Pages.

## Perguntas de negócio escolhidas

### 1. Quais estados e cidades concentram o maior volume de vendas e faturamento?

Foi escolhida porque volume e receita contam histórias diferentes. A Califórnia tem o maior número de vendas (16), enquanto o Texas lidera em faturamento (US$ 2.023.400,50, em 14 vendas). A análise por cidade também separa os dois critérios: Atlanta lidera em quantidade (3 vendas) e Las Vegas em faturamento (US$ 473.500, em 2 vendas). Essa comparação ajuda a identificar concentração comercial e localidades com maior valor transacionado.

### 2. Quais métodos de pagamento concentram mais vendas e faturamento?

Foi escolhida para entender a preferência de pagamento e a contribuição financeira de cada modalidade. O dashboard mostra contagem, soma dos preços e participação percentual das vendas por método. Wire Transfer é o método com maior frequência na base (26 vendas, 26%).

### 3. Como está distribuída a situação das entregas?

Foi escolhida para separar vendas já concluídas, pendências operacionais, itens em trânsito/enviados e cancelamentos. Na base completa, são 41 entregues, 33 classificadas como pendentes, 19 em trânsito/enviadas e 7 canceladas. O agrupamento simplifica a leitura executiva, mas o filtro mantém os status originais.

## Indicadores e regras de cálculo

| Indicador | Regra |
|---|---|
| Faturamento | Soma de `SalesPriceSanitized` nas linhas filtradas |
| Vendas | Contagem de registros nas linhas filtradas |
| Ticket médio | Faturamento dividido pela quantidade de vendas |
| Vendas por pagamento | Contagem por método |
| Faturamento por pagamento | Soma dos preços por método |
| Participação por pagamento | Vendas do método divididas pelas vendas filtradas |
| Entregas concluídas | Contagem de `Delivered` |
| Vendas canceladas | Contagem de `Cancelled` |
| Vendas pendentes | Soma dos status definidos como pendentes abaixo |
| Em trânsito/enviadas | `In Transit` + `Shipped` |

### Agrupamento operacional dos status

- **Entregues:** `Delivered` — 41 registros.
- **Pendentes:** `Pending`, `Pending Approval`, `Pending Review`, `Awaiting Delivery`, `Awaiting Pickup` e `Awaiting Review` — 33 registros.
- **Em trânsito/enviadas:** `In Transit` e `Shipped` — 19 registros.
- **Canceladas:** `Cancelled` — 7 registros.

As opções do filtro de status preservam os dez rótulos originais encontrados na planilha. O agrupamento afeta somente os cartões e a barra empilhada.

## Filtros e visualizações

Os quatro filtros são combináveis e recalculam os indicadores e gráficos:

- Estado;
- Modelo Porsche;
- Método de pagamento;
- Status original da entrega.

O botão **Limpar filtros** restaura a visão completa. As visualizações incluem ranking de estados por faturamento, tabela de estados com volume e faturamento, ranking de cidades, rosca de participação por pagamento, barras de faturamento por método, tabela de pagamentos e barra empilhada de status.

## Tratamento e qualidade dos dados

Fonte: arquivo `Projeto Porsche.xlsx`, aba `Sanitized` (100 linhas de dados e 12 colunas na origem).

1. **Escopo:** foram usados os campos necessários à análise: identificador da venda, data, modelo, ano do modelo, preço, quilometragem, método de pagamento, cidade, estado e status da entrega.
2. **Minimização:** `customer_name` e `salesperson` não foram incorporados ao dashboard. O arquivo Excel original também não faz parte deste repositório.
3. **Preço:** `SalesPriceSanitized`, que está representado como texto na planilha, foi convertido em número na estrutura de dados do HTML para permitir soma, média e agregações.
4. **Datas inválidas:** 24 de 100 datas estão marcadas como `INVALID`. Esses registros foram mantidos nas análises de receita, geografia, pagamento e entrega, mas não foi criado gráfico temporal para não omitir vendas nem sugerir uma evolução incompleta.
5. **Ano do modelo:** todos os 100 registros têm ano 2022; por isso, o campo não é usado como dimensão comparativa.
6. **Status:** os dez rótulos foram mantidos no filtro e agrupados em quatro categorias operacionais, com regra explícita nesta documentação.
7. **Valores e moeda:** os valores são apresentados com símbolo US$ por escolha de apresentação do dashboard. A planilha não possui coluna de moeda; portanto, essa formatação é uma hipótese visual e deve ser confirmada antes de tratar o montante como moeda de origem.

A base contém 40 modelos, 33 estados, 79 cidades, 9 métodos de pagamento e 10 status originais. A análise usa as 100 linhas; as 24 datas inválidas não foram descartadas da base inteira.

## Prompt que orientou a versão final

O texto abaixo registra o briefing consolidado usado para orientar a implementação final. Ele reúne o pedido inicial e os refinamentos feitos durante a construção:

```text
Crie um dashboard executivo interativo em um único arquivo HTML, com CSS e JavaScript, usando os 100 registros da aba Sanitized da planilha Projeto Porsche.xlsx.

Objetivo principal: responder quais estados e cidades concentram o maior volume de vendas e faturamento. Inclua também duas perspectivas operacionais: (1) quais métodos de pagamento concentram a quantidade de vendas, o faturamento e a participação percentual; (2) como as vendas se distribuem entre entregues, pendentes, em trânsito/enviadas e canceladas.

Indicadores: faturamento total, quantidade de vendas, ticket médio, estado líder em faturamento, vendas por método de pagamento, faturamento por método, participação percentual por método, entregas concluídas (Delivered), canceladas (Cancelled), pendentes e em trânsito/enviadas.

Visualizações: barras para faturamento por estado; tabela/ranking de estados com quantidade e faturamento; tabela Top 10 de cidades com quantidade e faturamento; rosca para participação dos métodos de pagamento; barras para faturamento por método; barra empilhada para a situação operacional das entregas.

Filtros obrigatórios, combináveis e funcionais: Estado, Modelo, Método de pagamento e Status da entrega. Ao alterar qualquer filtro, recalcular todos os cartões, tabelas e gráficos. Incluir botão para limpar os filtros. Manter os status originais como opções de filtro.

Tratamento de dados: usar preço numérico; manter os 100 registros para as análises não temporais; não criar análise de evolução temporal porque 24 datas são inválidas; não comparar ano do modelo porque todos os registros são de 2022. Agrupar como pendentes: Pending, Pending Approval, Pending Review, Awaiting Delivery, Awaiting Pickup e Awaiting Review. Agrupar como em trânsito/enviadas: In Transit e Shipped. Não misturar canceladas com pendências.

Identidade visual: dashboard premium inspirado no universo visual Porsche, com fundo preto/grafite, texto branco/cinza e vermelho como acento; layout limpo, alto contraste, hierarquia tipográfica forte e responsividade. Não usar logotipo oficial sem arquivo de marca autorizado. Exibir moeda como US$ apenas como convenção de apresentação, pois a origem não tem campo de moeda.

Entregar um HTML autocontido com dados incorporados, filtros funcionais, gráficos interativos e nota metodológica sobre a qualidade dos dados.
```

### O que mudou até a versão final

- **Do escopo à análise:** o pedido inicial foi refinado para três perguntas de negócio: geografia, pagamentos e entregas.
- **Dos gráficos aos indicadores:** foram definidas fórmulas para faturamento, contagem, ticket médio e participação percentual.
- **Filtros funcionais:** os filtros passaram a ser combináveis e a atualizar todos os cartões, tabelas e gráficos, em vez de serem apenas elementos decorativos.
- **Qualidade dos dados:** foram registradas as 24 datas inválidas, a constância do ano 2022, a conversão do preço e as regras para agrupar status.
- **Identidade visual:** a primeira estrutura foi refinada para a linguagem premium escura, com grafite, branco/cinza e vermelho como cor de destaque. A versão visual final ganhou uma imagem panorâmica automotiva no topo, armazenada localmente em `assets/porsche-911-hero.webp`. O HTML não usa logotipo oficial.

## Ferramentas utilizadas

- **ChatGPT:** apoio na leitura e interpretação da base, escolha das perguntas de negócio, definição das regras de indicadores, estruturação do prompt e elaboração/revisão do HTML, CSS e JavaScript.
- **ChatGPT Canvas:** não foi utilizado.
- **Canva:** foi explorado em uma etapa visual preliminar, mas não gerou o código HTML final.
- **Agente autônomo com skill de programação:** não foi utilizado para construir o HTML final. A implementação entregue é código HTML/CSS/JavaScript.
- **Gráficos:** Chart.js 4.4.7, carregado por CDN.
- **Imagem de cabeçalho:** imagem ilustrativa gerada por IA e incluída no repositório; não é fotografia oficial da fabricante.

## Evidência de funcionamento: exemplo de filtro

Exemplo reproduzível: selecione **Estado = TX**. O dashboard deve mostrar:

| Indicador após filtro TX | Resultado esperado |
|---|---:|
| Vendas | 14 |
| Faturamento | US$ 2.023.400,50 |
| Ticket médio | US$ 144.528,61 |
| Entregues | 4 |
| Pendentes | 6 |
| Em trânsito/enviadas | 4 |
| Canceladas | 0 |

Para gerar uma captura real do navegador, siga a seção [Gerar evidência de filtro](#gerar-evidência-de-filtro). A imagem `evidence/dashboard-filtro-texas.png` pode ser adicionada ao repositório depois de executar o script localmente.

## Gerar evidência de filtro

Requer Node.js e Playwright/Chromium instalados na máquina:

```bash
npm install --no-save playwright
npx playwright install chromium
node scripts/capture-evidence.mjs
```

O script inicia um servidor local, abre `index.html`, seleciona Texas, verifica os KPIs esperados e grava uma captura de página inteira em `evidence/dashboard-filtro-texas.png`.

## Publicar no GitHub Pages

O repositório já inclui o workflow `.github/workflows/deploy-pages.yml` para publicar o conteúdo da raiz após um push na branch `main`.

1. Crie no GitHub um repositório **público** chamado `porsche-sales-intelligence`.
2. Envie o conteúdo desta pasta para a branch `main`.
3. No repositório, abra **Settings → Pages** e escolha **GitHub Actions** como origem de publicação.
4. Acompanhe **Actions** até o workflow `Deploy GitHub Pages` terminar com sucesso.
5. O endereço esperado será `https://SEU-USUARIO.github.io/porsche-sales-intelligence/`. Troque `SEU-USUARIO` pelo seu nome de usuário e confirme o link em **Settings → Pages → Visit site**.

Com Git instalado, os comandos básicos são:

```bash
git init -b main
git add .
git commit -m "feat: publish Porsche sales dashboard"
git remote add origin https://github.com/SEU-USUARIO/porsche-sales-intelligence.git
git push -u origin main
```

O Pages é público. Antes do push, confirme que você tem autorização para divulgar os dados comerciais incorporados no HTML. O workbook original não está incluído; mesmo assim, os registros de venda usados no dashboard ficam visíveis no código-fonte publicado.

## Observação de marca

Este é um projeto independente de portfólio, com identidade visual inspirada em carros esportivos premium. Não é um produto oficial da Porsche AG e não possui afiliação ou endosso da marca.
