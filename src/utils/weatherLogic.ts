export type WeatherCondition = 'clear' | 'wind' | 'rain' | 'snow';
export type WorkoutIntensity = 'easy' | 'intense';

export interface LayerRecommendation {
  id: string;
  zone: string;
  subZone?: string;
  item: string;
  reason: string;
  active: boolean;
  iconType: 'head' | 'base' | 'mid' | 'outer' | 'hands' | 'legs' | 'socks';
  highlight?: boolean;
}

export interface OutfitResult {
  feelsLikeRunning: number;
  baseRuleTemp: number;
  conditionLabel: string;
  summaryBadge: string;
  summaryTip: string;
  warningTip?: string;
  layers: LayerRecommendation[];
}

export function calculateRunningOutfit(
  tempC: number,
  condition: WeatherCondition,
  intensity: WorkoutIntensity
): OutfitResult {
  // Base +10°C rule for running
  const baseRuleTemp = tempC + 10;

  // Modifiers for wind, precipitation, and workout intensity
  let modifier = 0;
  if (condition === 'wind') modifier -= 4;
  if (condition === 'rain') modifier -= 3;
  if (condition === 'snow') modifier -= 3;
  if (intensity === 'intense') modifier += 3;

  const eff = baseRuleTemp + modifier;

  const conditionLabels: Record<WeatherCondition, string> = {
    clear: 'Ашық ауа райы',
    wind: 'Желді',
    rain: 'Жаңбырлы',
    snow: 'Қарлы',
  };

  // Determine layers based on actual temp, effective running temp, and conditions
  let headItem = 'Жеңіл жүгіру кепкасы немесе күннен қорғайтын көзілдірік';
  let headReason = 'Күн сәулесінен қорғайды және маңдайдағы терді көзге жібермейді.';

  if (tempC <= -10) {
    headItem = 'Жылы флис бас киім + мойын мен бетке арналған бафф';
    headReason = 'Аязда жылудың 30%-ға жуығы бас пен мойын арқылы шығады, бафф суық ауаны жылытып жұтуға көмектеседі.';
  } else if (tempC <= 2) {
    headItem = 'Жұқа спорттық бас киім (бини) + жеңіл бафф';
    headReason = 'Құлақ пен мойынды суық желден қорғайды, бірақ басты шамадан тыс терлетпейді.';
  } else if (tempC <= 9) {
    headItem = condition === 'wind' || condition === 'rain'
      ? 'Құлақты жабатын спорттық жолақ (повязка) немесе козырегі бар кепка'
      : 'Жеңіл бафф немесе құлаққа арналған жолақ (қалауыңызша)';
    headReason = condition === 'rain'
      ? 'Кепканың козырегі жаңбыр тамшыларын бет пен көзден қағады.'
      : 'Салқын самалдан құлақты қорғайды, артық ысып кетуге жол бермейді.';
  } else if (condition === 'rain') {
    headItem = 'Су жұқтырмайтын козырегі бар жүгіру кепкасы';
    headReason = 'Жаңбыр тамшылары көзге түспейді, көру аймағы ашық қалады.';
  }

  // Upper Base Layer
  let baseItem = 'Өте жеңіл синтетикалық майка немесе жұқа футболка';
  let baseReason = 'Терді тері бетінен бірден сыртқа шығарады. Мақта (х/б) кимеңіз — ол су болып, денені қажап тастайды.';

  if (eff <= 2) {
    baseItem = 'Ұзын жеңді жылы термоішкиім (синтетика немесе меринос жүні)';
    baseReason = 'Денеге тығыз жабысып, ылғалды іште ұстамай келесі қабатқа өткізеді және жылуды сақтайды.';
  } else if (eff <= 13) {
    baseItem = 'Ұзын жеңді спорттық лонгслив';
    baseReason = 'Дене қызғанша жайлы жылу береді әрі қолды салқын ауадан қорғайды.';
  } else if (eff <= 22) {
    baseItem = 'Қысқа жеңді техникалық жүгіру футболкасы';
    baseReason = 'Оңтайлы желдету мен ылғал шығару балансын қамтамасыз етеді.';
  }

  // Upper Mid Layer
  const needMidLayer = tempC <= -3 && !(intensity === 'intense' && tempC > -7 && condition === 'clear');
  const midItem = needMidLayer
    ? tempC <= -13
      ? 'Қалыңдау флис кофта немесе жылытылған жүгіру жилеті'
      : 'Жұқа спорттық флис (екінші қабат)'
    : 'Қажет емес (артық қабат)';
  const midReason = needMidLayer
    ? 'Базалық қабат пен ветровканың ортасында жылы ауа қабатын ұстап тұрады.'
    : 'Жүгіріс кезінде дене өздігінен қызады — ортаңғы қабат кисеңіз, 10 минуттан соң қатты терлеп, тоңып қаласыз.';

  // Upper Outer Layer
  const needOuterLayer =
    tempC <= 5 ||
    condition === 'rain' ||
    condition === 'snow' ||
    (condition === 'wind' && tempC <= 14);

  let outerItem = 'Қажет емес';
  let outerReason = 'Ауа еркін айналуы үшін тек бір үстіңгі қабат жеткілікті.';

  if (needOuterLayer) {
    if (condition === 'rain') {
      outerItem = tempC >= 16
        ? 'Өте жеңіл желдеткіші бар дождевик-ветровка (DWR жабынымен)'
        : 'Су мен жел өткізбейтін мембраналық жүгіру курткасы';
      outerReason = 'Жаңбырдан қорғайды, бірақ қолтық немесе арқадағы желдеткіш саңылаулары буды сыртқа шығарады.';
    } else if (tempC <= -8 || condition === 'snow') {
      outerItem = 'Алды жел өткізбейтін (Windstopper), арқасы дем алатын қысқы куртка';
      outerReason = 'Кеудені қар мен суық желден қорғайды, ал арқадағы эластик мата артық буды шығарады.';
    } else {
      outerItem = 'Жеңіл жүгіру ветровкасы';
      outerReason = 'Суық желдің денені үрлеп тастауына жол бермейді. Ысып кетсеңіз, беліңізге байлай салуға оңай.';
    }
  }

  // Hands
  const needGloves = tempC <= 6 || (tempC <= 9 && condition === 'wind');
  let handsItem = 'Қолғап қажет емес';
  let handsReason = 'Қан айналымы жеткілікті, алақан ашық болғаны дене терморегуляциясына жақсы.';

  if (needGloves) {
    if (tempC <= -10) {
      handsItem = 'Жылы қысқы жүгіру қолғабы немесе жел өткізбейтін варежка';
      handsReason = 'Қатты аязда саусақ ұштары ең бірінші тоңады; варежка саусақтардың бір-бірін жылытуына көмектеседі.';
    } else {
      handsItem = 'Жұқа сенсорлы спорттық қолғап';
      handsReason = 'Алғашқы 15 минутта саусақты суықтан қорғайды, қызған соң қалтаға салып қоюға болады.';
    }
  }

  // Legs
  let legsItem = 'Жеңіл жүгіру шортысы';
  let legsReason = 'Аяқ бұлшықеттері жүгіргенде ең көп жылу бөледі, сондықтан еркін қозғалыс пен салқындату маңызды.';

  if (tempC <= -12) {
    legsItem = 'Жылытылған қысқы тайтсы + үстінен жел өткізбейтін шорты немесе шалбар';
    legsReason = 'Тізе буындары мен жамбас бұлшықеттерін аяз бен қарсы желден сенімді қорғайды.';
  } else if (tempC <= -2) {
    legsItem = 'Іші микрофлисті жылытылған тайтсы (немесе жүгіру шалбары)';
    legsReason = 'Суықта сіңірлер мен тізені жылы ұстап, созылу жарақатының алдын алады.';
  } else if (tempC <= 8) {
    legsItem = intensity === 'intense' && tempC >= 5
      ? 'Шорты немесе жеңіл 3/4 тайтсы'
      : 'Жұқа ұзын тайтсы немесе жеңіл жүгіру шалбары';
    legsReason = 'Салқын ауада бұлшықеттердің тез қызуына көмектеседі және қозғалысты шектемейді.';
  }

  // Socks & Footwear hint
  let socksItem = 'Жұқа синтетикалық жүгіру шұлығы (тобықтан сәл жоғары)';
  let socksReason = 'Табанды қажалудан (мозоль) сақтайды және ылғалды тез кептіреді.';

  if (tempC <= -5 || condition === 'snow') {
    socksItem = 'Меринос жүні қосылған биік спорттық шұлық + терең протекторлы кроссовка';
    socksReason = 'Ахілл сіңірін суықтан жауып тұрады; меринос жүні тіпті ылғалданса да жылуын жоғалтпайды.';
  } else if (condition === 'rain') {
    socksItem = 'Жіксіз синтетикалық шұлық + суда таймайтын табаны бар кроссовка';
    socksReason = 'Жұқа синтетика су жинамайды және дымқыл күйде де аяқты қажамайды.';
  } else if (tempC <= 7) {
    socksItem = 'Орташа тығыздықтағы биіктеу жүгіру шұлығы';
    socksReason = 'Тайтсы мен кроссовка арасындағы тобық пен ахилл сіңірін ашық қалдырмайды.';
  }

  // Summary badge & coaching tip
  let summaryBadge = 'Жайлы жүгіру ауа райы';
  let summaryTip =
    'Үйден шыққанда алғашқы 5 минутта сәл салқындық сезілсе — сіз дәл дұрыс киіндіңіз!';
  let warningTip: string | undefined;

  if (tempC <= -15) {
    summaryBadge = 'Қатты аяз: мұқият қорғаныс';
    summaryTip =
      'Ауыз-мұрынды баффпен жауып, тек жеңіл қарқынмен жүгіріңіз. Жаттығу соңында далада тұрып қалмай, бірден жылы жерге кіріңіз.';
    warningTip =
      'Аязда интервалдық жылдам жүгіруден гөрі бірқалыпты баяу жүгірісті таңдаған қауіпсіз — суық ауаны терең әрі жиі жұту тамақты тітіркендіреді.';
  } else if (tempC >= 27) {
    summaryBadge = 'Ыстық ауа райы: су балансы маңызды';
    summaryTip =
      'Мүмкін болса таңертең ерте немесе күн батқанда жүгіріңіз. Ашық түсті киім киіп, өзіңізбен су алыңыз.';
    warningTip =
      '+28°C-тан жоғары ыстықта пульс әдеттегіден 10–15 соғуға жоғары болады. Қарқынды бәсеңдетіп, көлеңкелі маршрут таңдаңыз.';
  } else if (condition === 'rain') {
    summaryBadge = 'Жаңбырлы жаттығу: ылғалдан қорғаныс';
    summaryTip =
      'Мақта киімнен мүлде бас тартыңыз. Қажалудың алдын алу үшін қолтық пен табанға вазелин немесе арнайы стик жағуға болады.';
  } else if (condition === 'wind') {
    summaryBadge = 'Желді күн: желге қарсы бастаңыз';
    summaryTip =
      'Жаттығудың бірінші жартысын желге қарсы, ал терлеген екінші жартысын желдің ығымен жүгірсеңіз, тоңып қалмайсыз!';
  } else if (intensity === 'intense') {
    summaryBadge = 'Қарқынды жаттығу: жеңілірек киініңіз';
    summaryTip =
      'Қыздырыну (разминка) кезінде жеңіл ветровка киіп, негізгі жылдам бөлік алдында шешіп тастаған өте ыңғайлы.';
  }

  const layers: LayerRecommendation[] = [
    {
      id: 'head',
      zone: 'Бас және мойын',
      item: headItem,
      reason: headReason,
      active: true,
      iconType: 'head',
    },
    {
      id: 'base',
      zone: 'Үстіңгі қабат: База',
      subZone: '1-қабат (Ылғал шығару)',
      item: baseItem,
      reason: baseReason,
      active: true,
      iconType: 'base',
      highlight: true,
    },
    {
      id: 'mid',
      zone: 'Үстіңгі қабат: Ортаңғы',
      subZone: '2-қабат (Жылу сақтау)',
      item: midItem,
      reason: midReason,
      active: needMidLayer,
      iconType: 'mid',
    },
    {
      id: 'outer',
      zone: 'Үстіңгі қабат: Сыртқы',
      subZone: '3-қабат (Жел мен жауыннан қорғаныс)',
      item: outerItem,
      reason: outerReason,
      active: needOuterLayer,
      iconType: 'outer',
    },
    {
      id: 'hands',
      zone: 'Қол',
      item: handsItem,
      reason: handsReason,
      active: needGloves,
      iconType: 'hands',
    },
    {
      id: 'legs',
      zone: 'Аяқ киімі (Төменгі бөлік)',
      item: legsItem,
      reason: legsReason,
      active: true,
      iconType: 'legs',
    },
    {
      id: 'socks',
      zone: 'Шұлық және табан',
      item: socksItem,
      reason: socksReason,
      active: true,
      iconType: 'socks',
    },
  ];

  return {
    feelsLikeRunning: eff,
    baseRuleTemp,
    conditionLabel: conditionLabels[condition],
    summaryBadge,
    summaryTip,
    warningTip,
    layers,
  };
}
