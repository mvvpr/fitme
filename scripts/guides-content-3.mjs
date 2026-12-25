// 30-day sprint articles (Dec 2026 – Jan 2027), tab "30-day sprint" of https://claude.ai/artifact/59Q9eCP4yXgvp7ADqvRKSH.
// Same format as guides-content.mjs; appended to MORE_GUIDES in guides-content-2.mjs. Slugs are permanent once live.
// Drafts approved 13 Dec 2026: breakfast https://claude.ai/artifact/JgDKb77W3q4UPCLNJp5EW4,
// 10 kg https://claude.ai/artifact/GjEc1DxRPpxSkcesVDe4RX.

const BREAKFAST_SOURCES = [
  ['Leidy et al. (2013), Beneficial effects of a higher-protein breakfast on the appetitive, hormonal, and neural signals controlling energy intake regulation in overweight/obese, "breakfast-skipping," late-adolescent girls, American Journal of Clinical Nutrition', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3718776/'],
  ['Ruddick-Collins et al. (2022), Timing of daily calorie loading affects appetite and hunger responses without changes in energy metabolism, Cell Metabolism', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/'],
  ['Flood-Obbagy & Rolls (2009), The effect of fruit in different forms on energy intake and satiety at a meal, Appetite', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/'],
  ['USDA FoodData Central', 'https://fdc.nal.usda.gov/'],
];

const TEN_KG_SOURCES = [
  ['NHS: obesity treatment', 'https://www.nhs.uk/conditions/obesity/treatment/'],
  ['NICE: how much weight should you lose?', 'https://www.nice.org.uk/guidance/cg189/ifp/chapter/How-much-weight-should-you-lose'],
  ['Heymsfield et al. (2012), Energy content of weight loss: kinetic features during voluntary caloric restriction, Metabolism', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/'],
];

const NLW_SOURCES = [
  ['Lichtman et al. (1992), Discrepancy between self-reported and actual caloric intake and exercise in obese subjects, New England Journal of Medicine', 'https://pubmed.ncbi.nlm.nih.gov/1454084/'],
  ['Racette et al. (2008), Influence of weekend lifestyle patterns on body weight, Obesity', 'https://pubmed.ncbi.nlm.nih.gov/18551108/'],
  ['Orsama et al. (2014), Weight rhythms: weight increases during weekends and decreases during weekdays, Obesity Facts', 'https://pubmed.ncbi.nlm.nih.gov/24504358/'],
  ['NHS: Lose weight', 'https://www.nhs.uk/better-health/lose-weight/'],
  ['NHS: Tips to help you lose weight', 'https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/tips-to-help-you-lose-weight/'],
  ['NHS: Obesity', 'https://www.nhs.uk/conditions/overweight-and-obesity/'],
  ['USDA FoodData Central (rice and olive oil values)', 'https://fdc.nal.usda.gov/'],
];

const XMAS_SOURCES = [
  ['Yanovski et al. (2000), A prospective study of holiday weight gain, New England Journal of Medicine', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4336296/'],
  ['Díaz-Zavala et al. (2017), Effect of the holiday season on weight gain: a narrative review, Journal of Obesity', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5514330/'],
  ['Heymsfield et al. (2012), Energy content of weight loss: kinetic features during voluntary caloric restriction, Metabolism', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/'],
];

export const SPRINT_GUIDES = [
  {
    key: 'high-protein-breakfast',
    published: '2026-12-13', updated: '2026-12-13',
    sources: BREAKFAST_SOURCES,
    en: {
      slug: 'high-protein-breakfast',
      title: 'High protein breakfast ideas for weight loss (24 g+ protein) | Fitmeplan',
      description: '6 high protein breakfasts with 24 g of protein or more, the calories in each, and the simple breakfast I ate every day while losing 12 kg.',
      h1: 'High protein breakfast: 6 ideas with 24 g of protein or more',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `A high protein breakfast that helps you lose weight does two things: it gives you real protein, and it fits inside your calories for the day. Below is the breakfast I ate almost every day while losing 12 kg, the 6 breakfasts in the Fitmeplan, and the morning habits that quietly cost you calories.

### My everyday breakfast

I ate the same thing at about 9am: a big glass of water, a coffee and a bowl of oats with whey and fruit. It kept me going all morning, with no hunger before lunch. Having the same breakfast every day made it simpler: one less decision.

| Ingredient | Amount | Why |
| --- | --- | --- |
| Oats | 30 to 50 g | Changes with your deficit: this is where I adjusted the calories |
| Whey protein | 20 to 30 g | Morning protein with no cooking |
| Apple or blueberries | 1 apple or about 100 g | Volume and sweetness for few calories |

That comes to about 250 to 400 kcal and 20 to 30 g of protein, with the oats made with water (values from [USDA FoodData Central](https://fdc.nal.usda.gov/); whey varies by brand, so check your label). The oats are the dial: on fewer calories, use fewer oats and keep the whey and fruit the same.

[[cta:Work out my calories]]

### Why protein at breakfast

In a [2013 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3718776/), overweight young women who usually skipped breakfast started eating one with 35 g of protein. Compared with carrying on skipping it, they snacked less in the evening. A normal-protein breakfast didn't have that effect. The study was small (20 people) and their daily calories didn't change, so treat it as a pointer, not a rule.

What matters most is your total for the day. In a [2022 trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), people on the same calories lost the same weight whether their biggest meal was breakfast or dinner, but a big breakfast left them less hungry. If mornings are when you're hungriest, put the protein there.

### 6 high protein breakfasts from the Fitmeplan

Each has 24 g of protein or more and uses supermarket ingredients.

| Breakfast | kcal | Protein | Time |
| --- | --- | --- | --- |
| [Spinach and parmesan omelette with toast](/recipes/spinach-parmesan-omelette/) | 410 | 30 g | 12 min |
| [Berry overnight oats](/recipes/high-protein-overnight-oats/) | 410 | 27 g | 5 min (+ overnight) |
| [Greek yogurt bowl with banana and oats](/recipes/greek-yogurt-bowl-banana-oats/) | 425 | 29 g | 5 min |
| [Apple and cinnamon protein porridge](/recipes/high-protein-porridge/) | 435 | 24 g | 8 min |
| [Scrambled egg and spinach breakfast wrap](/recipes/high-protein-breakfast-wrap/) | 440 | 26 g | 10 min |
| [Banana protein pancakes](/recipes/banana-protein-pancakes/) | 570 | 31 g | 15 min |

The **protein porridge** is closest to mine: oats, protein and apple. **Overnight oats** suit early starts, because they're ready in the fridge. In the **yogurt bowl**, swap the peanut butter for more fruit if you want a bigger portion for the same calories.

### How to build your own

One simple formula: a protein, a carb with fibre and a piece of fruit.

- **Protein:** whey (about 22 to 24 g of protein per 30 g), 0% Greek yogurt (about 15 g in a 150 g pot) or eggs (about 6 g each), per [USDA FoodData Central](https://fdc.nal.usda.gov/) and typical whey labels.
- **Carb with fibre:** oats or wholegrain bread, as much as fits your calories.
- **Whole fruit:** apple, banana, blueberries or a peach.

Pick one combination and repeat it all week. That's what helped me most: breakfast went on autopilot.

### Morning habits that cost you

- **Cereal and granola.** Lots of calories in a small bowl, with little protein. I avoided both.
- **Juice instead of fruit.** In [one study](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), eating a whole apple before lunch cut calories at the meal by 15% and filled people up more than apple juice. Eat the fruit.
- **Coffee loaded with sugar and milk.** Coffee helps me, but the sugar and milk count. If you take them, include them in your day.

### Questions people ask

**Does skipping breakfast make you gain weight?** Not necessarily. Your total for the day is what counts. If skipping it makes you overeat later, a protein breakfast helps.

**What is the best breakfast for weight loss?** One with protein, that fits your calories, and that you can repeat. Mine was oats, whey and fruit.

**Can I have whey protein for breakfast?** Yes. It isn't required and doesn't speed up weight loss: it's just an easy way to get protein in. The trick is finding a flavour you like.

**How many calories should breakfast be?** It depends on your total. Mine was 250 to 400 kcal; the Fitmeplan breakfasts are 410 to 570 kcal and get scaled to your calories in the plan.

For more foods to build meals from, see the [high protein low calorie foods list](/guides/high-protein-foods/). For the afternoon, see [low calorie snacks that keep you full](/guides/low-calorie-snacks/).

[[cta:Get my free meal plan]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'pequeno-almoco-saudavel',
      title: 'Pequeno-almoço saudável para emagrecer: 6 ideias com muita proteína | Fitmeplan',
      description: 'Pequeno-almoço saudável para perder peso: 6 receitas com 24 g de proteína ou mais, calorias por dose e o pequeno-almoço simples que eu comia todos os dias.',
      h1: 'Pequeno-almoço saudável: 6 ideias com muita proteína',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Um pequeno-almoço saudável que ajuda a perder peso tem duas coisas: proteína a sério e calorias que cabem no teu dia. Em baixo está o pequeno-almoço que comi quase todos os dias enquanto perdia 12 kg, as 6 opções do Fitmeplan e os erros que mais pesam de manhã.

### O meu pequeno-almoço de todos os dias

Comia sempre o mesmo, por volta das 9h: um copo grande de água, um café e uma taça de aveia com whey e fruta. Aguentava a manhã toda, sem fome até ao almoço. Repetir todos os dias tornava tudo mais simples: menos uma decisão.

| Ingrediente | Quantidade | Porquê |
| --- | --- | --- |
| Aveia | 30 a 50 g | Muda conforme o défice: é aqui que eu ajustava as calorias |
| Whey | 20 a 30 g | A proteína da manhã sem cozinhar nada |
| Maçã ou mirtilos | 1 maçã ou cerca de 100 g | Volume e doçura com poucas calorias |

Isto dá cerca de 250 a 400 kcal e 20 a 30 g de proteína, com a aveia feita em água (valores da [USDA FoodData Central](https://fdc.nal.usda.gov/); o whey varia de marca para marca, por isso confirma o rótulo). A aveia é o botão de volume: com menos calorias no dia, menos aveia; o whey e a fruta ficam iguais.

[[cta:Calcular as minhas calorias]]

### Porquê proteína logo de manhã

Num [estudo de 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3718776/), jovens com excesso de peso que costumavam saltar o pequeno-almoço passaram a comer um com 35 g de proteína. Comparado com continuar sem pequeno-almoço, petiscaram menos à noite. O pequeno-almoço com proteína normal não teve esse efeito. O estudo foi pequeno (20 pessoas) e as calorias do dia não mudaram, por isso vale como pista, não como regra.

O que conta é o total do dia. Num [ensaio de 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), quem comeu as mesmas calorias perdeu o mesmo peso com um pequeno-almoço grande ou com um jantar grande, mas o pequeno-almoço grande deixou as pessoas com menos fome. Se a manhã é a tua hora de fome, põe a proteína aí.

### 6 pequenos-almoços do Fitmeplan

Todos têm 24 g de proteína ou mais e usam ingredientes de supermercado.

| Pequeno-almoço | kcal | Proteína | Tempo |
| --- | --- | --- | --- |
| [Omelete de espinafres e parmesão com torrada](/pt/receitas/omelete-de-espinafres-e-parmesao/) | 410 | 30 g | 12 min |
| [Aveia de véspera com frutos vermelhos](/pt/receitas/aveia-de-vespera-com-frutos-vermelhos/) | 410 | 27 g | 5 min (+ noite no frigorífico) |
| [Taça de iogurte grego com banana e aveia](/pt/receitas/taca-de-iogurte-grego-com-banana-e-aveia/) | 425 | 29 g | 5 min |
| [Papas de aveia proteicas com maçã e canela](/pt/receitas/papas-de-aveia-proteicas/) | 435 | 24 g | 8 min |
| [Wrap de ovos mexidos com espinafres](/pt/receitas/wrap-de-ovos-mexidos-com-espinafres/) | 440 | 26 g | 10 min |
| [Panquecas proteicas de banana](/pt/receitas/panquecas-proteicas-de-banana/) | 570 | 31 g | 15 min |

As **papas de aveia proteicas** são as mais parecidas com as minhas: aveia, proteína e maçã. A **aveia de véspera** é a melhor para quem sai cedo, porque fica pronta no frigorífico. Na **taça de iogurte**, troca a manteiga de amendoim por mais fruta se quiseres uma dose maior com as mesmas calorias.

### Como montar o teu pequeno-almoço

Uma fórmula simples: uma proteína, um hidrato com fibra e uma fruta.

- **Proteína:** whey (cerca de 22 a 24 g de proteína em 30 g), iogurte grego 0% (cerca de 15 g num iogurte de 150 g) ou ovos (cerca de 6 g cada), segundo a [USDA FoodData Central](https://fdc.nal.usda.gov/) e rótulos típicos de whey.
- **Hidrato com fibra:** aveia ou pão integral, na quantidade que cabe nas tuas calorias.
- **Fruta inteira:** maçã, banana, mirtilos ou pêssego.

Escolhe uma combinação e repete durante a semana. Foi o que mais me ajudou: o pequeno-almoço passou a ser automático.

### Erros que pesam de manhã

- **Cereais e granola.** Muitas calorias numa taça pequena e pouca proteína. Eu evitava os dois.
- **Sumo em vez de fruta.** Num [estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), comer uma maçã inteira antes do almoço reduziu as calorias da refeição em 15% e saciou mais do que sumo de maçã. Come a fruta.
- **Café com muito açúcar e leite.** O café ajuda-me, mas o açúcar e o leite contam. Se usares, põe-nos nas calorias do dia.

### Perguntas frequentes

**Saltar o pequeno-almoço engorda?** Não necessariamente. O que conta é o total do dia. Se saltá-lo te faz exagerar à tarde ou à noite, um pequeno-almoço com proteína ajuda.

**Qual é o melhor pequeno-almoço para emagrecer?** Um que tenha proteína, caiba nas tuas calorias e que consigas repetir. O meu era aveia, whey e fruta.

**Posso tomar whey ao pequeno-almoço?** Podes. Não é obrigatório e não acelera a perda de peso: é só uma forma prática de garantir proteína. O segredo é encontrar um sabor de que gostes.

**Quantas calorias deve ter o pequeno-almoço?** Depende do teu total. O meu ficava entre 250 e 400 kcal; as opções do Fitmeplan ficam entre 410 e 570 kcal e são ajustadas às tuas calorias no plano.

Para mais alimentos com proteína, vê os [alimentos ricos em proteína](/pt/guias/alimentos-ricos-em-proteina/). Para o lanche, vê os [snacks saudáveis para emagrecer](/pt/guias/snacks-saudaveis-para-emagrecer/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é aconselhamento médico. Se tens algum problema de saúde, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a tua alimentação.*`,
    },
    br: {
      slug: 'cafe-da-manha-fit',
      title: 'Café da manhã fit: 6 ideias com 24 g de proteína ou mais | Fitmeplan',
      description: 'Café da manhã fit para emagrecer: 6 receitas com 24 g de proteína ou mais, calorias por porção e o café da manhã simples que eu comia todo dia.',
      h1: 'Café da manhã fit: 6 ideias com muita proteína',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Um café da manhã fit que ajuda a emagrecer tem duas coisas: proteína de verdade e calorias que cabem no seu dia. Abaixo está o café da manhã que eu comi quase todos os dias enquanto perdia 12 kg, as 6 opções do cardápio Fitmeplan e os erros que mais pesam de manhã.

### O meu café da manhã de todo dia

Eu comia sempre a mesma coisa, por volta das 9h: um copo grande de água, um café e uma tigela de aveia com whey e fruta. Segurava a manhã inteira, sem fome até o almoço. Repetir todo dia deixava tudo mais simples: uma decisão a menos.

| Ingrediente | Quantidade | Por quê |
| --- | --- | --- |
| Aveia | 30 a 50 g | Muda conforme o déficit: é aqui que eu ajustava as calorias |
| Whey | 20 a 30 g | A proteína da manhã sem cozinhar nada |
| Maçã ou mirtilos | 1 maçã ou cerca de 100 g | Volume e doçura com poucas calorias |

Isso dá cerca de 250 a 400 kcal e 20 a 30 g de proteína, com a aveia feita na água (valores da [USDA FoodData Central](https://fdc.nal.usda.gov/); o whey varia conforme a marca, então confira o rótulo). A aveia é o botão de volume: com menos calorias no dia, menos aveia; o whey e a fruta ficam iguais.

[[cta:Calcular as minhas calorias]]

### Por que proteína logo de manhã

Num [estudo de 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3718776/), jovens com sobrepeso que costumavam pular o café da manhã passaram a tomar um café com 35 g de proteína. Comparado a continuar sem café da manhã, elas beliscaram menos à noite. O café da manhã com proteína normal não teve esse efeito. O estudo foi pequeno (20 pessoas) e as calorias do dia não mudaram, então vale como pista, não como regra.

O que manda é o total do dia. Num [ensaio de 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9605877/), quem comeu as mesmas calorias perdeu o mesmo peso com o café da manhã grande ou com o jantar grande, mas o café da manhã grande deixou as pessoas com menos fome. Se a manhã é a sua hora de fome, coloque a proteína ali.

### 6 cafés da manhã fit do cardápio Fitmeplan

Todos têm 24 g de proteína ou mais e usam ingredientes de supermercado.

| Café da manhã | kcal | Proteína | Tempo |
| --- | --- | --- | --- |
| [Omelete de espinafre e parmesão com torrada](/br/receitas/omelete-de-espinafre-e-parmesao/) | 410 | 30 g | 12 min |
| [Overnight oats com frutas vermelhas](/br/receitas/overnight-oats-proteico/) | 410 | 27 g | 5 min (+ noite na geladeira) |
| [Bowl de iogurte grego com banana e aveia](/br/receitas/bowl-de-iogurte-grego-com-banana-e-aveia/) | 425 | 29 g | 5 min |
| [Mingau de aveia proteico com maçã e canela](/br/receitas/mingau-de-aveia-proteico/) | 435 | 24 g | 8 min |
| [Wrap de ovos mexidos com espinafre](/br/receitas/wrap-de-ovo-fit/) | 440 | 26 g | 10 min |
| [Panquecas proteicas de banana](/br/receitas/panqueca-de-banana-proteica/) | 570 | 31 g | 15 min |

O **mingau de aveia proteico** é o mais parecido com o meu: aveia, proteína e maçã. O **overnight oats** é o melhor para quem sai cedo, porque fica pronto na geladeira. No **bowl de iogurte**, troque a pasta de amendoim por mais fruta se quiser uma porção maior com as mesmas calorias.

### Como montar o seu café da manhã fit

Uma fórmula simples: uma proteína, um carboidrato com fibra e uma fruta.

- **Proteína:** whey (cerca de 22 a 24 g de proteína em 30 g), iogurte grego 0% (cerca de 15 g num pote de 150 g) ou ovos (cerca de 6 g cada), segundo a [USDA FoodData Central](https://fdc.nal.usda.gov/) e rótulos típicos de whey.
- **Carboidrato com fibra:** aveia ou pão integral, na quantidade que cabe nas suas calorias.
- **Fruta inteira:** maçã, banana, mirtilos ou pêssego.

Escolha uma combinação e repita durante a semana. Foi o que mais me ajudou: o café da manhã virou automático.

### Erros que pesam de manhã

- **Cereal matinal e granola.** Muitas calorias numa tigela pequena e pouca proteína. Eu evitava os dois.
- **Suco no lugar da fruta.** Num [estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664987/), comer uma maçã inteira antes do almoço reduziu as calorias da refeição em 15% e saciou mais do que suco de maçã. Coma a fruta.
- **Café cheio de açúcar e leite.** O café me ajuda, mas o açúcar e o leite contam. Se usar, coloque nas calorias do dia.

### Perguntas frequentes

**Pular o café da manhã engorda?** Não necessariamente. O que conta é o total do dia. Se pular faz você exagerar à tarde ou à noite, um café da manhã com proteína ajuda.

**Qual o melhor café da manhã para emagrecer?** Um que tenha proteína, caiba nas suas calorias e que você consiga repetir. O meu era aveia, whey e fruta.

**Posso tomar whey no café da manhã?** Pode. Não é obrigatório e não acelera o emagrecimento: é só um jeito prático de garantir proteína. O segredo é achar um sabor que você goste.

**Quantas calorias deve ter o café da manhã?** Depende do seu total. O meu ficava entre 250 e 400 kcal; as opções do Fitmeplan ficam entre 410 e 570 kcal e são ajustadas às suas calorias no plano.

Para mais alimentos com proteína, veja os [alimentos ricos em proteína](/br/guias/alimentos-ricos-em-proteina/). Para o lanche da tarde, veja os [lanches para emagrecer](/br/guias/lanches-para-emagrecer/).

[[cta:Quero minhas receitas grátis]]

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
  {
    key: 'how-long-to-lose-10kg',
    published: '2026-12-13', updated: '2026-12-13',
    sources: TEN_KG_SOURCES,
    en: {
      slug: 'how-long-to-lose-10kg',
      title: 'How long does it take to lose 10 kg? An honest answer | Fitmeplan',
      description: 'How long it takes to lose 10 kg (about 22 lb) safely, why "10 kg in a month" doesn\'t add up, and how I lost 12 kg in about 3 months. Work out your own date.',
      h1: 'How long does it take to lose 10 kg?',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `For most people, losing 10 kg (about 22 lb) takes 10 to 20 weeks. That's the 0.5 to 1 kg (1 to 2 lb) a week the [NHS suggests](https://www.nhs.uk/conditions/obesity/treatment/). I lost 12 kg, from 94 to 82 kg, in about 3 months, so close to 1 kg a week. Below is the maths, why the first month fools you, and what actually moved the scale.

[[cta:Work out my date]]

### How long it takes, by pace

| Pace per week | Daily deficit (approx.) | Time to lose 10 kg |
| --- | --- | --- |
| 0.25 kg (0.5 lb) | 275 kcal | about 40 weeks |
| 0.5 kg (1 lb) | 550 kcal | about 20 weeks |
| 0.75 kg (1.5 lb) | 825 kcal | about 13 weeks |
| 1 kg (2 lb) | 1,100 kcal | about 10 weeks |

The table uses the classic rule of about 7,700 kcal per kg of fat. It's a simplification: [diet studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) show weight doesn't come off in a straight line. As you get lighter you burn less, so loss slows down. The [Fitmeplan calculator](/calorie-deficit-calculator/) allows for that and gives you your own date.

### Why the first month fools you

The scale drops fastest at the start, but a good part of that is water. Early in a diet your body uses up stored carbohydrate (glycogen) and the water held with it, as [this study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) describes. That was my experience too: the first month was the fastest, but it wasn't all fat.

So I didn't go by the scale alone. What really kept me going was the mirror. My trousers fitted better after two weeks, and by week four the change was clear.

### Why "10 kg in a month" doesn't add up

Losing 10 kg in 30 days means about 2.3 kg a week. By the same rule that needs a deficit of more than 2,500 kcal a day, which is more than many people eat in a whole day. And part of what comes off in the first month is water, which comes back.

Fitmeplan never sets your calories below 1,200 a day for women or 1,500 for men. A pace you can keep beats a fast one you drop.

### What actually moved the scale

No mystery: when I kept to my deficit, the scale went down. When I didn't, it didn't. No strange weeks, no "broken metabolism".

What worked for me:

- **Counting calories and weighing food** for a few weeks, until I knew what my portions looked like.
- **10,000 steps a day.** I sat at a desk eight hours a day, and walking was the easiest way to widen my deficit without getting hungrier.
- **Repeating meals.** The same breakfast, similar lunches and dinners. Fewer decisions, fewer mistakes.

### A number, or the mirror?

I didn't have a target number. I kept going until I liked what I saw in the mirror. A date helps you keep pace, but it doesn't have to be a promise: use the calculator's date as a guide, and judge by the mirror and your clothes as well.

### Questions people ask

**Can you lose 10 kg in a month?** Not safely, for most people. It would mean more than 2 kg a week, well above the 0.5 to 1 kg the NHS and [NICE](https://www.nice.org.uk/guidance/cg189/ifp/chapter/How-much-weight-should-you-lose) suggest.

**Is losing 1 kg a week safe?** It's the top of what the NHS suggests. Many people do better at 0.5 to 0.75 kg a week, which is easier to keep up.

**Why does weight loss slow down?** A lighter body burns fewer calories. If you keep eating the same amount, your deficit shrinks over time.

**Do I need to exercise to lose 10 kg?** The deficit is what matters. For me, walking 10,000 steps a day helped a lot, without making me hungrier.

For the basics behind all this, read the [calorie deficit guide](/guides/calorie-deficit/). If the scale has stopped, see [why you're not losing weight in a deficit](/guides/not-losing-weight-calorie-deficit/).

[[cta:Get my free plan]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'quanto-tempo-para-perder-10-kg',
      title: 'Quanto tempo demora a perder 10 kg? A resposta honesta | Fitmeplan',
      description: 'Quanto tempo demora a perder 10 kg com saúde, porque "10 kg num mês" não bate certo e como perdi 12 kg em cerca de 3 meses. Calcula a tua data.',
      h1: 'Quanto tempo demora a perder 10 kg?',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Para a maioria das pessoas, perder 10 kg demora entre 10 e 20 semanas. É o ritmo de 0,5 a 1 kg por semana que o [serviço de saúde britânico (NHS)](https://www.nhs.uk/conditions/obesity/treatment/) sugere. Eu perdi 12 kg, dos 94 para os 82 kg, em cerca de 3 meses, quase 1 kg por semana. Em baixo estão as contas, porque é que o primeiro mês engana e o que fez mesmo a balança mexer.

[[cta:Calcular a minha data]]

### Quanto tempo demora, por ritmo

| Ritmo por semana | Défice aproximado por dia | Tempo para perder 10 kg |
| --- | --- | --- |
| 0,25 kg | 275 kcal | cerca de 40 semanas |
| 0,5 kg | 550 kcal | cerca de 20 semanas |
| 0,75 kg | 825 kcal | cerca de 13 semanas |
| 1 kg | 1100 kcal | cerca de 10 semanas |

A tabela usa a regra clássica de cerca de 7700 kcal por kg de gordura. É uma simplificação: [estudos com dieta](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) mostram que o peso não desce em linha reta. À medida que ficas mais leve, gastas menos e a perda abranda. A [calculadora do Fitmeplan](/pt/calculadora-defice-calorico/) já conta com isso e mostra a tua própria data.

### Porque é que o primeiro mês engana

No início a balança desce mais depressa, mas boa parte é água. No começo de uma dieta, o corpo perde reservas de hidratos (glicogénio) e a água que vem com elas, como descreve [este estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/). Comigo foi assim: o primeiro mês foi o mais rápido, mas não era tudo gordura.

Por isso não me guiava só pela balança. O que mais me motivava era o espelho. Ao fim de duas semanas as calças já assentavam melhor, e à quarta semana a diferença era clara.

### Porque é que "10 kg num mês" não bate certo

Perder 10 kg em 30 dias seria cerca de 2,3 kg por semana. Pela mesma regra, isso pede um défice de mais de 2500 kcal por dia, mais do que muita gente come num dia inteiro. Parte do que desce no primeiro mês é água, que volta.

O Fitmeplan nunca põe as tuas calorias abaixo de 1200 por dia para mulheres ou 1500 para homens. Um ritmo que consegues manter vale mais do que um rápido que abandonas.

### O que fez a balança mexer

Sem mistério: quando seguia o défice, a balança descia. Quando não seguia, não descia. Não houve semanas estranhas nem metabolismo bloqueado.

O que funcionou para mim:

- **Contar calorias e pesar a comida** durante algumas semanas, até aprender o tamanho das doses.
- **10 000 passos por dia.** Passava 8 horas sentado no trabalho, e caminhar foi a forma mais fácil de aumentar o défice sem ficar com mais fome.
- **Refeições repetidas.** O mesmo pequeno-almoço, almoços e jantares parecidos. Menos decisões, menos erros.

### Objetivo com número ou objetivo ao espelho?

Não tinha um número final. Continuei até gostar do que via ao espelho. Uma data ajuda a manter o ritmo, mas não tem de ser uma promessa: usa a data da calculadora como guia e avalia também pelo espelho e pela roupa.

### Perguntas frequentes

**É possível perder 10 kg num mês?** Para a maioria das pessoas, não com saúde. Seriam mais de 2 kg por semana, muito acima dos 0,5 a 1 kg que o NHS e o [NICE](https://www.nice.org.uk/guidance/cg189/ifp/chapter/How-much-weight-should-you-lose) sugerem.

**Perder 1 kg por semana é seguro?** Está no limite de cima do que o NHS sugere. Muita gente dá-se melhor com 0,5 a 0,75 kg por semana, que é mais fácil de manter.

**Porque é que a perda de peso abranda?** Porque um corpo mais leve gasta menos calorias. Se comes sempre o mesmo, o défice fica mais pequeno com o tempo.

**Preciso de fazer exercício para perder 10 kg?** O que manda é o défice. A mim, andar 10 000 passos por dia ajudou muito, sem aumentar a fome.

Para perceber a base de tudo, lê o guia do [défice calórico](/pt/guias/defice-calorico/). Se a balança parou, vê [porque não estás a emagrecer](/pt/guias/nao-consigo-emagrecer/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é aconselhamento médico. Se tens algum problema de saúde, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a tua alimentação.*`,
    },
    br: {
      slug: 'como-perder-10kg', updated: '2026-12-20',
      title: 'Como perder 10 kg: em 1 mês ou em 3 meses? A conta real | Fitmeplan',
      description: 'Quanto tempo leva para perder 10 kg com saúde, quanto dá para perder em 1 mês e em 3 meses, e como eu perdi 12 kg em cerca de 3 meses. Calcule a sua data.',
      h1: 'Quanto tempo leva para perder 10 kg?',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Para a maioria das pessoas, perder 10 kg leva de 10 a 20 semanas. É o ritmo de 0,5 a 1 kg por semana que o [serviço de saúde britânico (NHS)](https://www.nhs.uk/conditions/obesity/treatment/) sugere. Eu perdi 12 kg, de 94 para 82 kg, em cerca de 3 meses, quase 1 kg por semana. Abaixo está a conta, por que o primeiro mês engana e o que de fato fez a balança mexer.

[[cta:Calcular a minha data]]

### Quanto tempo leva, por ritmo

| Ritmo por semana | Déficit aproximado por dia | Tempo para perder 10 kg |
| --- | --- | --- |
| 0,25 kg | 275 kcal | cerca de 40 semanas |
| 0,5 kg | 550 kcal | cerca de 20 semanas |
| 0,75 kg | 825 kcal | cerca de 13 semanas |
| 1 kg | 1.100 kcal | cerca de 10 semanas |

A tabela usa a regra clássica de cerca de 7.700 kcal por kg de gordura. É uma simplificação: [estudos com dieta](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) mostram que o peso não cai em linha reta. Conforme você fica mais leve, gasta menos e a perda desacelera. A [calculadora do Fitmeplan](/br/calculadora-deficit-calorico/) já leva isso em conta e mostra a sua própria data.

### Por que o primeiro mês engana

No começo a balança desce mais rápido, mas boa parte é água. No início de uma dieta, o corpo perde reservas de carboidrato (glicogênio) e a água que vem junto, como descreve [este estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/). Comigo foi assim: o primeiro mês foi o mais rápido, mas não era tudo gordura.

Por isso eu não me guiava só pela balança. O que mais me motivava era o espelho. Em duas semanas a calça já servia melhor, e na quarta semana a diferença era clara.

### Quanto dá para perder em 1 mês e em 3 meses

Pela mesma conta, o que dá para esperar em cada ritmo:

| Ritmo por semana | Em 1 mês | Em 3 meses |
| --- | --- | --- |
| 0,5 kg | cerca de 2 kg | cerca de 6 kg |
| 0,75 kg | cerca de 3 kg | cerca de 9 kg |
| 1 kg | cerca de 4 kg | cerca de 12 kg |

No primeiro mês a balança pode mostrar um pouco mais, por causa da água. Os 10 kg cabem em 3 meses no ritmo mais rápido, foi o meu caso, ou em uns 5 meses no ritmo de 0,5 kg por semana. Quer perder 5 kg? Leva de 5 a 10 semanas.

### Por que "10 kg em 30 dias" não fecha a conta

Perder 10 kg em 30 dias seria cerca de 2,3 kg por semana. Pela mesma regra, isso pede um déficit de mais de 2.500 kcal por dia, mais do que muita gente come no dia inteiro. Uma parte do que cai no primeiro mês é água, que volta.

O Fitmeplan nunca coloca as suas calorias abaixo de 1.200 por dia para mulheres ou 1.500 para homens. Um ritmo que você consegue manter vale mais do que um rápido que você abandona.

### O que fez a balança mexer

Sem mistério: quando eu seguia o déficit, a balança descia. Quando não seguia, ela não descia. Não houve semana estranha nem metabolismo travado.

O que funcionou para mim:

- **Contar calorias e pesar a comida** por algumas semanas, até aprender o tamanho das porções.
- **10 mil passos por dia.** Eu passava 8 horas sentado no trabalho, e caminhar foi o jeito mais fácil de aumentar o déficit sem sentir mais fome.
- **Refeições repetidas.** O mesmo café da manhã, almoços e jantares parecidos. Menos decisões, menos erros.

### Meta com número ou meta no espelho?

Eu não tinha um número final. Segui até gostar do que via no espelho. Uma data ajuda a manter o ritmo, mas não precisa ser uma promessa: use a data da calculadora como guia e julgue pelo espelho e pelas roupas também.

### Perguntas frequentes

**É possível perder 10 kg em um mês?** Para a maioria das pessoas, não com saúde. Seria mais de 2 kg por semana, bem acima do 0,5 a 1 kg que o NHS e o [NICE](https://www.nice.org.uk/guidance/cg189/ifp/chapter/How-much-weight-should-you-lose) sugerem.

**Dá para perder 10 kg em 3 meses?** Dá, no ritmo de cerca de 1 kg por semana, que é o limite de cima do que o NHS sugere. Foi o que aconteceu comigo: 12 kg em uns 3 meses, com déficit, peso da comida na balança e 10 mil passos por dia.

**Perder 1 kg por semana é seguro?** Está no limite de cima do que o NHS sugere. Muita gente vai melhor com 0,5 a 0,75 kg por semana, que é mais fácil de manter.

**Por que o emagrecimento desacelera?** Porque um corpo mais leve gasta menos calorias. Se você come sempre o mesmo, o déficit fica menor com o tempo.

**Preciso fazer exercício para perder 10 kg?** O que manda é o déficit. Para mim, andar 10 mil passos por dia ajudou muito, sem aumentar a fome.

Para entender a base de tudo, leia o guia do [déficit calórico](/br/guias/deficit-calorico/). Se a balança parou, veja [por que você não está emagrecendo](/br/guias/nao-consigo-emagrecer/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
  {
    key: 'not-losing-weight-calorie-deficit',
    published: '2026-12-13', updated: '2026-12-13',
    sources: NLW_SOURCES,
    en: {
      slug: 'not-losing-weight-calorie-deficit',
      title: 'Not losing weight in a calorie deficit? 7 reasons | Fitmeplan',
      description: 'Eating less but the scale won\'t move? The 7 most common reasons, from portions you don\'t weigh to weekends, and what finally moved it for me.',
      h1: 'Not losing weight in a calorie deficit? 7 reasons',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `If you're in a calorie deficit and the scale isn't moving, you're almost always eating more than you think, moving less than you think, or judging too soon. The good news is that all three can be fixed without eating less food than you already are.

The first two weeks of my deficit were mostly hunger. Around week two I noticed my trousers fitting better, and from week four the results were obvious enough to get me excited. I stayed in a deficit for about 12 weeks. What made the difference wasn't a new diet. It was weighing what I ate and walking 10,000 steps a day.

### 1. You're eating more than you think

This is the most common reason, and it isn't about willpower. In a [classic study](https://pubmed.ncbi.nlm.nih.gov/1454084/) of people who said they couldn't lose weight on under 1,200 kcal a day, their metabolism turned out to be normal. They were eating far more than they reported: on average, 47% more food than they wrote down, while overestimating their exercise by 51%.

Nobody in that study was lying. Estimating by eye is simply very hard. That's why weighing your food for a few weeks is the single most useful thing you can do.

### 2. Your carb portions are bigger than they look

For me it was carbs. When I started weighing them, I finally understood why I'd gained weight. Not because carbs are bad, but because of how many calories you can eat from them without noticing.

Rice, pasta, bread and cereal are easy to over-serve because a "normal" bowl has no fixed size. Cooked white rice is about 130 kcal per 100 g ([USDA FoodData Central](https://fdc.nal.usda.gov/)), so a heaped plate can be double what you meant to eat. Weigh your carbs for two weeks and you'll know your portions by eye after that.

### 3. Oil, sauces and drinks don't feel like food

A tablespoon of olive oil is about 120 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)), and most of us pour more than one. Add mayonnaise, a latte or a couple of drinks, and a day's deficit can disappear. The [NHS](https://www.nhs.uk/better-health/lose-weight/) points out that what you drink affects your weight too, alcohol especially.

Measure oil with a spoon, keep sauces on the side, and count what you drink.

### 4. Weekends undo the week

In a [one-year study](https://pubmed.ncbi.nlm.nih.gov/18551108/), people on a diet lost weight from Monday to Friday and stopped losing at weekends, because they ate more on Saturdays and moved less on Sundays. Most didn't realise they were doing it.

You don't need a perfect weekend. Plan one meal out instead of two days off.

### 5. You're judging too soon

Your weight changes from day to day with water, salt and food in your gut. A [study of daily weigh-ins](https://pubmed.ncbi.nlm.nih.gov/24504358/) found weight is naturally higher on Sundays and Mondays and drops through the week, and the researchers call that pattern normal, not a sign of weight gain.

So don't read one weigh-in. Compare weekly averages, and look at other signs: for me, my trousers changed at about two weeks, well before I trusted the scale.

### 6. You're moving less than you think

The same [1992 study](https://pubmed.ncbi.nlm.nih.gov/1454084/) found people overestimated their activity by about half. And when you eat less, it's easy to move less without noticing.

Walking made a huge difference for me. Getting to 10,000 steps a day was an easy way to burn an extra 200 or so calories without feeling hungrier afterwards. The [NHS recommends](https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/tips-to-help-you-lose-weight/) 150 minutes of activity a week, and walking counts.

### 7. Your target hasn't changed as you have

Your maintenance calories depend partly on your weight. As you lose weight, the number you need goes down, so a deficit that worked in month one can shrink to almost nothing by month three. Recalculate your calories every 4 to 5 kg.

[[cta:Recalculate my calories]]

### What finally moved the scale for me

- **Counting calories**, honestly, including oil and drinks.
- **Weighing carbs** until I could judge a portion by eye.
- **10,000 steps a day**, every day, not just on gym days.

After 12 weeks it stopped feeling like a diet. It became a routine, because I'd learned what a portion actually looks like.

### When to talk to a doctor

If you've weighed and logged everything honestly for four weeks or more and nothing has changed, or you're gaining weight without explanation, talk to your GP. Some medicines and health conditions affect weight, and the [NHS](https://www.nhs.uk/conditions/overweight-and-obesity/) advises getting support if losing weight is hard.

### Questions people ask

**How long does it take to see results in a calorie deficit?** It varies, and day-to-day swings in water weight can hide it at first, so judge by weekly averages and how your clothes fit. For me it was trousers at two weeks and clear results from week four.

**Can you be in a calorie deficit and not lose weight?** Over a few days, yes, because water and food weight hide fat loss. Over several weeks, a real deficit should show. If it doesn't, the deficit is usually smaller than you think.

**Do I need to exercise to lose weight?** No, the deficit does the work. But walking makes the deficit easier: it burns calories without making you much hungrier.

**How much should I lose per week?** The NHS suggests aiming for 0.5 to 1 kg a week. See [how long it takes to lose 10 kg](/guides/how-long-to-lose-10kg/) for what that means in weeks.

For how to set your deficit in the first place, read the [calorie deficit guide](/guides/calorie-deficit/). To stop snacks and portions creeping up, see [low calorie snacks](/guides/low-calorie-snacks/) and [meal prep for weight loss](/guides/meal-prep-for-weight-loss/).

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'nao-consigo-emagrecer',
      title: 'Não consigo emagrecer em défice calórico: 7 razões | Fitmeplan',
      description: 'Comes menos mas a balança não mexe? As 7 razões mais comuns, das doses que não pesas aos fins de semana, e o que finalmente resultou comigo.',
      h1: 'Não consigo emagrecer em défice calórico: 7 razões',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Se estás em défice calórico e a balança não mexe, quase sempre estás a comer mais do que pensas, a mexer-te menos do que pensas ou a avaliar cedo demais. A boa notícia é que tudo isto se resolve sem comeres menos do que já comes.

As primeiras duas semanas do meu défice foram sobretudo fome. Por volta da segunda semana reparei que as calças me assentavam melhor e, a partir da quarta, os resultados eram tão claros que fiquei mesmo entusiasmado. Estive em défice cerca de 12 semanas. O que fez a diferença não foi uma dieta nova. Foi pesar o que comia e andar 10 000 passos por dia.

### 1. Estás a comer mais do que pensas

É a razão mais comum e não tem nada a ver com força de vontade. Num [estudo clássico](https://pubmed.ncbi.nlm.nih.gov/1454084/) com pessoas que diziam não conseguir emagrecer com menos de 1200 kcal por dia, o metabolismo afinal era normal. Comiam muito mais do que registavam: em média, 47% mais comida do que apontavam, e sobrestimavam o exercício em 51%.

Ninguém estava a mentir. Calcular a olho é simplesmente muito difícil. É por isso que pesar a comida durante algumas semanas é a coisa mais útil que podes fazer.

### 2. As doses de hidratos são maiores do que parecem

No meu caso foram os hidratos. Quando comecei a pesá-los, percebi finalmente porque tinha ganho peso. Não porque os hidratos sejam maus, mas pela quantidade de calorias que se come com eles sem dar por isso.

Arroz, massa, pão e cereais são fáceis de exagerar porque um prato "normal" não tem tamanho fixo. O arroz branco cozido tem cerca de 130 kcal por 100 g ([USDA FoodData Central](https://fdc.nal.usda.gov/)), por isso um prato bem cheio pode ser o dobro do que querias comer. Pesa os hidratos durante duas semanas e depois já reconheces as doses a olho.

### 3. Azeite, molhos e bebidas não parecem comida

Uma colher de sopa de azeite tem cerca de 120 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)) e a maioria de nós deita mais do que uma. Junta maionese, um galão ou umas bebidas e o défice de um dia desaparece. O [NHS](https://www.nhs.uk/better-health/lose-weight/) lembra que o que bebes também conta para o peso, sobretudo o álcool.

Mede o azeite com uma colher, serve os molhos à parte e conta o que bebes.

### 4. O fim de semana desfaz a semana

Num [estudo de um ano](https://pubmed.ncbi.nlm.nih.gov/18551108/), as pessoas em dieta perdiam peso de segunda a sexta e paravam ao fim de semana, porque comiam mais ao sábado e mexiam-se menos ao domingo. A maioria nem se apercebia.

Não precisas de um fim de semana perfeito. Planeia uma refeição fora em vez de dois dias de folga.

### 5. Estás a avaliar cedo demais

O teu peso varia de dia para dia com a água, o sal e a comida que ainda está no intestino. Um [estudo com pesagens diárias](https://pubmed.ncbi.nlm.nih.gov/24504358/) concluiu que o peso é naturalmente mais alto ao domingo e à segunda e desce ao longo da semana, e os investigadores consideram esse padrão normal, não um sinal de aumento de peso.

Por isso não leias uma pesagem isolada. Compara médias semanais e olha para outros sinais: no meu caso, as calças mudaram por volta das duas semanas, muito antes de eu confiar na balança.

### 6. Mexes-te menos do que pensas

O mesmo [estudo de 1992](https://pubmed.ncbi.nlm.nih.gov/1454084/) mostrou que as pessoas sobrestimavam a atividade física em cerca de metade. E quando comes menos, é fácil mexeres-te menos sem dar por isso.

Andar fez milagres por mim. Chegar aos 10 000 passos por dia foi uma forma fácil de gastar mais umas 200 calorias sem ficar com mais fome depois. O [NHS recomenda](https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/tips-to-help-you-lose-weight/) 150 minutos de atividade por semana, e caminhar conta.

### 7. O teu objetivo não mudou contigo

As calorias de manutenção dependem em parte do teu peso. À medida que emagreces, precisas de menos, por isso um défice que resultava no primeiro mês pode quase desaparecer ao terceiro. Recalcula as tuas calorias a cada 4 a 5 kg.

[[cta:Recalcular as minhas calorias]]

### O que finalmente fez mexer a balança

- **Contar calorias** a sério, incluindo o azeite e as bebidas.
- **Pesar os hidratos** até conseguir avaliar uma dose a olho.
- **10 000 passos por dia**, todos os dias, não só nos dias de ginásio.

Ao fim de 12 semanas deixou de parecer uma dieta. Passou a ser rotina, porque aprendi como é realmente uma dose.

### Quando falar com um médico

Se pesaste e registaste tudo com honestidade durante quatro semanas ou mais e nada mudou, ou se estás a ganhar peso sem explicação, fala com o teu médico de família. Alguns medicamentos e doenças afetam o peso, e o [NHS](https://www.nhs.uk/conditions/overweight-and-obesity/) aconselha procurar ajuda quando emagrecer é difícil.

### Perguntas frequentes

**Quanto tempo demora a ver resultados em défice calórico?** Varia, e as oscilações diárias de água podem escondê-los ao início, por isso avalia pelas médias semanais e pela forma como a roupa te serve. No meu caso foram as calças às duas semanas e resultados claros a partir da quarta.

**Posso estar em défice calórico e não perder peso?** Durante uns dias, sim, porque a água e a comida escondem a perda de gordura. Ao longo de várias semanas, um défice real tem de se notar. Se não se nota, normalmente o défice é menor do que pensas.

**Preciso de fazer exercício para emagrecer?** Não, é o défice que faz o trabalho. Mas caminhar torna o défice mais fácil: gasta calorias sem te deixar com muito mais fome.

**Quanto devo perder por semana?** O NHS sugere apontar para 0,5 a 1 kg por semana. Vê [quanto tempo demora a perder 10 kg](/pt/guias/quanto-tempo-para-perder-10-kg/) para saberes o que isso dá em semanas.

Para definires o teu défice desde o início, lê o guia do [défice calórico](/pt/guias/defice-calorico/). Para evitar que snacks e doses cresçam, vê os [snacks saudáveis](/pt/guias/snacks-saudaveis-para-emagrecer/) e as [marmitas para emagrecer](/pt/guias/marmitas-para-emagrecer/).

*Este guia é informação geral, não é aconselhamento médico. Se tens algum problema de saúde, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a tua alimentação.*`,
    },
    br: {
      slug: 'nao-consigo-emagrecer',
      title: 'Estou em déficit calórico e não emagreço: 7 motivos | Fitmeplan',
      description: 'Comendo menos e a balança não sai do lugar? Os 7 motivos mais comuns, das porções que você não pesa até o fim de semana, e o que funcionou para mim.',
      h1: 'Estou em déficit calórico e não emagreço: 7 motivos',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Se você está em déficit calórico e a balança não sai do lugar, quase sempre é uma destas três coisas: você está comendo mais do que imagina, se mexendo menos do que imagina ou avaliando cedo demais. A boa notícia é que dá para resolver tudo isso sem comer menos do que você já come.

As duas primeiras semanas do meu déficit foram basicamente fome. Lá pela segunda semana percebi que a calça estava mais folgada, e a partir da quarta os resultados ficaram tão claros que eu fiquei animado de verdade. Fiquei em déficit por umas 12 semanas. O que fez diferença não foi uma dieta nova. Foi pesar o que eu comia e andar 10 mil passos por dia.

### 1. Você está comendo mais do que imagina

É o motivo mais comum, e não tem nada a ver com força de vontade. Num [estudo clássico](https://pubmed.ncbi.nlm.nih.gov/1454084/) com pessoas que diziam não emagrecer comendo menos de 1.200 kcal por dia, o metabolismo delas era normal. Elas comiam bem mais do que anotavam: em média 47% a mais de comida, e superestimavam a atividade física em 51%.

Ninguém ali estava mentindo. Calcular no olho é muito difícil mesmo. Por isso pesar a comida por algumas semanas é a coisa mais útil que você pode fazer.

### 2. Sua porção de carboidrato é maior do que parece

No meu caso foi o carboidrato. Quando comecei a pesar, finalmente entendi por que tinha engordado. Não porque carboidrato faz mal, mas pela quantidade de calorias que dá para comer com ele sem perceber.

Arroz, macarrão, pão e cereal são fáceis de exagerar porque um prato "normal" não tem tamanho fixo. O arroz branco cozido tem cerca de 130 kcal a cada 100 g ([USDA FoodData Central](https://fdc.nal.usda.gov/)), então um prato bem servido pode ter o dobro do que você queria comer. Pese o carboidrato por duas semanas e depois você acerta a porção no olho.

### 3. Azeite, molho e bebida não parecem comida

Uma colher de sopa de azeite tem cerca de 120 kcal ([USDA FoodData Central](https://fdc.nal.usda.gov/)), e quase todo mundo coloca mais de uma. Some maionese, um cafezinho com açúcar ou umas cervejas e o déficit do dia some. O [NHS](https://www.nhs.uk/better-health/lose-weight/), serviço de saúde britânico, lembra que o que você bebe também pesa, principalmente o álcool.

Meça o azeite com colher, sirva o molho à parte e conte o que você bebe.

### 4. O fim de semana desfaz a semana

Num [estudo de um ano](https://pubmed.ncbi.nlm.nih.gov/18551108/), quem estava de dieta emagrecia de segunda a sexta e parava no fim de semana, porque comia mais no sábado e se mexia menos no domingo. A maioria nem percebia.

Você não precisa de um fim de semana perfeito. Planeje uma refeição fora em vez de dois dias de folga.

### 5. Você está avaliando cedo demais

O peso muda de um dia para o outro com água, sal e comida que ainda está no intestino. Um [estudo com pesagens diárias](https://pubmed.ncbi.nlm.nih.gov/24504358/) mostrou que o peso é naturalmente mais alto no domingo e na segunda e cai ao longo da semana, e os pesquisadores consideram esse padrão normal, não sinal de que você engordou.

Então não se guie por uma pesagem só. Compare médias semanais e repare em outros sinais: no meu caso, a calça mudou lá pela segunda semana, bem antes de eu confiar na balança.

### 6. Você se mexe menos do que imagina

O mesmo [estudo de 1992](https://pubmed.ncbi.nlm.nih.gov/1454084/) mostrou que as pessoas superestimavam a atividade física em cerca de metade. E quando a gente come menos, é fácil se mexer menos sem perceber.

Caminhar fez milagre por mim. Chegar aos 10 mil passos por dia foi um jeito fácil de gastar umas 200 calorias a mais sem ficar com mais fome depois. O [NHS recomenda](https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/tips-to-help-you-lose-weight/) 150 minutos de atividade por semana, e caminhada conta.

### 7. Sua meta não mudou junto com você

As calorias de manutenção dependem em parte do seu peso. Conforme você emagrece, precisa de menos, então um déficit que funcionava no primeiro mês pode quase sumir no terceiro. Recalcule suas calorias a cada 4 ou 5 kg.

[[cta:Recalcular minhas calorias]]

### O que finalmente fez a balança mexer

- **Contar calorias** de verdade, incluindo azeite e bebida.
- **Pesar o carboidrato** até conseguir acertar a porção no olho.
- **10 mil passos por dia**, todo dia, não só no dia de academia.

Depois de 12 semanas, deixou de parecer dieta. Virou rotina, porque eu aprendi como é uma porção de verdade.

### Quando procurar um médico

Se você pesou e anotou tudo com honestidade por quatro semanas ou mais e nada mudou, ou se está ganhando peso sem explicação, procure um médico. Alguns remédios e problemas de saúde afetam o peso, e o [NHS](https://www.nhs.uk/conditions/overweight-and-obesity/) recomenda buscar apoio quando emagrecer está difícil.

### Perguntas frequentes

**Quanto tempo leva para ver resultado no déficit calórico?** Varia, e a oscilação diária de água pode esconder o resultado no começo, então avalie pela média da semana e pelo caimento da roupa. Para mim foi a calça na segunda semana e resultado claro a partir da quarta.

**Dá para estar em déficit calórico e não emagrecer?** Por alguns dias, sim, porque água e comida escondem a perda de gordura. Ao longo de várias semanas, um déficit de verdade aparece. Se não aparece, normalmente o déficit é menor do que você imagina.

**Preciso fazer exercício para emagrecer?** Não, quem faz o trabalho é o déficit. Mas caminhar deixa o déficit mais fácil: gasta calorias sem deixar você com muito mais fome.

**Quanto devo perder por semana?** O NHS sugere mirar entre 0,5 e 1 kg por semana. Veja [quanto tempo leva para perder 10 kg](/br/guias/como-perder-10kg/) para saber o que isso dá em semanas.

Para definir seu déficit desde o começo, leia o guia de [déficit calórico](/br/guias/deficit-calorico/). Para não deixar lanches e porções crescerem, veja os [lanches para emagrecer](/br/guias/lanches-para-emagrecer/) e a [marmita fit para emagrecer](/br/guias/marmita-fit-para-emagrecer/).

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
  {
    key: 'christmas-without-weight-gain',
    published: '2026-12-20', updated: '2026-12-20',
    sources: XMAS_SOURCES,
    en: {
      slug: 'christmas-without-weight-gain',
      title: 'How not to gain weight at Christmas (and still enjoy dinner) | Fitmeplan',
      description: 'Enjoy Christmas Eve and Christmas Day, then go back to your plan on the 26th. How much weight people really gain over the holidays, and why two days don\'t undo a deficit.',
      h1: 'How not to gain weight at Christmas',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `My rule for Christmas is simple: enjoy the 24th and the 25th, and go back to your plan on the 26th. It doesn't matter what's on the table. What makes people gain weight isn't two days of celebrating, it's letting the rest of December look like them.

[[cta:Work out my calories]]

### How much weight people really gain over the holidays

Less than you'd think. In a [study by the US National Institutes of Health](https://pmc.ncbi.nlm.nih.gov/articles/PMC4336296/), 195 adults gained 0.37 kg (under 1 lb) on average between late November and early January. A [2017 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5514330/) found gains of 0.4 to 0.9 kg (1 to 2 lb) in adults over the same period.

The catch is that it tends to stay. In the NIH study, the holiday weight hadn't come off by the following spring and summer. That's why the days after Christmas matter more than Christmas itself.

### Why two days don't undo your progress

To gain 1 kg of fat you need to eat roughly 7,700 kcal more than you burn. A big Christmas dinner goes well over your number, but two days rarely get anywhere near that.

What the scale shows on the 26th is largely water. Your body stores extra carbohydrate as glycogen, and glycogen holds water with it, as [this study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) describes. That water goes again once you're back to eating normally.

### The 26th: back to the plan

- **Go back to your calorie number and your usual meals,** starting at breakfast. No detox, no skipped meals and no extra cuts to "make up for it".
- **Leftovers go into the plan.** Roast meat makes the protein for tomorrow's lunch. Sweets get split into portions and counted, not finished in one go.
- **Judge by the week, not the day.** If you weigh yourself, compare next week with this one, not with the 23rd.

If you get the Fitmeplan daily email, the 26th already comes with that day's menu. You don't have to decide anything.

### And New Year?

Same rule: enjoy the 31st and the 1st, and go back on the 2nd. The days in between are normal days.

### Questions people ask

**How much weight do you gain from one Christmas dinner?** Very little fat. You would need about 7,700 kcal above what you burn to gain 1 kg. Most of what the scale shows the next day is water.

**Should I eat less before Christmas to make up for it?** There's no need. Keep your normal number in the days before, enjoy the two days, then go back to it.

**How do I get back on track after Christmas?** Start on the 26th with your usual meals. Don't cut extra to compensate: a plan you can keep is what works.

For the basics, read the [calorie deficit guide](/guides/calorie-deficit/), or take a full week ready-made from the [weekly meal plan](/guides/weight-loss-meal-plan/).

[[cta:Get my free plan]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    br: {
      slug: 'natal-sem-engordar',
      title: 'Como não engordar no Natal (sem abrir mão da ceia) | Fitmeplan',
      description: 'Como não engordar no Natal: aproveite a ceia do dia 24 e o almoço do dia 25 e volte ao plano no dia 26. Quanto se engorda de verdade nas festas e o que fazer depois.',
      h1: 'Como não engordar no Natal',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `A minha regra para o Natal é simples: aproveite o dia 24 e o dia 25, e volte ao seu planejamento no dia 26. Não importa o que vai estar na mesa. O que engorda não são dois dias de festa, é deixar o resto de dezembro virar uma continuação deles.

[[cta:Calcular minhas calorias]]

### Quanto se engorda de verdade nas festas

Bem menos do que se fala. Num [estudo dos Institutos Nacionais de Saúde dos EUA (NIH)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4336296/), 195 adultos ganharam em média 0,37 kg entre o fim de novembro e o começo de janeiro. Uma [revisão de 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5514330/) encontrou ganhos de 0,4 a 0,9 kg em adultos nesse período.

O problema é que esse peso costuma ficar. No estudo do NIH, os quilos das festas não tinham ido embora nem na primavera e no verão seguintes. Por isso os dias depois do Natal pesam mais do que o próprio Natal.

### Por que dois dias não estragam nada

Para ganhar 1 kg de gordura, você precisa comer cerca de 7.700 kcal a mais do que gasta. Uma ceia farta passa bem do seu número, mas dois dias de festa dificilmente chegam perto disso.

O que a balança mostra no dia 26 é, em boa parte, água. O corpo guarda o carboidrato a mais como glicogênio, e o glicogênio vem junto com água, como descreve [este estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/). Essa água vai embora quando você volta a comer normalmente.

### Dia 26: de volta ao plano

- **Volte ao seu número de calorias e às refeições de sempre,** já no café da manhã. Nada de detox, de pular refeição ou de cortar mais para "compensar".
- **As sobras entram no plano.** A carne assada vira a proteína da marmita do dia seguinte. Panetone e doces, divida em porções e conte, em vez de acabar com tudo de uma vez.
- **Olhe a semana, não o dia.** Se for se pesar, compare com a semana seguinte, não com o dia 23.

Se você recebe o cardápio do Fitmeplan por e-mail, o dia 26 já chega com o cardápio do dia. Não precisa decidir nada.

### E o Ano Novo?

A mesma regra: aproveite o dia 31 e o dia 1º, e volte no dia 2. Os dias entre o Natal e o Réveillon são dias normais.

### Perguntas frequentes

**Quanto engorda uma ceia de Natal?** Em gordura, muito pouco. Para ganhar 1 kg você precisaria de cerca de 7.700 kcal acima do que gasta. A maior parte do que a balança mostra no dia seguinte é água.

**Devo comer menos antes do Natal para compensar?** Não precisa. Mantenha o seu número normal nos dias antes, aproveite os dois dias e depois volte a ele.

**Como voltar à dieta depois do Natal?** Volte no dia 26, com as refeições de sempre. Sem cortes extras para compensar: o que funciona é um plano que você consegue manter.

**Posso comer panetone fazendo dieta?** Pode. Uma fatia entra no seu número do dia como qualquer outra comida. O cuidado é não transformar o panetone em café da manhã até o fim de janeiro.

Para entender a base, leia o guia do [déficit calórico](/br/guias/deficit-calorico/). Para voltar no dia 26 com a semana pronta, use o [cardápio semanal para emagrecer](/br/guias/cardapio-para-emagrecer/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
];
