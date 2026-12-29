export interface ShoeHotspot {
  id: 'cushion' | 'drop' | 'mesh' | 'outsole';
  title: string;
  subtitle: string;
  badge: string;
  x: number;
  y: number;
  description: string;
  whyItMatters: string;
  beginnerAdvice: string;
}

export const SHOE_HOTSPOTS: ShoeHotspot[] = [
  {
    id: 'mesh',
    title: 'Үстіңгі тор (Engineered Mesh)',
    subtitle: 'Вентиляция және табанды бекіту',
    badge: 'Ауа айналымы',
    x: 56,
    y: 34,
    description:
      'Заманауи кроссовканың үсті жіксіз тоқылған ауа өткізгіш тордан жасалады. Ол жүгіру кезінде қызған аяқты салқындатып, терді буландырады.',
    whyItMatters:
      'Сапасыз немесе қалың былғары/дерматин үстіңгі бөлік аяқты булап жібереді — дымқыл тері бірден суланып, қажалады (мозоль шығады).',
    beginnerAdvice:
      'Ортаңғы бөлігі (бау тағылатын тұсы) табанды нық ұстайтын, ал бақай тұсы еркін қозғалатындай кеңдеу торлы модель таңдаңыз.',
  },
  {
    id: 'drop',
    title: 'Дроп (Өкше мен басының айырмашылығы)',
    subtitle: 'Өкше биіктігі минус табанның алдыңғы биіктігі (мм)',
    badge: 'Оңтайлысы: 8–10 мм',
    x: 24,
    y: 56,
    description:
      'Мысалы, кроссовканың өкше тұсындағы қалыңдығы 36 мм, ал бақай тұсы 28 мм болса — оның дропы 8 мм деген сөз.',
    whyItMatters:
      'Жоғарылау дроп (8–10 мм) ахилл сіңірі мен балтыр бұлшықетіне түсетін жүктемені азайтады. Төмен дроп (0–4 мм) балтыр мен табаннан үлкен дайындықты талап етеді.',
    beginnerAdvice:
      'Жаңадан бастаушыларға 8–10 мм классикалық дроп ең қауіпсіз әрі ыңғайлы таңдау болып саналады.',
  },
  {
    id: 'cushion',
    title: 'Амортизация (Ортаңғы табан / Пена)',
    subtitle: 'Соққыны жұтатын технологиялық көбік қабаты',
    badge: 'Буын қорғанысы',
    x: 47,
    y: 67,
    description:
      'Кроссовканың «жүрегі» — EVA, TPU немесе PEBA негізіндегі серпімді пена. Ол жерге қонғандағы соққы толқынын жұмсартып, келесі қадамға серпін береді.',
    whyItMatters:
      'Жүгіріс кезінде әр қадам сайын табанға өз салмағыңыздан 2.5–3 есе ауыр күш түседі. Жақсы амортизация тізе, жамбас және бел омыртқаны шаршаудан қорғайды.',
    beginnerAdvice:
      'Алғашқы жұп ретінде орташа немесе жоғары амортизациясы бар, бірақ аяқ «батып» кетпейтін тұрақты пеналы модель алыңыз.',
  },
  {
    id: 'outsole',
    title: 'Протектор (Сыртқы табан өрнегі)',
    subtitle: 'Жермен ілінісу және тозуға төзімділік',
    badge: 'Тұрақты ілінісу',
    x: 72,
    y: 80,
    description:
      'Табанның ең астыңғы резеңке қабаты. Асфальт кроссовкасында ол тегіс әрі жалпақ болады, ал тау/қар (трейл) кроссовкасында 4–6 мм тістері (шипы) болады.',
    whyItMatters:
      'Дұрыс протектор дымқыл асфальтта, саябақ жолында немесе қысқы қарда тайып жығылудан сақтайды және пенаның тез желініп кетпеуін қамтамасыз етеді.',
    beginnerAdvice:
      'Қала мен саябаққа — тегіс жол протекторын, ал тау соқпағы мен қысқы тапталған қарға — тісті трейл протекторын таңдаңыз.',
  },
];

export interface QuizQuestion {
  id: 'surface' | 'goal' | 'profile' | 'budget';
  question: string;
  options: {
    value: string;
    label: string;
    hint: string;
  }[];
}

export const SHOE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'surface',
    question: '1. Көбіне қандай жерде жүгіруді жоспарлайсыз?',
    options: [
      {
        value: 'asphalt',
        label: 'Асфальт, тротуар және стадион',
        hint: 'Қатты қалалық жабын — жұмсақ амортизация маңызды',
      },
      {
        value: 'park',
        label: 'Саябақ жолдары мен жеңіл топырақ',
        hint: 'Аралас қалалық және табиғи тегіс соқпақтар',
      },
      {
        value: 'trail',
        label: 'Тау соқпағы, орман немесе қысқы қар',
        hint: 'Тас, балшық, қар мен еңіс-өрлер',
      },
    ],
  },
  {
    id: 'goal',
    question: '2. Қазіргі басты мақсатыңыз қандай?',
    options: [
      {
        value: 'health',
        label: 'Денсаулық пен сергектік үшін жайлы жүгіру',
        hint: 'Аптасына 2–3 рет асықпай, ләззат алып жүгіру',
      },
      {
        value: 'first5k',
        label: 'Тұрақты жаттығып, алғашқы 5–10 км жарысқа шығу',
        hint: 'Жүйелі дайындыққа арналған сенімді жұмыс кроссовкасы',
      },
      {
        value: 'speed',
        label: 'Қарқынды қосу, интервалдар мен жылдамдық',
        hint: 'Жеңіл салмақ пен серпінді қайтарым керек',
      },
    ],
  },
  {
    id: 'profile',
    question: '3. Тәжірибеңіз бен дене салмағыңыз туралы:',
    options: [
      {
        value: 'beginner',
        label: 'Жаңадан бастаушымын (орташа дене салмағы)',
        hint: 'Тұрақтылық пен жайлылық теңгерімі қажет',
      },
      {
        value: 'heavy',
        label: 'Дене салмағым жоғарылау немесе буынға барынша жұмсақтық керек',
        hint: 'Тізе мен белді қорғайтын қалың пена басымдықта',
      },
      {
        value: 'experienced',
        label: 'Бұрыннан спортпен айналысамын, жеңілдік ұнайды',
        hint: 'Серпімді әрі жинақы табан ұнайды',
      },
    ],
  },
  {
    id: 'budget',
    question: '4. Қарастырып отырған бюджет сегменті:',
    options: [
      {
        value: 'entry',
        label: 'Бастапқы тиімді бюджет (35 000 – 55 000 ₸)',
        hint: 'Белгілі брендтердің базалық жаттығу модельдері',
      },
      {
        value: 'mid',
        label: 'Орташа «алтын орта» (55 000 – 85 000 ₸)',
        hint: 'Ең танымал әрі ұзақ шыдайтын флагмандық тренажерлер',
      },
      {
        value: 'premium',
        label: 'Премиум сегмент (85 000 ₸ жоғары)',
        hint: 'Ең заманауи жеңіл пена мен максималды жайлылық',
      },
    ],
  },
];

export interface ShoeRecommendation {
  typeKey: 'daily' | 'max_cushion' | 'trail' | 'tempo';
  title: string;
  categoryBadge: string;
  idealFor: string;
  description: string;
  specs: {
    drop: string;
    cushion: string;
    protector: string;
    resource: string;
  };
  whatToLookFor: string[];
  examplesByBudget: Record<'entry' | 'mid' | 'premium', string>;
}

export const SHOE_RECOMMENDATIONS: Record<ShoeRecommendation['typeKey'], ShoeRecommendation> = {
  daily: {
    typeKey: 'daily',
    title: 'Күнделікті жаттығуға арналған әмбебап кроссовка (Daily Trainer)',
    categoryBadge: 'Ең үздік алғашқы таңдау',
    idealFor: 'Асфальт пен саябақтағы тұрақты жаттығулар, алғашқы 5–10 км және лонг ран',
    description:
      'Бұл — кез келген жүгірушінің негізгі «жұмыс тұлпары». Ол жұмсақ амортизацияны, өкшенің жақсы тұрақтылығын және 600–800 шақырымға шыдайтын мықты табанды біріктіреді.',
    specs: {
      drop: '8–10 мм',
      cushion: 'Орташадан жоғары (теңгерімді)',
      protector: 'Асфальт пен саябақ жолына арналған тозуға төзімді резеңке',
      resource: '650–800 км',
    },
    whatToLookFor: [
      'Бейтарап пронацияға (Neutral) арналған тұрақты платформа',
      'Дем алатын Engineered Mesh үстіңгі торы және жұмсақ өкше жағасы',
      'Тым тар емес алдыңғы бөлік (бақайлар еркін жазылуы керек)',
    ],
    examplesByBudget: {
      entry: 'Мысал бағыттар: ASICS Gel-Pulse / Nike Downshifter немесе Winflo / Adidas Duramo Speed',
      mid: 'Мысал бағыттар: Nike Pegasus / ASICS Novablast немесе Cumulus / Brooks Ghost / New Balance 880',
      premium: 'Мысал бағыттар: ASICS Superblast / Saucony Triumph / New Balance 1080',
    },
  },
  max_cushion: {
    typeKey: 'max_cushion',
    title: 'Максималды амортизациясы бар кроссовка (Max Cushion)',
    categoryBadge: 'Буындарға максималды қорғаныс',
    idealFor: 'Қатты асфальт, жоғарылау дене салмағы немесе барынша жұмсақ, жайлы қалпына келу жүгірістері',
    description:
      'Қалың әрі кең пена платформасы бар кроссовка соққы жүктемесін барынша жұтады. Тізе мен белге түсетін салмақты азайтып, ұзақ жайлы жүгірісте аяқты шаршатпайды.',
    specs: {
      drop: '6–10 мм',
      cushion: 'Максималды (қалың пена қабаты)',
      protector: 'Кең табан базасы бар қалалық протектор',
      resource: '600–750 км',
    },
    whatToLookFor: [
      'Табаны тек жұмсақ қана емес, жанына қарай кеңейген тұрақты болуы тиіс',
      'Өкше тостағаны (пяodочный стакан) тобықты нық ұстауы маңызды',
      'Жеңіл иілуді жеңілдететін алдыңғы рокер (қайықша) пішіні',
    ],
    examplesByBudget: {
      entry: 'Мысал бағыттар: Adidas Response Super / ASICS Gel-Excite / Puma Magnify бастапқы сериялары',
      mid: 'Мысал бағыттар: Hoka Clifton / New Balance More немесе 1080 / Brooks Glycerin',
      premium: 'Мысал бағыттар: ASICS Gel-Nimbus / Hoka Bondi / Nike Invincible',
    },
  },
  trail: {
    typeKey: 'trail',
    title: 'Трейл кроссовкасы (Trail Running)',
    categoryBadge: 'Тау, топырақ және қысқы қар',
    idealFor: 'Тау соқпақтары, тасты жолдар, орман және қысқы тапталған қар үстіндегі жүгіріс',
    description:
      'Терең тісті протекторы, бақайды тастан қорғайтын күшейтілген тұмсығы (бампері) және тығыз матасы бар жол талғамайтын кроссовка. Тайғақ бетте сенімді ұстайды.',
    specs: {
      drop: '6–8 мм',
      cushion: 'Орташа, жер бедерін сезіндіретін тұрақты пена',
      protector: '3.5–5 мм тістері бар жабысқақ резеңке',
      resource: '600–800 км',
    },
    whatToLookFor: [
      'Құрғақ тау мен саябаққа — мембранасыз дем алатын трейл, ал қысқы сулы қарға — Gore-Tex мембранасы',
      'Тұмсық бөлігіндегі резеңке қорғаныс (тас пен тамырға соғылғанда саусақты сақтайды)',
      'Тобықтың қайырылып кетуіне жол бермейтін төмендеу әрі нық отырыс',
    ],
    examplesByBudget: {
      entry: 'Мысал бағыттар: ASICS Gel-Sonoma / Adidas Terrex Tracefinder / Nike Juniper Trail',
      mid: 'Мысал бағыттар: Salomon Sense Ride / Nike Pegasus Trail / ASICS Trabuco / Brooks Cascadia',
      premium: 'Мысал бағыттар: Hoka Speedgoat / Salomon Genesis / Nike Zegama',
    },
  },
  tempo: {
    typeKey: 'tempo',
    title: 'Жеңіл серпінді жаттығу кроссовкасы (Темповик / Speed Trainer)',
    categoryBadge: 'Жеңілдік пен қарқын',
    idealFor: 'Темптік жаттығулар, интервалдар, фартлек және 5–10 км жылдам жүгірістер',
    description:
      'Күнделікті кроссовкадан әлдеқайда жеңіл әрі энергия қайтарымы жоғары модель. Карбонсыз (немесе иілгіш нейлон пластиналы) заманауи серпімді пенасы жылдамдықты оңай ұстауға көмектеседі.',
    specs: {
      drop: '6–8 мм',
      cushion: 'Серпінді, жылдам қайтарымды жеңіл пена',
      protector: 'Асфальт пен стадионға арналған жеңілдетілген резеңке',
      resource: '500–650 км',
    },
    whatToLookFor: [
      'Күнделікті баяу жүгірістерге де жарайтын әмбебап «супер-тренер» форматын таңдаған тиімді',
      'Қатты карбон пластинадан гөрі серпімді PEBA/ТPU пенасы бар модель балтырға қауіпсізірек',
      'Ортаңғы табан мен өкшенің тар болып қыспауын тексеріңіз',
    ],
    examplesByBudget: {
      entry: 'Мысал бағыттар: Adidas Duramo Speed / Puma Liberate Nitro / ASICS Noosa не Evoride',
      mid: 'Мысал бағыттар: Saucony Endorphin Speed / Adidas Boston / Hoka Mach / Puma Deviate Nitro',
      premium: 'Мысал бағыттар: ASICS Superblast / New Balance FuelCell SuperComp Trainer / Nike Zoom Fly',
    },
  },
};

export function evaluateShoeQuiz(answers: Record<string, string>): {
  recommendation: ShoeRecommendation;
  budgetKey: 'entry' | 'mid' | 'premium';
} {
  const budgetKey = (answers.budget as 'entry' | 'mid' | 'premium') || 'mid';

  if (answers.surface === 'trail') {
    return { recommendation: SHOE_RECOMMENDATIONS.trail, budgetKey };
  }

  if (answers.profile === 'heavy') {
    return { recommendation: SHOE_RECOMMENDATIONS.max_cushion, budgetKey };
  }

  if (answers.goal === 'speed' && answers.profile === 'experienced') {
    return { recommendation: SHOE_RECOMMENDATIONS.tempo, budgetKey };
  }

  if (answers.goal === 'health' && answers.surface === 'asphalt' && budgetKey === 'premium') {
    return { recommendation: SHOE_RECOMMENDATIONS.max_cushion, budgetKey };
  }

  return { recommendation: SHOE_RECOMMENDATIONS.daily, budgetKey };
}
