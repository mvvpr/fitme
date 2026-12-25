// Calorie deficit calculator pages: the homepage calculator (public/index.html) with its own title, start-screen heading
// and an explainer under the start screen. Built by scripts/build-recipes.mjs into /calorie-deficit-calculator/,
// /pt/calculadora-defice-calorico/ and /br/calculadora-deficit-calorico/. The calculator itself is never copied by hand:
// every build takes it fresh from index.html. Approved 13 Dec 2026 (option A: full calculator on the page).
// Body: plain HTML per language, written natively (never line-by-line translations). FAQ pairs also become FAQPage data.

const SRC = {
  mifflin: 'https://doi.org/10.1093/ajcn/51.2.241',
  nhs: 'https://www.nhs.uk/conditions/obesity/treatment/',
  nice: 'https://www.nice.org.uk/guidance/cg189/ifp/chapter/How-much-weight-should-you-lose',
};

export const CALC = {
  en: {
    path: '/calorie-deficit-calculator/',
    title: 'Calorie deficit calculator: daily calories, protein and your goal date | Fitmeplan',
    description: 'Free calorie deficit calculator. See your daily calories and protein, the date you’ll reach your goal weight, and get 7 days of high-protein meals at that number.',
    share: 'Your daily calories, protein and goal date, plus 7 days of meals at that number. Free, about 1 minute.',
    h1: 'Calorie deficit calculator',
    lede: 'Your daily calories and protein, the date you’ll reach your goal weight, and 7 days of meals at that number.',
    appName: 'Fitmeplan calorie deficit calculator',
    body: `<h2>How the calculator works</h2>
<ol>
<li><b>Basal calories.</b> What your body burns at complete rest, worked out from your sex, age, height and weight with the <a href="${SRC.mifflin}" rel="noopener">Mifflin-St Jeor equation</a>.</li>
<li><b>Maintenance.</b> Your basal calories times your activity level. Eat this much and your weight stays the same.</li>
<li><b>Your deficit.</b> Sized to your weight and age: about 0.4 to 0.75% of your body weight a week. Your daily calories never go below 1,200 for women or 1,500 for men.</li>
</ol>
<h2>What you get that most calculators don’t give you</h2>
<ul>
<li><b>Your goal date, with the slowdown built in.</b> As you get lighter you burn less, so the last kilos take longer. The date allows for that.</li>
<li><b>Your protein target:</b> 1.5 g per kg of your goal weight, to keep muscle and keep hunger down.</li>
<li><b>A week of meals at your number,</b> with recipes and a shopping list, and a daily meal-plan email if you want one.</li>
</ul>
<h2>A real example</h2>
<p>I built Fitmeplan after losing 12 kg, from 94 to 82 kg in about three months. I thought calories mattered less because I trained, until I realised I sat at a desk eight hours a day. Eating to a number, weighing my food for a few weeks and walking 10,000 steps a day is what moved the scale. My trousers fitted better after two weeks, and by week four the change was clear.</p>
<p>That was about 1 kg a week, the top of the 0.5 to 1 kg a week the <a href="${SRC.nhs}" rel="noopener">NHS suggests</a>. Fitmeplan’s recommended pace is a little gentler, because a pace you can keep beats a fast one you drop.</p>`,
    faqHeading: 'Questions people ask',
    faq: [
      ['How big should my calorie deficit be?', 'Big enough to lose about 0.5 to 1 kg a week, as the NHS and NICE suggest. Fitmeplan recommends a pace for your weight and age, which for many people means eating about 400 to 750 kcal a day less than maintenance. You can pick slower or faster.'],
      ['How accurate is a calorie deficit calculator?', 'Every formula is an estimate: two people of the same size can burn a few hundred calories a day more or less. Follow your number for 3 to 4 weeks and judge the average change, not a single weigh-in. If nothing has moved, recalculate with a lower activity level.'],
      ['How long will it take to lose 10 kg?', 'At 0.5 kg a week, about 20 weeks. At 1 kg a week, about 10. Weight loss slows a little as you get lighter, so the calculator gives you your own date.'],
      ['What is the lowest number of calories I should eat?', 'Fitmeplan never sets your daily calories below 1,200 for women or 1,500 for men. Below that it gets hard to eat enough protein and nutrients, and hard to keep going.'],
      ['Do I need to count calories forever?', 'No. I weighed my food for a few weeks, until I knew what my portions looked like. After that, a plan of meals I repeat did most of the work.'],
    ],
    sourcesLabel: 'Sources',
    sources: [['Mifflin et al. (1990), A new predictive equation for resting energy expenditure in healthy individuals, American Journal of Clinical Nutrition', SRC.mifflin], ['NHS: obesity treatment', SRC.nhs], ['NICE: how much weight should you lose?', SRC.nice]],
  },
  pt: {
    path: '/pt/calculadora-defice-calorico/',
    title: 'Calculadora de défice calórico: calorias, proteína e a data do teu objetivo | Fitmeplan',
    description: 'Calculadora de défice calórico grátis. Vê as tuas calorias e proteína diárias, a data em que chegas ao teu peso objetivo e recebe 7 dias de refeições ricas em proteína.',
    share: 'As tuas calorias, proteína e a data do teu objetivo, com 7 dias de refeições nesse número. Grátis, em cerca de 1 minuto.',
    h1: 'Calculadora de défice calórico',
    lede: 'As tuas calorias e proteína diárias, a data em que chegas ao teu peso e 7 dias de refeições nesse número.',
    appName: 'Calculadora de défice calórico Fitmeplan',
    body: `<h2>Como funciona a calculadora</h2>
<ol>
<li><b>Calorias basais.</b> O que o teu corpo gasta em repouso total, calculado a partir do sexo, idade, altura e peso com a <a href="${SRC.mifflin}" rel="noopener">equação de Mifflin-St Jeor</a>.</li>
<li><b>Manutenção.</b> As calorias basais multiplicadas pelo teu nível de atividade. Se comeres isto, o teu peso mantém-se.</li>
<li><b>O teu défice.</b> Ajustado ao teu peso e idade: cerca de 0,4 a 0,75% do teu peso por semana. As calorias diárias nunca descem abaixo de 1200 para mulheres ou 1500 para homens.</li>
</ol>
<h2>O que recebes e a maioria das calculadoras não dá</h2>
<ul>
<li><b>A data do teu objetivo, já a contar com o abrandamento.</b> À medida que ficas mais leve gastas menos, por isso os últimos quilos demoram mais. A data tem isso em conta.</li>
<li><b>A tua meta de proteína:</b> 1,5 g por kg do teu peso objetivo, para manter músculo e controlar a fome.</li>
<li><b>Uma semana de refeições no teu número,</b> com receitas e lista de compras, e um email diário com o plano, se quiseres.</li>
</ul>
<h2>Um exemplo real</h2>
<p>Criei o Fitmeplan depois de perder 12 kg, dos 94 para os 82 kg, em cerca de três meses. Achava que as calorias importavam menos porque treinava, até perceber que passava oito horas por dia sentado a uma secretária. O que fez a balança mexer foi comer até um número, pesar a comida durante algumas semanas e andar 10 000 passos por dia. Ao fim de duas semanas as calças já assentavam melhor, e à quarta semana a diferença era clara.</p>
<p>Foi cerca de 1 kg por semana, o máximo dos 0,5 a 1 kg por semana que o <a href="${SRC.nhs}" rel="noopener">serviço de saúde britânico (NHS)</a> sugere. O ritmo recomendado do Fitmeplan é um pouco mais suave, porque um ritmo que consegues manter vale mais do que um rápido que abandonas.</p>`,
    faqHeading: 'Perguntas frequentes',
    faq: [
      ['Qual deve ser o tamanho do meu défice calórico?', 'O suficiente para perderes cerca de 0,5 a 1 kg por semana, como sugerem o NHS e o NICE. O Fitmeplan recomenda um ritmo para o teu peso e idade, o que para muitas pessoas significa comer cerca de 400 a 750 kcal por dia abaixo da manutenção. Podes escolher um ritmo mais lento ou mais rápido.'],
      ['Uma calculadora de défice calórico é precisa?', 'Qualquer fórmula é uma estimativa: duas pessoas do mesmo tamanho podem gastar umas centenas de calorias a mais ou a menos por dia. Segue o teu número durante 3 a 4 semanas e avalia a média, não uma única pesagem. Se nada mudar, recalcula com um nível de atividade mais baixo.'],
      ['Quanto tempo demoro a perder 10 kg?', 'A 0,5 kg por semana, cerca de 20 semanas. A 1 kg por semana, cerca de 10. A perda abranda um pouco à medida que ficas mais leve, por isso a calculadora dá-te a tua própria data.'],
      ['Qual é o mínimo de calorias que devo comer?', 'O Fitmeplan nunca põe as tuas calorias diárias abaixo de 1200 para mulheres ou 1500 para homens. Abaixo disso é difícil comer proteína e nutrientes suficientes, e difícil aguentar.'],
      ['Tenho de contar calorias para sempre?', 'Não. Pesei a comida durante algumas semanas, até saber como eram as minhas doses. Depois disso, um plano de refeições que repito fez quase todo o trabalho.'],
    ],
    sourcesLabel: 'Fontes',
    sources: [['Mifflin et al. (1990), A new predictive equation for resting energy expenditure in healthy individuals, American Journal of Clinical Nutrition', SRC.mifflin], ['NHS: tratamento da obesidade (em inglês)', SRC.nhs], ['NICE: quanto peso deves perder? (em inglês)', SRC.nice]],
  },
  br: {
    path: '/br/calculadora-deficit-calorico/',
    title: 'Calculadora de déficit calórico: calorias, proteína e a data da sua meta | Fitmeplan',
    description: 'Calculadora de déficit calórico grátis. Veja suas calorias e proteína por dia, a data em que você chega ao seu peso e receba receitas para 7 dias, ricas em proteína.',
    share: 'Suas calorias, proteína e a data da sua meta, com receitas para 7 dias na sua medida. Grátis, em cerca de 1 minuto.',
    h1: 'Calculadora de déficit calórico',
    lede: 'Suas calorias e proteína por dia, a data em que você chega ao seu peso e receitas para 7 dias na sua medida.',
    appName: 'Calculadora de déficit calórico Fitmeplan',
    body: `<h2>Como a calculadora funciona</h2>
<ol>
<li><b>Calorias basais.</b> O que o seu corpo gasta em repouso total, calculado a partir de sexo, idade, altura e peso com a <a href="${SRC.mifflin}" rel="noopener">equação de Mifflin-St Jeor</a>.</li>
<li><b>Manutenção.</b> As calorias basais vezes o seu nível de atividade. Comendo isso, o seu peso fica igual.</li>
<li><b>O seu déficit.</b> Ajustado ao seu peso e à sua idade: cerca de 0,4 a 0,75% do seu peso por semana. As calorias do dia nunca ficam abaixo de 1.200 para mulheres ou 1.500 para homens.</li>
</ol>
<h2>O que você recebe e a maioria das calculadoras não dá</h2>
<ul>
<li><b>A data da sua meta, já contando com a desaceleração.</b> Conforme você fica mais leve, gasta menos, e os últimos quilos demoram mais. A data já leva isso em conta.</li>
<li><b>Sua meta de proteína:</b> 1,5 g por kg do seu peso-meta, para manter músculo e segurar a fome.</li>
<li><b>Receitas para 7 dias na sua medida,</b> com lista de compras, e um e-mail diário com as receitas do dia, se você quiser.</li>
</ul>
<h2>Um exemplo real</h2>
<p>Criei o Fitmeplan depois de perder 12 kg, de 94 para 82 kg, em cerca de três meses. Eu achava que caloria importava menos porque treinava, até perceber que passava oito horas por dia sentado na frente do computador. O que fez a balança mexer foi comer dentro de um número, pesar a comida por algumas semanas e andar 10 mil passos por dia. Em duas semanas a calça já servia melhor, e na quarta semana a diferença era clara.</p>
<p>Foi cerca de 1 kg por semana, o máximo do 0,5 a 1 kg por semana que o <a href="${SRC.nhs}" rel="noopener">serviço de saúde britânico (NHS)</a> sugere. O ritmo recomendado do Fitmeplan é um pouco mais leve, porque um ritmo que você consegue manter vale mais do que um rápido que você abandona.</p>`,
    faqHeading: 'Perguntas frequentes',
    faq: [
      ['De quanto deve ser o meu déficit calórico?', 'O suficiente para perder cerca de 0,5 a 1 kg por semana, como sugerem o NHS e o NICE. O Fitmeplan recomenda um ritmo para o seu peso e a sua idade, o que para muita gente significa comer cerca de 400 a 750 kcal por dia a menos do que a manutenção. Dá para escolher um ritmo mais lento ou mais rápido.'],
      ['Calculadora de déficit calórico é precisa?', 'Toda fórmula é uma estimativa: duas pessoas do mesmo tamanho podem gastar algumas centenas de calorias a mais ou a menos por dia. Siga o seu número por 3 a 4 semanas e olhe a média, não uma pesagem só. Se nada mudou, refaça o cálculo com um nível de atividade menor.'],
      ['Quanto tempo leva para perder 10 kg?', 'A 0,5 kg por semana, cerca de 20 semanas. A 1 kg por semana, cerca de 10. A perda desacelera um pouco conforme você fica mais leve, por isso a calculadora mostra a sua própria data.'],
      ['Qual é o mínimo de calorias que devo comer?', 'O Fitmeplan nunca coloca as suas calorias do dia abaixo de 1.200 para mulheres ou 1.500 para homens. Abaixo disso fica difícil comer proteína e nutrientes suficientes, e difícil manter.'],
      ['Preciso contar calorias para sempre?', 'Não. Eu pesei a comida por algumas semanas, até saber como eram as minhas porções. Depois disso, as receitas que eu repito fizeram quase todo o trabalho.'],
    ],
    sourcesLabel: 'Fontes',
    sources: [['Mifflin et al. (1990), A new predictive equation for resting energy expenditure in healthy individuals, American Journal of Clinical Nutrition', SRC.mifflin], ['NHS: tratamento da obesidade (em inglês)', SRC.nhs], ['NICE: quanto peso perder? (em inglês)', SRC.nice]],
  },
};
