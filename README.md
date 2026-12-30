# projeto-porsche--DIo
Dashboard interativo em HTML, CSS e JavaScript para analisar a concentração geográfica das vendas Porsche, os métodos de pagamento e a situação das entregas gerado com Canvas no CHatGPT

erguntas de negócio escolhidas

1. Quais estados e cidades concentram o maior volume de vendas e faturamento?
Foi escolhida porque volume e receita contam histórias diferentes. A Califórnia tem o maior número de vendas (16), enquanto o Texas lidera em faturamento (US$ 2.023.400,50, em 14 vendas). A análise por cidade também separa os dois critérios: Atlanta lidera em quantidade (3 vendas) e Las Vegas em faturamento (US$ 473.500, em 2 vendas). Essa comparação ajuda a identificar concentração comercial e localidades com maior valor transacionado.

2. Quais métodos de pagamento concentram mais vendas e faturamento?
Foi escolhida para entender a preferência de pagamento e a contribuição financeira de cada modalidade. O dashboard mostra contagem, soma dos preços e participação percentual das vendas por método. Wire Transfer é o método com maior frequência na base (26 vendas, 26%).
3. Como está distribuída a situação das entregas?

4. 
Foi escolhida para separar vendas já concluídas, pendências operacionais, itens em trânsito/enviados e cancelamentos. Na base completa, são 41 entregues, 33 classificadas como pendentes, 19 em trânsito/enviadas e 7 canceladas. O agrupamento simplifica a leitura executiva, mas o filtro mantém os status originais.


Indicadores e regras de cálculo
Indicador	Regra
Faturamento	Soma de SalesPriceSanitized nas linhas filtradas
Vendas	Contagem de registros nas linhas filtradas
Ticket médio	Faturamento dividido pela quantidade de vendas
Vendas por pagamento	Contagem por método
Faturamento por pagamento	Soma dos preços por método
Participação por pagamento	Vendas do método divididas pelas vendas filtradas
Entregas concluídas	Contagem de Delivered
Vendas canceladas	Contagem de Cancelled
Vendas pendentes	Soma dos status definidos como pendentes abaixo
Em trânsito/enviadas	In Transit + Shipped
