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
      body: `The best low calorie snacks for weight loss have two things in common: they sit around 150 to 250 kcal, and they carry real protein. Below are the four snacks from the FitMe plan, eight no-prep options you can grab in any supermarket, and the "healthy" snacks that quietly cost you 300 kcal.

Snacks were my weak spot when I was losing weight. Meals were easy to plan. The afternoon wasn't. What fixed it was not willpower, it was what I picked. When I was most focused, my go-to was Greek yogurt with a scoop of whey and some fruit, usually a peach or a nectarine. And I stayed away from cereal and nuts, which pack a lot of calories into a small portion.

### What makes a snack keep you full

Calories tell you what a snack costs. Protein and volume tell you how long it lasts.

- **Protein first.** In a [small study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), women who had a 160 kcal high-protein yogurt in the afternoon felt less hungry and waited about 30 minutes longer before asking for dinner than when they had the same calories as chocolate.
- **Volume second.** Fruit, cucumber and tomatoes add bulk for very few calories. That's why I'd rather add more fruit than add nuts: a bigger portion beats a denser one.
- **Fat in small doses.** Nuts and peanut butter are healthy, but calorie-dense. A 30 g handful of mixed nuts is about 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)) before you've noticed.

### The 4 snacks in the FitMe plan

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
      title: 'Snacks saudáveis para emagrecer (até 250 kcal) | FitMe',
      description: '12 snacks saudáveis e ricos em proteína, com calorias e proteína de cada um, de iogurtes em 3 minutos a opções sem preparação no supermercado.',
      h1: 'Snacks saudáveis para emagrecer que te deixam saciado',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Os melhores snacks para emagrecer têm duas coisas em comum: ficam entre 150 e 250 kcal e têm proteína a sério. Aqui tens os quatro snacks do plano FitMe, oito opções sem preparação que encontras em qualquer supermercado e os snacks "saudáveis" que te custam 300 kcal sem dares por isso.

Os snacks eram o meu ponto fraco quando estava a perder peso. As refeições eram fáceis de planear. O lanche da tarde não. O que mudou não foi a força de vontade, foi o que eu escolhia. Nas fases mais focadas, o meu snack de eleição era iogurte grego com uma dose de whey e fruta, normalmente um pêssego ou uma nectarina. E fugia dos cereais e dos frutos secos, que concentram muitas calorias numa porção pequena.

### O que faz um snack saciar

As calorias dizem quanto custa um snack. A proteína e o volume dizem quanto tempo dura.

- **Primeiro a proteína.** Num [pequeno estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), mulheres que comeram um iogurte rico em proteína de 160 kcal à tarde tiveram menos fome e esperaram cerca de 30 minutos mais para pedir o jantar do que quando comeram as mesmas calorias em chocolate.
- **Depois o volume.** Fruta, pepino e tomate dão volume com muito poucas calorias. Por isso prefiro aumentar a fruta do que juntar frutos secos: uma porção maior ganha a uma mais densa.
- **Gordura em doses pequenas.** Frutos secos e manteiga de amendoim são saudáveis, mas muito calóricos. Uma mão-cheia de 30 g de frutos secos tem cerca de 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)).

### Os 4 snacks do plano FitMe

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
      slug: 'lanches-para-emagrecer',
      title: 'Lanches para emagrecer: 12 opções até 250 kcal | FitMe',
      description: '12 lanches para emagrecer com calorias e proteína de cada um: receitas de 3 minutos, opções prontas do mercado e o que evitar no lanche da tarde.',
      h1: 'Lanches para emagrecer que matam a fome de verdade',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      sources: [
        ...SNACK_SOURCES.slice(0, 4),
        ['NEPA/Unicamp: Tabela Brasileira de Composição de Alimentos (TACO), 4ª edição', 'https://www.unicamp.br/nepa/taco'],
        SNACK_SOURCES[4],
      ],
      body: `Um bom lanche para emagrecer fica entre 150 e 250 kcal e tem proteína suficiente para segurar você até a próxima refeição. Neste guia você encontra os quatro lanches do cardápio FitMe, oito opções prontas que dá para comprar em qualquer mercado e os lanches "fit" que somam 300 kcal sem você perceber.

Quando eu estava emagrecendo, o lanche da tarde era onde tudo desandava. Almoço e jantar eram fáceis de planejar; o meio da tarde, não. O que resolveu não foi força de vontade, foi mudar o que eu comia. Na fase mais focada, meu lanche coringa era iogurte grego com um scoop de whey e fruta, geralmente pêssego ou nectarina. E eu fugia de cereal e de castanhas, que concentram muita caloria numa porção pequena.

### O que faz um lanche segurar a fome

As calorias mostram quanto o lanche custa. A proteína e o volume mostram quanto tempo ele dura.

- **Proteína em primeiro lugar.** Num [estudo pequeno](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190484/), mulheres que comeram à tarde um iogurte rico em proteína de 160 kcal sentiram menos fome e demoraram cerca de 30 minutos a mais para pedir o jantar do que quando comeram as mesmas calorias em chocolate.
- **Volume em segundo.** Fruta, pepino e tomate enchem o prato com pouquíssimas calorias. Por isso eu prefiro aumentar a fruta a colocar castanhas: uma porção maior vale mais que uma mais calórica.
- **Gordura com moderação.** Castanhas e pasta de amendoim são saudáveis, mas muito calóricas. Um punhado de 30 g de castanhas tem cerca de 180 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)).

### Os 4 lanches do cardápio FitMe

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

[[cta:Quero um cardápio grátis com lanches na medida]]

*Este guia é informação geral e não substitui orientação médica. Se você tem alguma doença, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a alimentação.*`,
    },
  },
];
