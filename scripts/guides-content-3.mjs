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

export const SPRINT_GUIDES = [
  {
    key: 'high-protein-breakfast',
    published: '2026-12-13', updated: '2026-12-13',
    sources: BREAKFAST_SOURCES,
    en: {
      slug: 'high-protein-breakfast',
      title: 'High protein breakfast ideas for weight loss (24 g+ protein) | FitMe',
      description: '6 high protein breakfasts with 24 g of protein or more, the calories in each, and the simple breakfast I ate every day while losing 12 kg.',
      h1: 'High protein breakfast: 6 ideas with 24 g of protein or more',
      faqHeading: 'Questions people ask', sourcesLabel: 'Sources',
      body: `A high protein breakfast that helps you lose weight does two things: it gives you real protein, and it fits inside your calories for the day. Below is the breakfast I ate almost every day while losing 12 kg, the 6 breakfasts in the FitMe plan, and the morning habits that quietly cost you calories.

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

### 6 high protein breakfasts from the FitMe plan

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

**How many calories should breakfast be?** It depends on your total. Mine was 250 to 400 kcal; the FitMe breakfasts are 410 to 570 kcal and get scaled to your calories in the plan.

For more foods to build meals from, see the [high protein low calorie foods list](/guides/high-protein-foods/). For the afternoon, see [low calorie snacks that keep you full](/guides/low-calorie-snacks/).

[[cta:Get my free meal plan]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'pequeno-almoco-saudavel',
      title: 'Pequeno-almoço saudável para emagrecer: 6 ideias com muita proteína | FitMe',
      description: 'Pequeno-almoço saudável para perder peso: 6 receitas com 24 g de proteína ou mais, calorias por dose e o pequeno-almoço simples que eu comia todos os dias.',
      h1: 'Pequeno-almoço saudável: 6 ideias com muita proteína',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Um pequeno-almoço saudável que ajuda a perder peso tem duas coisas: proteína a sério e calorias que cabem no teu dia. Em baixo está o pequeno-almoço que comi quase todos os dias enquanto perdia 12 kg, as 6 opções do plano FitMe e os erros que mais pesam de manhã.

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

### 6 pequenos-almoços do plano FitMe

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

**Quantas calorias deve ter o pequeno-almoço?** Depende do teu total. O meu ficava entre 250 e 400 kcal; as opções do FitMe ficam entre 410 e 570 kcal e são ajustadas às tuas calorias no plano.

Para mais alimentos com proteína, vê os [alimentos ricos em proteína](/pt/guias/alimentos-ricos-em-proteina/). Para o lanche, vê os [snacks saudáveis para emagrecer](/pt/guias/snacks-saudaveis-para-emagrecer/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é aconselhamento médico. Se tens algum problema de saúde, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a tua alimentação.*`,
    },
    br: {
      slug: 'cafe-da-manha-fit',
      title: 'Café da manhã fit: 6 ideias com 24 g de proteína ou mais | FitMe',
      description: 'Café da manhã fit para emagrecer: 6 receitas com 24 g de proteína ou mais, calorias por porção e o café da manhã simples que eu comia todo dia.',
      h1: 'Café da manhã fit: 6 ideias com muita proteína',
      faqHeading: 'Perguntas frequentes', sourcesLabel: 'Fontes',
      body: `Um café da manhã fit que ajuda a emagrecer tem duas coisas: proteína de verdade e calorias que cabem no seu dia. Abaixo está o café da manhã que eu comi quase todos os dias enquanto perdia 12 kg, as 6 opções do cardápio FitMe e os erros que mais pesam de manhã.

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

### 6 cafés da manhã fit do cardápio FitMe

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

**Quantas calorias deve ter o café da manhã?** Depende do seu total. O meu ficava entre 250 e 400 kcal; as opções do FitMe ficam entre 410 e 570 kcal e são ajustadas às suas calorias no plano.

Para mais alimentos com proteína, veja os [alimentos ricos em proteína](/br/guias/alimentos-ricos-em-proteina/). Para o lanche da tarde, veja os [lanches para emagrecer](/br/guias/lanches-para-emagrecer/).

[[cta:Quero o meu cardápio grátis]]

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
  {
    key: 'how-long-to-lose-10kg',
    published: '2026-12-13', updated: '2026-12-13',
    sources: TEN_KG_SOURCES,
    en: {
      slug: 'how-long-to-lose-10kg',
      title: 'How long does it take to lose 10 kg? An honest answer | FitMe',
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

The table uses the classic rule of about 7,700 kcal per kg of fat. It's a simplification: [diet studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) show weight doesn't come off in a straight line. As you get lighter you burn less, so loss slows down. The [FitMe calculator](/calorie-deficit-calculator/) allows for that and gives you your own date.

### Why the first month fools you

The scale drops fastest at the start, but a good part of that is water. Early in a diet your body uses up stored carbohydrate (glycogen) and the water held with it, as [this study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) describes. That was my experience too: the first month was the fastest, but it wasn't all fat.

So I didn't go by the scale alone. What really kept me going was the mirror. My trousers fitted better after two weeks, and by week four the change was clear.

### Why "10 kg in a month" doesn't add up

Losing 10 kg in 30 days means about 2.3 kg a week. By the same rule that needs a deficit of more than 2,500 kcal a day, which is more than many people eat in a whole day. And part of what comes off in the first month is water, which comes back.

FitMe never sets your calories below 1,200 a day for women or 1,500 for men. A pace you can keep beats a fast one you drop.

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

For the basics behind all this, read the [calorie deficit guide](/guides/calorie-deficit/).

[[cta:Get my free plan]]

*This guide is general information, not medical advice. If you have a health condition, are pregnant or are under 18, talk to a doctor before changing how you eat.*`,
    },
    pt: {
      slug: 'quanto-tempo-para-perder-10-kg',
      title: 'Quanto tempo demora a perder 10 kg? A resposta honesta | FitMe',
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

A tabela usa a regra clássica de cerca de 7700 kcal por kg de gordura. É uma simplificação: [estudos com dieta](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) mostram que o peso não desce em linha reta. À medida que ficas mais leve, gastas menos e a perda abranda. A [calculadora do FitMe](/pt/calculadora-defice-calorico/) já conta com isso e mostra a tua própria data.

### Porque é que o primeiro mês engana

No início a balança desce mais depressa, mas boa parte é água. No começo de uma dieta, o corpo perde reservas de hidratos (glicogénio) e a água que vem com elas, como descreve [este estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/). Comigo foi assim: o primeiro mês foi o mais rápido, mas não era tudo gordura.

Por isso não me guiava só pela balança. O que mais me motivava era o espelho. Ao fim de duas semanas as calças já assentavam melhor, e à quarta semana a diferença era clara.

### Porque é que "10 kg num mês" não bate certo

Perder 10 kg em 30 dias seria cerca de 2,3 kg por semana. Pela mesma regra, isso pede um défice de mais de 2500 kcal por dia, mais do que muita gente come num dia inteiro. Parte do que desce no primeiro mês é água, que volta.

O FitMe nunca põe as tuas calorias abaixo de 1200 por dia para mulheres ou 1500 para homens. Um ritmo que consegues manter vale mais do que um rápido que abandonas.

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

Para perceber a base de tudo, lê o guia do [défice calórico](/pt/guias/defice-calorico/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é aconselhamento médico. Se tens algum problema de saúde, estás grávida ou tens menos de 18 anos, fala com um médico antes de mudares a tua alimentação.*`,
    },
    br: {
      slug: 'como-perder-10kg',
      title: 'Como perder 10 kg: quanto tempo leva de verdade? | FitMe',
      description: 'Quanto tempo leva para perder 10 kg com saúde, por que "10 kg em 30 dias" não fecha a conta e como eu perdi 12 kg em cerca de 3 meses. Calcule a sua data.',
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

A tabela usa a regra clássica de cerca de 7.700 kcal por kg de gordura. É uma simplificação: [estudos com dieta](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/) mostram que o peso não cai em linha reta. Conforme você fica mais leve, gasta menos e a perda desacelera. A [calculadora do FitMe](/br/calculadora-deficit-calorico/) já leva isso em conta e mostra a sua própria data.

### Por que o primeiro mês engana

No começo a balança desce mais rápido, mas boa parte é água. No início de uma dieta, o corpo perde reservas de carboidrato (glicogênio) e a água que vem junto, como descreve [este estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3810417/). Comigo foi assim: o primeiro mês foi o mais rápido, mas não era tudo gordura.

Por isso eu não me guiava só pela balança. O que mais me motivava era o espelho. Em duas semanas a calça já servia melhor, e na quarta semana a diferença era clara.

### Por que "10 kg em 30 dias" não fecha a conta

Perder 10 kg em 30 dias seria cerca de 2,3 kg por semana. Pela mesma regra, isso pede um déficit de mais de 2.500 kcal por dia, mais do que muita gente come no dia inteiro. Uma parte do que cai no primeiro mês é água, que volta.

O FitMe nunca coloca as suas calorias abaixo de 1.200 por dia para mulheres ou 1.500 para homens. Um ritmo que você consegue manter vale mais do que um rápido que você abandona.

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

**Perder 1 kg por semana é seguro?** Está no limite de cima do que o NHS sugere. Muita gente vai melhor com 0,5 a 0,75 kg por semana, que é mais fácil de manter.

**Por que o emagrecimento desacelera?** Porque um corpo mais leve gasta menos calorias. Se você come sempre o mesmo, o déficit fica menor com o tempo.

**Preciso fazer exercício para perder 10 kg?** O que manda é o déficit. Para mim, andar 10 mil passos por dia ajudou muito, sem aumentar a fome.

Para entender a base de tudo, leia o guia do [déficit calórico](/br/guias/deficit-calorico/).

[[cta:Quero o meu plano grátis]]

*Este guia é informação geral, não é orientação médica. Se você tem algum problema de saúde, está grávida ou tem menos de 18 anos, fale com um médico antes de mudar a sua alimentação.*`,
    },
  },
];
