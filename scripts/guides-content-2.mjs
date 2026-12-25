import { SPRINT_GUIDES } from './guides-content-3.mjs';
import { SPRINT_GUIDES_2 } from './guides-content-4.mjs';
import { SPRINT_GUIDES_3 } from './guides-content-5.mjs';
// Supporting articles from the 12-week content calendar (https://claude.ai/artifact/59Q9eCP4yXgvp7ADqvRKSH).
// Same format as guides-content.mjs; appended to GUIDES there. A language may carry its own `sources` list
// (used instead of the guide's shared one). Slugs are permanent once live.

const SNACK_SOURCES = [
  ['British Nutrition Foundation: Healthy snacking for adults', 'https://nutrition.org.uk/media/jjfb3ifj/healthy-snacking-for-adults.pdf'],
  ['Douglas et al. (2014), Effects of high-protein vs. high-fat snacks on appetite control, satiety, and eating initiation in healthy women, Nutrition Journal', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/'],
  ['Flood-Obbagy & Rolls (2009), The effect of fruit in different forms on energy intake and satiety at a meal, Appetite', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/'],
  ['Ruddick-Collins et al. (2022), Timing of daily calorie loading affects appetite and hunger responses without changes in energy metabolism, Cell Metabolism', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/'],
  ['USDA FoodData Central', 'https://fdc.nal.usda.gov/'],
];

const MEAL_PREP_SOURCES = [
  ['Ducrot et al. (2017), Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults, International Journal of Behavioral Nutrition and Physical Activity', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5288891/'],
  ['Zlatevska, Dubelaar & Holden (2014), Sizing up the effect of portion size on consumption: a meta-analytic review, Journal of Marketing', 'https://researchers.mq.edu.au/en/publications/sizing-up-the-effect-of-portion-size-on-consumption-a-meta-analyt/'],
  ['Food Standards Agency, Student guide to food safety and hygiene', 'https://www.food.gov.uk/safety-hygiene/student-guide-to-food-safety-and-hygiene'],
  ['Food Standards Agency, Christmas food safety tips (rice dishes)', 'https://www.food.gov.uk/print/pdf/node/3381'],
  ['USDA Food Safety and Inspection Service, Leftovers and food safety', 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety'],
];

export const MORE_GUIDES = [
  {
    key: 'low-calorie-snacks',
    published: '2026-12-04', updated: '2026-12-04',
    sources: SNACK_SOURCES,
    en: {
      slug: 'low-calorie-snacks',
      title: 'Low calorie snacks that keep you full (under 250 kcal)',
      description: '12 low calorie, high protein snacks with the calories and protein for each, from 3-minute yogurt bowls to no-prep supermarket picks.',
      h1: 'Low calorie snacks that keep you full',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `The best low calorie snacks for weight loss have two things in common: they sit around 150 to 250 kcal, and they carry real protein. Below are the four snacks from the Fitmeplan, eight no-prep options you can grab in any supermarket, and the "healthy" snacks that quietly cost you 300 kcal.

Snacks were my weak spot when I was losing weight. Meals were easy to plan. The afternoon wasn't. What fixed it was not willpower, it was what I picked. When I was most focused, my go-to was Greek yogurt with a scoop of whey and some fruit, usually a peach or a nectarine. And I stayed away from cereal and nuts, which pack a lot of calories into a small portion.

### What makes a snack keep you full

Calories tell you what a snack costs. Protein and volume tell you how long it lasts.

- **Protein first.** In a [small study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), women who had a 160 kcal high-protein yogurt in the afternoon felt less hungry and waited about 30 minutes longer before asking for dinner than when they had the same calories as chocolate.
- **Volume second.** Fruit, cucumber and tomatoes add bulk for very few calories. That's why I'd rather add more fruit than add nuts: a bigger portion beats a denser one.
- **Fat in small doses.** Nuts and peanut butter are healthy, but calorie-dense. A 30 g handful of mixed nuts is about 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)) before you've noticed.

### The 4 snacks in the Fitmeplan

Every snack in the plan has at least 13 g of protein and takes 10 minutes or less.

| Snack | kcal | Protein | Time |
| --- | --- | --- | --- |
| [Chocolate protein yogurt](/recipes/chocolate-protein-yogurt/) | 140 | 16 g | 3 min |
| [Boiled eggs and cucumber](/recipes/boiled-eggs-cucumber-snack/) | 160 | 13 g | 10 min |
| [Rice cakes with cottage cheese, hummus and cucumber](/recipes/rice-cakes-cottage-cheese-hummus/) | 210 | 14 g | 3 min |
| [Apple slices with peanut butter yogurt dip](/recipes/apple-slices-peanut-butter-yogurt-dip/) | 240 | 14 g | 3 min |

**Chocolate protein yogurt** is my answer to the 4pm sweet craving: 150 g of 0% Greek yogurt, a spoon of cocoa, a little honey and a few berries. It tastes like dessert and has more protein than two eggs.

**Boiled eggs and cucumber** is the one to batch. Boil six eggs on Sunday and you have three snacks ready in the fridge.

**Rice cakes with cottage cheese** gives you crunch, which is what most people miss when they cut crisps.

**Apple with peanut butter yogurt dip** is the most filling of the four. If you want a bigger portion for the same calories, swap the peanut butter for more fruit.

### 8 no-prep low calorie snacks

For days when you didn't prep anything. Values are rounded from [USDA FoodData Central](https://fdc.nal.usda.gov/) (whey from typical product labels), so check your pack.

| Snack | About kcal | About protein |
| --- | --- | --- |
| Half a tin of tuna in water (55 g drained) with cucumber | 60 | 14 g |
| 1 boiled egg | 80 | 6 g |
| 150 g pot of 0% Greek yogurt | 85 | 15 g |
| 1 apple, pear or orange | 60–100 | under 1 g |
| 20 g air-popped popcorn | 90 | 3 g |
| 100 g cottage cheese with cherry tomatoes | 100 | 11 g |
| 30 g whey protein shaken with water | 110–120 | 22–24 g |
| 100 g shelled edamame | 120 | 11 g |

Pair a low-protein option with a high-protein one when you can: an apple with a yogurt pot is about 170 kcal and 15 g of protein, and it holds far longer than the apple alone. My own go-to stacks three: a 150 g pot of Greek yogurt, a 30 g scoop of whey stirred in and a peach, for about 260 kcal and close to 40 g of protein.

### "Healthy" snacks that cost more than you think

- **Nuts straight from the bag.** A handful turns into three. Portion 15 to 20 g into a small box.
- **Cereal, granola and cereal bars.** A bowl or a bar is easily 180 to 250 kcal with little protein. I avoided both.
- **Dried fruit.** Same sugar as fresh fruit in a much smaller portion, so it's easy to eat a lot.
- **Smoothies.** You drink the fruit instead of chewing it, and it fills you less. In [one study](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), eating a whole apple before lunch cut calories at the meal by 15% and was more filling than apple sauce or apple juice. Eat the fruit whole.

### When and where to snack

I pushed more of my calories towards the end of the day so I could go to bed with a full stomach. In a [2022 trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), people on the same calories lost the same weight whether their biggest meal was breakfast or dinner, though a big breakfast left them less hungry. So put your snack where your hunger peaks, whether that's 4pm or 9pm.

If you work at a desk, sitting all day is the bigger trap. I use a standing desk and make a point of not sitting the whole day. A coffee usually gets me through the afternoon dip (watch the milk and sugar), and when I need something to eat, it's fruit: peaches and nectarines are my favourites.

### How many snacks, and how big?

The [British Nutrition Foundation](https://nutrition.org.uk/media/jjfb3ifj/healthy-snacking-for-adults.pdf) suggests about 80% of your calories come from meals and about 20% from snacks and drinks. For a moderately active adult with two snacks a day, that's around 200 kcal per snack for women and 250 kcal for men. If you're in a calorie deficit, count snacks inside your daily calories, not on top of them.

Some people do better with one snack, or none. If you're never hungry between lunch and dinner, you don't need one. [Work out your daily calories](/) first, then decide where snacks fit.

### Questions people ask

**Are snacks bad for weight loss?** No. What matters is your total for the day. A planned 150 kcal snack that stops you overeating at dinner helps.

**What is the best low calorie snack before bed?** Something with protein and little sugar: a Greek yogurt pot or cottage cheese. I kept part of my calories for the evening for exactly this.

**Is fruit a good snack for weight loss?** Yes, it's filling for its calories. Add a protein source to make it last longer.

**What can I eat when I'm hungry at night?** Start with water or tea, then a protein snack under 150 kcal. If it happens every night, your dinner may be too small.

For more foods to build snacks from, see the [high protein low calorie foods list](/guides/high-protein-foods/). To see snacks inside a full week, open the [7-day meal plan for weight loss](/guides/weight-loss-meal-plan/).

[[cta:Get a free plan with snacks sized to me]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'snacks-saudaveis-para-emagrecer',
      title: 'Snacks saudáveis para emagrecer (até 250 kcal) | Fitmeplan',
      description: '12 snacks saudáveis e ricos em proteína, com calorias e proteína de cada um, de iogurtes em 3 minutos a opções sem preparação no supermercado.',
      h1: 'Snacks saudáveis para emagrecer que te deixam saciado',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Os melhores snacks para emagrecer têm duas coisas em comum: ficam entre 150 e 250 kcal e têm proteína a sério. Aqui tens os quatro snacks do Fitmeplan, oito opções sem preparação que encontras em qualquer supermercado e os snacks "saudáveis" que te custam 300 kcal sem dares por isso.

Os snacks eram o meu ponto fraco quando estava a perder peso. As refeições eram fáceis de planear. O lanche da tarde não. O que mudou não foi a força de vontade, foi o que eu escolhia. Nas fases mais focadas, o meu snack de eleição era iogurte grego com uma dose de whey e fruta, normalmente um pêssego ou uma nectarina. E fugia dos cereais e dos frutos secos, que concentram muitas calorias numa porção pequena.

### O que faz um snack saciar

As calorias dizem quanto custa um snack. A proteína e o volume dizem quanto tempo dura.

- **Primeiro a proteína.** Num [pequeno estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), mulheres que comeram um iogurte rico em proteína de 160 kcal à tarde tiveram menos fome e esperaram cerca de 30 minutos mais para pedir o jantar do que quando comeram as mesmas calorias em chocolate.
- **Depois o volume.** Fruta, pepino e tomate dão volume com muito poucas calorias. Por isso prefiro aumentar a fruta do que juntar frutos secos: uma porção maior ganha a uma mais densa.
- **Gordura em doses pequenas.** Frutos secos e manteiga de amendoim são saudáveis, mas muito calóricos. Uma mão-cheia de 30 g de frutos secos tem cerca de 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)).

### Os 4 snacks do Fitmeplan

Todos têm pelo menos 13 g de proteína e fazem-se em 10 minutos ou menos.

| Snack | kcal | Proteína | Tempo |
| --- | --- | --- | --- |
| [Iogurte proteico de chocolate](/pt/receitas/iogurte-proteico-de-chocolate/) | 140 | 16 g | 3 min |
| [Ovos cozidos com pepino](/pt/receitas/ovos-cozidos-com-pepino/) | 160 | 13 g | 10 min |
| [Bolachas de arroz com queijo cottage, húmus e pepino](/pt/receitas/bolachas-de-arroz-com-queijo-cottage-e-humus/) | 210 | 14 g | 3 min |
| [Maçã às fatias com dip de iogurte e manteiga de amendoim](/pt/receitas/maca-com-dip-de-iogurte-e-manteiga-de-amendoim/) | 240 | 14 g | 3 min |

**Iogurte proteico de chocolate** é a minha resposta à vontade de doce a meio da tarde: 150 g de iogurte grego 0%, uma colher de cacau, um pouco de mel e uns frutos vermelhos. Sabe a sobremesa e tem mais proteína do que dois ovos.

**Ovos cozidos com pepino** é o snack para preparar com antecedência. Coze seis ovos ao domingo e tens três snacks prontos no frigorífico.

**Bolachas de arroz com queijo cottage** dão-te a crocância que mais falta faz quando cortas as batatas fritas de pacote.

**Maçã com dip de iogurte e manteiga de amendoim** é o mais saciante dos quatro. Se quiseres uma porção maior com as mesmas calorias, troca a manteiga de amendoim por mais fruta.

### 8 snacks sem preparação

Para os dias em que não preparaste nada. Os valores são arredondados a partir da [USDA FoodData Central](https://fdc.nal.usda.gov/) (o whey, de rótulos típicos), confirma no rótulo.

| Snack | Cerca de kcal | Cerca de proteína |
| --- | --- | --- |
| Meia lata de atum ao natural (55 g escorrido) com pepino | 60 | 14 g |
| 1 ovo cozido | 80 | 6 g |
| Iogurte grego 0% (150 g) | 85 | 15 g |
| 1 maçã, pera ou laranja | 60–100 | menos de 1 g |
| 20 g de pipocas feitas sem óleo | 90 | 3 g |
| 100 g de queijo cottage com tomate cherry | 100 | 11 g |
| 30 g de whey batido com água | 110–120 | 22–24 g |
| 100 g de tremoços (escorridos) | 120 | 15 g |

Os tremoços são o snack português mais subestimado: muita proteína e fibra por poucas calorias. São salgados, por isso passa-os por água antes de comer.

Sempre que puderes, junta uma opção com pouca proteína a uma com muita: uma maçã com um iogurte grego dá cerca de 170 kcal e 15 g de proteína, e aguenta muito mais do que a maçã sozinha. O meu snack de eleição junta três: 150 g de iogurte grego, uma dose de 30 g de whey misturada e um pêssego, o que dá cerca de 260 kcal e quase 40 g de proteína.

### Snacks "saudáveis" que custam mais do que parece

- **Frutos secos direto do saco.** Uma mão-cheia passa a três. Separa 15 a 20 g numa caixinha.
- **Cereais, granola e barras de cereais.** Uma taça ou uma barra chega facilmente às 180–250 kcal com pouca proteína. Eu evitava ambos.
- **Fruta desidratada.** O mesmo açúcar da fruta fresca numa porção muito mais pequena, por isso come-se muito sem notar.
- **Batidos de fruta.** Bebes a fruta em vez de a mastigar e sacia menos. Num [estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), comer uma maçã inteira antes do almoço reduziu as calorias da refeição em 15% e saciou mais do que puré de maçã ou sumo de maçã. Come a fruta inteira.

### Quando e onde comer o snack

Eu empurrava mais calorias para o fim do dia, para ir dormir de barriga cheia. Num [ensaio de 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), pessoas com as mesmas calorias perderam o mesmo peso quer a maior refeição fosse o pequeno-almoço quer o jantar, embora um pequeno-almoço grande as deixasse com menos fome. Por isso põe o snack na hora em que a fome aperta, seja às 16h ou às 21h.

Se trabalhas sentado, a maior armadilha é passar o dia na cadeira. Eu uso uma secretária de pé e faço questão de não estar sentado o dia todo. Um café costuma ajudar-me a passar a quebra da tarde (atenção ao leite e ao açúcar) e, quando preciso de comer alguma coisa, é fruta: pêssegos e nectarinas são os meus preferidos.

### Quantos snacks e de que tamanho?

A [British Nutrition Foundation](https://nutrition.org.uk/media/jjfb3ifj/healthy-snacking-for-adults.pdf) sugere que cerca de 80% das calorias venham das refeições e cerca de 20% dos snacks e bebidas. Para um adulto moderadamente ativo com dois snacks por dia, isso dá cerca de 200 kcal por snack para mulheres e 250 kcal para homens. Se estás em défice calórico, conta os snacks dentro das tuas calorias diárias, não por cima.

Há quem se dê melhor com um snack ou nenhum. Se não tens fome entre o almoço e o jantar, não precisas. [Calcula primeiro as tuas calorias diárias](/pt/) e depois decide onde entram os snacks.

### Perguntas frequentes

**Os snacks fazem mal para emagrecer?** Não. O que conta é o total do dia. Um snack planeado de 150 kcal que te impede de exagerar ao jantar ajuda.

**Qual é o melhor snack antes de dormir?** Algo com proteína e pouco açúcar: um iogurte grego ou queijo cottage. Eu guardava parte das calorias para a noite precisamente para isto.

**A fruta é um bom snack para emagrecer?** Sim, sacia bem para as calorias que tem. Junta uma fonte de proteína para durar mais.

**O que comer quando tenho fome à noite?** Começa por água ou chá, depois um snack proteico com menos de 150 kcal. Se acontece todas as noites, o teu jantar pode ser pequeno demais.

Para mais alimentos para montar snacks, vê a [lista de alimentos ricos em proteína](/pt/guias/alimentos-ricos-em-proteina/). Para ver os snacks numa semana completa, abre o [plano alimentar semanal para emagrecer](/pt/guias/plano-alimentar-para-emagrecer/).

[[cta:Quero um plano grátis com snacks à minha medida]]

*Este guia é informação geral e não substitui aconselhamento médico. Se tens alguma doença, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a alimentação.*`,
    },
    br: {
      slug: 'lanches-para-emagrecer', updated: '2026-12-20',
      title: 'Lanches para emagrecer e lanche da tarde fit: até 250 kcal | Fitmeplan',
      description: 'Lanches para emagrecer e ideias de lanche da tarde fit com calorias e proteína: receitas de 3 minutos, lanches fitness para levar e o que evitar.',
      h1: 'Lanches para emagrecer e lanche da tarde fit que matam a fome',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      sources: [
        ...SNACK_SOURCES.slice(0, 4),
        ['NEPA/Unicamp: Tabela Brasileira de Composição de Alimentos (TACO), 4ª edição', 'https://www.unicamp.br/nepa/taco'],
        SNACK_SOURCES[4],
      ],
      body: `Um bom lanche para emagrecer fica entre 150 e 250 kcal e tem proteína suficiente para segurar você até a próxima refeição. Neste guia você encontra os quatro lanches do cardápio Fitmeplan, oito opções prontas que dá para comprar em qualquer mercado e os lanches "fit" que somam 300 kcal sem você perceber.

Quando eu estava emagrecendo, o lanche da tarde era onde tudo desandava. Almoço e jantar eram fáceis de planejar; o meio da tarde, não. O que resolveu não foi força de vontade, foi mudar o que eu comia. Na fase mais focada, meu lanche coringa era iogurte grego com um scoop de whey e fruta, geralmente pêssego ou nectarina. E eu fugia de cereal e de castanhas, que concentram muita caloria numa porção pequena.

### O que faz um lanche segurar a fome

As calorias mostram quanto o lanche custa. A proteína e o volume mostram quanto tempo ele dura.

- **Proteína em primeiro lugar.** Num [estudo pequeno](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), mulheres que comeram à tarde um iogurte rico em proteína de 160 kcal sentiram menos fome e demoraram cerca de 30 minutos a mais para pedir o jantar do que quando comeram as mesmas calorias em chocolate.
- **Volume em segundo.** Fruta, pepino e tomate enchem o prato com pouquíssimas calorias. Por isso eu prefiro aumentar a fruta a colocar castanhas: uma porção maior vale mais que uma mais calórica.
- **Gordura com moderação.** Castanhas e pasta de amendoim são saudáveis, mas muito calóricas. Um punhado de 30 g de castanhas tem cerca de 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)).

### Os 4 lanches do cardápio Fitmeplan

Todos têm pelo menos 13 g de proteína e ficam prontos em até 10 minutos. Dá para levar na marmita ou deixar pronto na geladeira.

| Lanche | kcal | Proteína | Tempo |
| --- | --- | --- | --- |
| [Iogurte proteico de chocolate](/br/receitas/iogurte-proteico-de-chocolate/) | 140 | 16 g | 3 min |
| [Ovos cozidos com pepino](/br/receitas/ovos-cozidos-com-pepino/) | 160 | 13 g | 10 min |
| [Biscoito de arroz com cottage, homus e pepino](/br/receitas/biscoito-de-arroz-com-cottage-e-homus/) | 210 | 14 g | 3 min |
| [Maçã fatiada com pastinha de iogurte e amendoim](/br/receitas/maca-com-pastinha-de-iogurte-e-amendoim/) | 240 | 14 g | 3 min |

**Iogurte proteico de chocolate** é o que eu como quando bate a vontade de doce no meio da tarde: 150 g de iogurte grego desnatado, uma colher de cacau, um fio de mel e frutas vermelhas. Parece sobremesa e tem mais proteína que dois ovos.

**Ovos cozidos com pepino** é o lanche para deixar adiantado. Cozinhe seis ovos no domingo e você tem três lanches prontos na geladeira para a semana.

**Biscoito de arroz com cottage** traz a crocância que a gente sente falta quando corta o salgadinho.

**Maçã com pastinha de iogurte e amendoim** é o que mais sustenta dos quatro. Quer uma porção maior com as mesmas calorias? Troque a pasta de amendoim por mais fruta.

### 8 lanches prontos, sem preparo

Para os dias corridos. Os valores são arredondados a partir da [Tabela TACO](https://www.unicamp.br/nepa/taco) (queijo minas frescal) e da [USDA FoodData Central](https://fdc.nal.usda.gov/) (o whey, de rótulos típicos), então confira o rótulo.

| Lanche | Cerca de kcal | Cerca de proteína |
| --- | --- | --- |
| Meia lata de atum em água (55 g escorrido) com pepino | 60 | 14 g |
| 1 ovo cozido | 80 | 6 g |
| 30 g de queijo minas frescal | 80 | 5 g |
| 1 pote de iogurte grego desnatado (150 g) | 85 | 15 g |
| 1 maçã, pera ou laranja | 60–100 | menos de 1 g |
| 20 g de pipoca estourada sem óleo | 90 | 3 g |
| 100 g de queijo cottage com tomate-cereja | 100 | 11 g |
| 30 g de whey protein batido com água | 110–120 | 22–24 g |

Sempre que der, junte uma opção com pouca proteína a uma com bastante: uma maçã com um pote de iogurte grego dá cerca de 170 kcal e 15 g de proteína, e segura muito mais que a maçã sozinha. Meu lanche coringa junta três: um pote de 150 g de iogurte grego, um scoop de 30 g de whey misturado e um pêssego, dando cerca de 260 kcal e quase 40 g de proteína.

### Lanche da tarde fit: 5 combinações prontas

Juntando os itens da tabela acima, dá para montar um lanche da tarde fit em um minuto. Os números são aproximados:

| Combinação | Cerca de kcal | Cerca de proteína |
| --- | --- | --- |
| Iogurte grego desnatado (150 g) com 1 maçã | 170 | 15 g |
| Pipoca sem óleo (20 g) com iogurte grego desnatado (150 g) | 175 | 18 g |
| Meia lata de atum com pepino e 1 fruta | 140 | 14 g |
| 1 ovo cozido com 30 g de queijo minas frescal | 160 | 11 g |
| Whey (30 g) batido com água e 1 fruta | 180–220 | 22–24 g |

### Lanches fitness para levar

Para o trabalho, a faculdade ou a academia, escolha o que aguenta horas na bolsa:

- **Sem geladeira:** fruta, pipoca estourada sem óleo, biscoito de arroz e whey em pó na coqueteleira (é só pôr água na hora).
- **Com bolsa térmica:** ovos cozidos, iogurte grego e queijo cottage.

Se você treina à tarde, o lanche antes do treino pode ser o mesmo dos outros dias. O que conta continua sendo o total de calorias do dia.

### Lanches "fit" que pesam mais do que parece

- **Castanhas direto do pacote.** Um punhado vira três. Separe 15 a 20 g num potinho.
- **Cereal matinal, granola e barrinhas.** Uma tigela ou uma barrinha passa fácil de 180 a 250 kcal, com pouca proteína. Eu evitava os dois.
- **Frutas secas.** O mesmo açúcar da fruta fresca numa porção bem menor, então é fácil exagerar.
- **Suco e vitamina.** Você bebe a fruta em vez de mastigar e fica com fome mais rápido. Num [estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), comer uma maçã inteira antes do almoço reduziu as calorias da refeição em 15% e saciou mais que purê de maçã ou suco de maçã. Prefira a fruta inteira.

### Quando e onde fazer o lanche

Eu deixava mais calorias para o fim do dia, para dormir de barriga cheia. Num [estudo de 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), pessoas com as mesmas calorias perderam o mesmo peso fazendo a maior refeição no café da manhã ou no jantar, embora o café da manhã reforçado tenha deixado elas com menos fome. Então coloque o lanche na hora em que a fome aperta, seja às 16h ou às 21h.

Se você trabalha sentado, a maior armadilha é passar o dia inteiro na cadeira. Eu uso uma mesa de trabalho em pé e faço questão de não ficar sentado o dia todo. Um cafezinho costuma me ajudar a passar a moleza da tarde (cuidado com leite e açúcar) e, quando preciso comer alguma coisa, vou de fruta: pêssego e nectarina são minhas preferidas.

### Quantos lanches por dia, e de que tamanho?

A [British Nutrition Foundation](https://nutrition.org.uk/media/jjfb3ifj/healthy-snacking-for-adults.pdf) sugere que cerca de 80% das calorias venham das refeições e uns 20% dos lanches e bebidas. Para um adulto moderadamente ativo com dois lanches por dia, isso dá por volta de 200 kcal por lanche para mulheres e 250 kcal para homens. Se você está em déficit calórico, conte os lanches dentro das calorias do dia, não por fora.

Tem gente que se dá melhor com um lanche só, ou nenhum. Se você não sente fome entre o almoço e o jantar, não precisa. [Calcule suas calorias diárias](/br/) primeiro e depois veja onde os lanches entram.

### Perguntas frequentes

**O que comer no lanche da tarde para emagrecer?** Algo com proteína e volume: iogurte grego com fruta, ovos cozidos ou biscoito de arroz com cottage.

**Tapioca é um bom lanche para emagrecer?** Sozinha, a tapioca é quase só carboidrato e segura pouco. Se for comer, recheie com proteína, como ovo, frango desfiado ou cottage, e conte as calorias.

**Comer de 3 em 3 horas ajuda a emagrecer?** Não necessariamente. O que importa é o total do dia. Se fazer lanches evita que você exagere no jantar, eles ajudam; se não, pode pular.

**O que comer quando bate fome à noite?** Comece com água ou chá, depois um lanche proteico de até 150 kcal. Eu guardava parte das calorias para a noite justamente para isso. Se acontece toda noite, talvez seu jantar esteja pequeno demais.

Para mais alimentos para montar seus lanches, veja a [lista de alimentos ricos em proteína](/br/guias/alimentos-ricos-em-proteina/). Para ver os lanches dentro de uma semana completa, abra o [cardápio semanal para emagrecer](/br/guias/cardapio-para-emagrecer/).

[[cta:Quero receitas e lanches na minha medida]]

*Este guia é informação geral e não substitui orientação médica. Se você tem alguma doença, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a alimentação.*`,
    },
  },
  {
    key: 'meal-prep-for-weight-loss',
    published: '2026-12-12', updated: '2026-12-12',
    sources: MEAL_PREP_SOURCES,
    en: {
      slug: 'meal-prep-for-weight-loss', updated: '2026-12-22',
      title: 'High protein meal prep for weight loss: cook once, eat twice | Fitmeplan',
      description: 'Batch cook for 2–3 days without a Sunday marathon: how to scale recipes, portion into containers you know, and how long cooked food keeps.',
      h1: 'Meal prep for weight loss: cook once, eat for 2–3 days',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `You don't need a Sunday meal prep marathon to lose weight. Cook your usual dinner in a bigger batch, split it into containers you know the size of, and you've got lunch and dinner sorted for the next two or three days, with every portion already measured.

I never followed a prep routine. I work from home and I like to cook, so most days I just cooked. Towards the end of my calorie deficit, when I was getting close to my goal, I started making bigger batches that lasted two or three days. It didn't take longer than cooking normally. It was mostly the same recipe with bigger quantities, and it saved me a lot of time.

### Why batch cooking helps when you're losing weight

- **Fewer decisions.** When the next meal is already in the fridge, there's nothing to negotiate at 8pm.
- **Portions are set before you're hungry.** You decide how much to eat when you're calm, not when you're starving.
- **It goes with planning.** In a [study of over 40,000 French adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC5288891/), people who planned their meals a few days ahead had a healthier diet and were less likely to have obesity. It shows a link, not proof that planning causes it, but it matches what worked for me.

The Fitmeplan is built the same way: tonight's dinner is tomorrow's lunch, so you cook once and eat twice.

### Cook bigger, not longer

Batch cooking doesn't have to mean a new routine. Pick a dish you'd cook anyway and double or triple the ingredients. A chilli for one and a chilli for three take the same time on the hob; only the pan is bigger.

- **Scale everything evenly.** Double the chicken, double the chickpeas, double the spices.
- **Pick dishes that reheat well.** Curries, chillies, traybakes and pasta bakes hold up better than anything crispy.
- **Cook rice fresh, or keep it to the next day only.** More on that below.

### The mistake I made: not measuring the containers

My early mistake was filling containers by eye. Some days the portion was generous, some days small, and the calories drifted without me noticing.

The fix is simple: use the same containers every time, and know how much food each one holds. Weigh a full portion once, see how high it fills the box, and from then on the container does the measuring for you. It also makes the plan much easier to follow.

It matters more than it sounds. A [meta-analysis of portion size studies](https://researchers.mq.edu.au/en/publications/sizing-up-the-effect-of-portion-size-on-consumption-a-meta-analyt/) found that when the portion served doubles, people eat about 35% more on average. A container you trust stops that from happening.

### How long batch-cooked food keeps

Check each ingredient's use-by date and storage instructions first: your batch can't last longer than its shortest-lived ingredient. After that, guidance differs by country:

| Guidance | Cooked leftovers in the fridge |
| --- | --- |
| [Food Standards Agency (UK)](https://www.food.gov.uk/safety-hygiene/student-guide-to-food-safety-and-hygiene) | Eat within 48 hours |
| [USDA Food Safety and Inspection Service (US)](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety) | 3 to 4 days |
| [Food Standards Agency, rice dishes](https://www.food.gov.uk/print/pdf/node/3381) | Within 1 day, or freeze |

That's why two to three days works so well: the first portions stay well within the limits, and anything for day three can go in the freezer the day you cook it.

- **Cool it fast.** The FSA advises getting leftovers into the fridge within one to two hours. Splitting the batch into containers straight away helps it cool quicker.
- **Reheat until steaming hot** all the way through.
- **Freeze what you won't eat in time.** The USDA gives 3 to 4 months in the freezer for best quality.

### Fitmeplan recipes that batch well

| Recipe | kcal | Protein | Batch tip |
| --- | --- | --- | --- |
| [Chicken, chickpea and spinach curry](/recipes/high-protein-chicken-curry/) | 605 | 51 g | Tastes better on day two |
| [Lean beef and black bean chilli](/recipes/high-protein-beef-chilli/) | 595 | 44 g | Freezes well |
| [Lemon-garlic chicken with potatoes and broccoli](/recipes/lemon-garlic-chicken-traybake/) | 465 | 42 g | Use two trays, not one crowded one |
| [Turkey meatballs with wholewheat spaghetti](/recipes/turkey-meatballs-wholewheat-spaghetti/) | 545 | 45 g | Store sauce and pasta together |
| [Black bean and lentil chilli](/recipes/black-bean-lentil-chilli/) | 595 | 31 g | Vegetarian, freezes well |
| [Chicken and egg fried rice](/recipes/high-protein-chicken-fried-rice/) | 595 | 46 g | Rice dish: eat by the next day |

Numbers are per portion, from the recipe pages. In the Fitmeplan, each portion is sized to your calories.

### High protein meal prep: 5 meals to freeze

If you want a stock of high protein meals for busy weeks, these are the Fitmeplan recipes that take freezing best. Double or triple one, eat a portion today and freeze the rest the same day.

| Meal to freeze | kcal | Protein | How to freeze it |
| --- | --- | --- | --- |
| [Chicken, chickpea and spinach curry](/recipes/high-protein-chicken-curry/) | 605 | 51 g | In portions, with the yogurt already stirred in |
| [Turkey meatballs](/recipes/turkey-meatballs-wholewheat-spaghetti/) | 545 with spaghetti | 45 g | Meatballs and sauce only. Cook the spaghetti fresh |
| [Lean beef and black bean chilli](/recipes/high-protein-beef-chilli/) | 595 | 44 g | In portions. Add the yogurt when you eat |
| [Tofu, chickpea and spinach curry](/recipes/high-protein-tofu-curry/) | 665 | 44 g | In portions (vegetarian) |
| [Black bean and lentil chilli](/recipes/black-bean-lentil-chilli/) | 595 | 31 g | In portions. Loosen with a splash of water (vegetarian) |

Label each box with the date. For more dinners at 36 g of protein and up, see [15 low calorie, high protein meals](/guides/low-calorie-high-protein-meals/).

### A simple 2–3 day batch

- **Day 1, evening:** cook the curry for three. Eat one portion, put one in the fridge and one in the freezer.
- **Day 2:** curry for lunch. In the evening, cook the chilli for three the same way.
- **Day 3:** chilli for lunch, and take the frozen curry out for later in the week.

You've cooked twice and covered five meals, with every portion the same size.

### Questions people ask

**How long does meal prep last in the fridge?** The UK Food Standards Agency says to eat cooked leftovers within 48 hours, and the USDA gives 3 to 4 days. Rice dishes are best eaten by the next day. Freeze anything you won't get to in time.

**Do I need to meal prep to lose weight?** No. I never had a fixed routine. What helps is knowing your portions, and batch cooking for a couple of days is just an easy way to do that.

**What containers should I use?** The same ones every time, with lids that seal and a size you've measured once. Glass ones go from the fridge to the microwave.

**Can I freeze batch-cooked meals?** Yes. Curries, chillies and meatballs freeze well. Defrost in the fridge and reheat until steaming hot.

To see how the batches fit a full week, open the [7-day meal plan for weight loss](/guides/weight-loss-meal-plan/). For what to eat between meals, see the [low calorie snacks](/guides/low-calorie-snacks/).

[[cta:Get a free plan with portions sized to me]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'marmitas-para-emagrecer',
      title: 'Marmitas para emagrecer: cozinha uma vez, come 2 a 3 dias | Fitmeplan',
      description: 'Como fazer marmitas para 2 a 3 dias sem perder o domingo: multiplicar receitas, dividir em caixas que conheces e quanto tempo dura a comida cozinhada.',
      h1: 'Marmitas para emagrecer: cozinha uma vez, come 2 a 3 dias',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      sources: [
        ...MEAL_PREP_SOURCES.slice(0, 3),
        ['Food Standards Agency, Christmas food safety tips (pratos de arroz)', 'https://www.food.gov.uk/print/pdf/node/3381'],
        MEAL_PREP_SOURCES[4],
      ],
      body: `Não precisas de passar o domingo na cozinha para emagrecer. Faz o jantar de sempre em maior quantidade, divide-o por caixas que já sabes quanto levam e tens almoço e jantar resolvidos para os próximos dois ou três dias, com cada dose já medida.

Nunca segui uma rotina de marmitas. Trabalho a partir de casa e gosto de cozinhar, por isso na maioria dos dias cozinhava e pronto. Já perto do fim do meu défice calórico, quando estava quase no objetivo, comecei a fazer quantidades maiores que davam para dois ou três dias. Não demorava mais do que cozinhar normalmente. Era sobretudo a mesma receita com mais quantidade, e poupava-me imenso tempo.

### Porque é que cozinhar em quantidade ajuda a emagrecer

- **Menos decisões.** Quando a próxima refeição já está no frigorífico, não há nada para negociar às 20h.
- **A dose fica decidida antes da fome.** Decides quanto comer com calma, não quando estás esfomeado.
- **Anda de mãos dadas com o planeamento.** Num [estudo com mais de 40 000 adultos franceses](https://pmc.ncbi.nlm.nih.gov/articles/PMC5288891/), quem planeava as refeições com alguns dias de antecedência tinha uma alimentação mais saudável e menos obesidade. Mostra uma associação, não prova que seja o planeamento a causar isso, mas bate certo com o que resultou comigo.

O Fitmeplan funciona da mesma forma: o jantar de hoje é o almoço de amanhã, por isso cozinhas uma vez e comes duas.

### Cozinha mais quantidade, não mais tempo

Fazer marmitas não tem de ser uma rotina nova. Escolhe um prato que farias de qualquer forma e duplica ou triplica os ingredientes. Um chili para um e um chili para três demoram o mesmo no fogão; só a panela é maior.

- **Multiplica tudo por igual.** O dobro do frango, o dobro do grão, o dobro das especiarias.
- **Escolhe pratos que aquecem bem.** Caris, chilis, assados no forno e massas aguentam melhor do que qualquer coisa estaladiça.
- **Arroz, faz na hora ou guarda só para o dia seguinte.** Explico mais abaixo.

### O erro que cometi: não medir as caixas

No início enchia as caixas a olho. Nuns dias a dose era generosa, noutros pequena, e as calorias iam variando sem eu dar por isso.

A solução é simples: usa sempre as mesmas caixas e sabe quanta comida leva cada uma. Pesa uma dose completa uma vez, vê até onde enche a caixa e, a partir daí, é a caixa que mede por ti. Também torna o plano muito mais fácil de seguir.

Isto pesa mais do que parece. Uma [meta-análise de estudos sobre o tamanho das doses](https://researchers.mq.edu.au/en/publications/sizing-up-the-effect-of-portion-size-on-consumption-a-meta-analyt/) concluiu que, quando a dose servida duplica, as pessoas comem em média cerca de 35% mais. Uma caixa em que confias evita isso.

### Quanto tempo duram as marmitas

Primeiro, vê a data limite e as instruções de conservação de cada ingrediente: a marmita não dura mais do que o ingrediente que dura menos. Depois disso, as recomendações variam de país para país:

| Recomendação | Sobras cozinhadas no frigorífico |
| --- | --- |
| [Food Standards Agency (Reino Unido)](https://www.food.gov.uk/safety-hygiene/student-guide-to-food-safety-and-hygiene) | Comer em 48 horas |
| [USDA Food Safety and Inspection Service (EUA)](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety) | 3 a 4 dias |
| [Food Standards Agency, pratos de arroz](https://www.food.gov.uk/print/pdf/node/3381) | Até 1 dia, ou congelar |

É por isso que dois a três dias resulta tão bem: as primeiras doses ficam bem dentro dos limites e o que for para o terceiro dia pode ir para o congelador no próprio dia em que cozinhas.

- **Arrefece depressa.** A FSA recomenda pôr as sobras no frigorífico no prazo de uma a duas horas. Dividir logo pelas caixas ajuda a arrefecer mais rápido.
- **Aquece até estar bem quente** por dentro e por fora.
- **Congela o que não vais comer a tempo.** O USDA indica 3 a 4 meses no congelador para manter a qualidade.

### Receitas Fitmeplan que aguentam bem

| Receita | kcal | Proteína | Dica |
| --- | --- | --- | --- |
| [Caril de frango proteico com grão e espinafres](/pt/receitas/caril-de-frango-proteico/) | 605 | 51 g | Fica melhor no segundo dia |
| [Chili de carne de vaca magra com feijão preto](/pt/receitas/chili-de-carne-com-feijao-preto/) | 595 | 44 g | Congela muito bem |
| [Frango com limão e alho no forno, com batatas e brócolos](/pt/receitas/frango-com-limao-e-alho-no-forno/) | 465 | 42 g | Usa dois tabuleiros, não um a abarrotar |
| [Almôndegas de peru com esparguete integral](/pt/receitas/almondegas-de-peru-com-esparguete/) | 545 | 45 g | Guarda o molho junto com a massa |
| [Chili vegetariano de feijão preto e lentilhas](/pt/receitas/chili-de-feijao-preto-e-lentilhas/) | 595 | 31 g | Vegetariano, congela bem |
| [Arroz chau-chau com frango e ovo](/pt/receitas/arroz-chau-chau-com-frango/) | 595 | 46 g | Prato de arroz: comer até ao dia seguinte |

Valores por dose, das páginas das receitas. No Fitmeplan, cada dose é ajustada às tuas calorias.

### Um exemplo simples para 2 a 3 dias

- **Dia 1, ao jantar:** faz o caril para três. Comes uma dose, uma vai para o frigorífico e outra para o congelador.
- **Dia 2:** caril ao almoço. Ao jantar, faz o chili para três da mesma forma.
- **Dia 3:** chili ao almoço e tira o caril do congelador para mais tarde na semana.

Cozinhaste duas vezes e resolveste cinco refeições, todas com a mesma dose.

### Perguntas frequentes

**Quanto tempo duram as marmitas no frigorífico?** A Food Standards Agency do Reino Unido diz para comer as sobras cozinhadas em 48 horas e o USDA indica 3 a 4 dias. Os pratos de arroz são para comer até ao dia seguinte. Congela o que não conseguires comer a tempo.

**Preciso de fazer marmitas para emagrecer?** Não. Eu nunca tive uma rotina fixa. O que ajuda é conhecer as tuas doses, e cozinhar para dois ou três dias é só uma forma fácil de o fazer.

**Que caixas devo usar?** Sempre as mesmas, com tampas que vedam bem e um tamanho que mediste uma vez. As de vidro passam do frigorífico para o micro-ondas.

**Posso congelar as marmitas?** Podes. Caris, chilis e almôndegas congelam bem. Descongela no frigorífico e aquece até estar bem quente.

Para ver como as marmitas encaixam numa semana completa, abre o [plano alimentar semanal para emagrecer](/pt/guias/plano-alimentar-para-emagrecer/). Para o que comer entre refeições, vê os [snacks saudáveis para emagrecer](/pt/guias/snacks-saudaveis-para-emagrecer/).

[[cta:Quero um plano grátis com doses à minha medida]]

*Este guia é informação geral e não substitui aconselhamento médico. Se tens alguma doença, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a alimentação.*`,
    },
    br: {
      slug: 'marmita-fit-para-emagrecer',
      title: 'Marmita fit para emagrecer: cozinhe uma vez, coma por 2 a 3 dias | Fitmeplan',
      description: 'Como fazer marmita fit para 2 ou 3 dias sem perder o domingo: dobrar a receita, porcionar em potes que você conhece e quanto tempo a comida dura.',
      h1: 'Marmita fit para emagrecer: cozinhe uma vez e coma por 2 a 3 dias',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      sources: [
        ...MEAL_PREP_SOURCES.slice(0, 3),
        ['Food Standards Agency, Christmas food safety tips (pratos com arroz)', 'https://www.food.gov.uk/print/pdf/node/3381'],
        MEAL_PREP_SOURCES[4],
      ],
      body: `Para emagrecer, você não precisa passar o domingo inteiro montando marmita. Faça a comida de sempre em quantidade maior, divida em potes que você já sabe quanto cabem e pronto: almoço e jantar dos próximos dois ou três dias resolvidos, com cada porção já medida.

Eu nunca segui uma rotina de marmita. Trabalho de casa e gosto de cozinhar, então na maior parte dos dias eu simplesmente cozinhava. Lá pelo fim do meu déficit calórico, quando já estava perto da meta, comecei a fazer panelas maiores que rendiam dois ou três dias. Não levava mais tempo do que cozinhar normalmente: era a mesma receita, só que com mais quantidade, e isso me economizava muito tempo.

### Por que cozinhar em quantidade ajuda a emagrecer

- **Menos decisões.** Se a próxima refeição já está na geladeira, não tem o que negociar às oito da noite.
- **A porção é decidida antes da fome.** Você define quanto vai comer com calma, e não morrendo de fome.
- **Combina com planejamento.** Num [estudo com mais de 40 mil adultos franceses](https://pmc.ncbi.nlm.nih.gov/articles/PMC5288891/), quem planejava as refeições com alguns dias de antecedência tinha uma alimentação mais saudável e menos obesidade. O estudo mostra uma associação, não prova que o planejamento cause isso, mas bate com o que funcionou para mim.

O cardápio Fitmeplan segue a mesma lógica: o jantar de hoje é o almoço de amanhã. Você cozinha uma vez e come duas.

### Cozinhe mais quantidade, não mais tempo

Marmita não precisa virar uma rotina nova. Escolha um prato que você faria de qualquer jeito e dobre ou triplique os ingredientes. Um chili para uma pessoa e um chili para três levam o mesmo tempo no fogão; só muda o tamanho da panela.

- **Aumente tudo na mesma proporção.** O dobro do frango, o dobro do grão-de-bico, o dobro dos temperos.
- **Prefira pratos que esquentam bem.** Curry, chili, assados no forno e macarrão com molho aguentam melhor que qualquer coisa crocante.
- **Arroz: faça na hora ou deixe só para o dia seguinte.** Explico abaixo.

### O erro que eu cometi: não medir os potes

No começo eu enchia os potes no olho. Tinha dia que a porção vinha generosa, tinha dia que vinha pequena, e as calorias iam mudando sem eu perceber.

A solução é simples: use sempre os mesmos potes e saiba quanta comida cabe em cada um. Pese uma porção completa uma vez, veja até onde ela enche o pote e, dali em diante, o próprio pote faz a medição por você. Isso também deixa o cardápio muito mais fácil de seguir.

Parece detalhe, mas faz diferença. Uma [meta-análise de estudos sobre tamanho de porção](https://researchers.mq.edu.au/en/publications/sizing-up-the-effect-of-portion-size-on-consumption-a-meta-analyt/) mostrou que, quando a porção servida dobra, as pessoas comem em média cerca de 35% a mais. Um pote em que você confia evita isso.

### Quanto tempo dura a marmita na geladeira

Antes de tudo, confira a validade e as instruções de conservação de cada ingrediente: a marmita não dura mais que o ingrediente que vence primeiro. Fora isso, as recomendações mudam de país para país:

| Recomendação | Sobras cozidas na geladeira |
| --- | --- |
| [Food Standards Agency (Reino Unido)](https://www.food.gov.uk/safety-hygiene/student-guide-to-food-safety-and-hygiene) | Consumir em até 48 horas |
| [USDA Food Safety and Inspection Service (EUA)](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety) | 3 a 4 dias |
| [Food Standards Agency, pratos com arroz](https://www.food.gov.uk/print/pdf/node/3381) | Até 1 dia, ou congelar |

Por isso dois a três dias funciona tão bem: as primeiras porções ficam folgadas dentro do prazo, e a do terceiro dia pode ir para o freezer no mesmo dia em que você cozinha.

- **Esfrie rápido.** A FSA recomenda levar as sobras à geladeira em até uma ou duas horas. Porcionar logo nos potes ajuda a esfriar mais depressa.
- **Esquente até ficar bem quente** por inteiro.
- **Congele o que não vai dar tempo de comer.** O USDA indica 3 a 4 meses no freezer para manter a qualidade.

### Receitas Fitmeplan que rendem boas marmitas

| Receita | kcal | Proteína | Dica |
| --- | --- | --- | --- |
| [Curry de frango fit com grão-de-bico e espinafre](/br/receitas/curry-de-frango-fit/) | 605 | 51 g | Fica ainda melhor no segundo dia |
| [Chili de carne magra com feijão preto](/br/receitas/chili-de-carne-com-feijao-preto/) | 595 | 44 g | Congela muito bem |
| [Frango com limão e alho, batata e brócolis](/br/receitas/frango-com-limao-e-alho-fit/) | 465 | 42 g | Use duas assadeiras, não uma lotada |
| [Almôndegas de peru com espaguete integral](/br/receitas/almondegas-de-peru-com-espaguete-integral/) | 545 | 45 g | Guarde o molho junto com o macarrão |
| [Chili vegetariano de feijão preto e lentilha](/br/receitas/chili-de-feijao-preto-e-lentilha/) | 595 | 31 g | Vegetariano, congela bem |
| [Arroz frito com frango e ovo](/br/receitas/arroz-frito-com-frango-fit/) | 595 | 46 g | Prato com arroz: coma até o dia seguinte |

Valores por porção, tirados das páginas das receitas. No cardápio Fitmeplan, cada porção é ajustada às suas calorias.

### Um exemplo simples para 2 a 3 dias

- **Dia 1, no jantar:** faça o curry para três. Coma uma porção, guarde uma na geladeira e uma no freezer.
- **Dia 2:** curry no almoço. À noite, faça o chili para três do mesmo jeito.
- **Dia 3:** chili no almoço, e tire o curry do freezer para mais para o fim da semana.

Você cozinhou duas vezes e garantiu cinco refeições, todas com a mesma porção.

### Perguntas frequentes

**Quanto tempo dura a marmita na geladeira?** A Food Standards Agency do Reino Unido orienta consumir sobras cozidas em até 48 horas, e o USDA fala em 3 a 4 dias. Pratos com arroz são para comer até o dia seguinte. Congele o que não der tempo.

**Preciso fazer marmita para emagrecer?** Não. Eu nunca tive uma rotina fixa. O que ajuda é conhecer suas porções, e cozinhar para dois ou três dias é só um jeito fácil de fazer isso.

**Qual pote usar para marmita fit?** Sempre os mesmos, com tampa que veda bem e um tamanho que você mediu uma vez. Os de vidro vão da geladeira direto para o micro-ondas.

**Dá para congelar marmita?** Dá. Curry, chili e almôndegas congelam bem. Descongele na geladeira e esquente até ficar bem quente.

Para ver como as marmitas entram numa semana inteira, abra o [cardápio semanal para emagrecer](/br/guias/cardapio-para-emagrecer/). Para o que comer entre as refeições, veja os [lanches para emagrecer](/br/guias/lanches-para-emagrecer/).

[[cta:Quero receitas grátis na minha medida]]

*Este guia é informação geral e não substitui orientação médica. Se você tem alguma doença, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a alimentação.*`,
    },
  },
];
MORE_GUIDES.push(...SPRINT_GUIDES, ...SPRINT_GUIDES_2, ...SPRINT_GUIDES_3);
