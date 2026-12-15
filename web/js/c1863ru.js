CAMPAIGNS.push({
  id: '1863ru', years: '1863', region: 'PLUA', flagP: ['#ffffff', '#cc2222', '#2f5fa8'], flagE: FL_RU, gold0: 260,
  recruit: ['powst63', 'kosy', 'jazda63', 'strzelcy'],
  title: N('Rok 1863 na Rusi', '1863 in Ruthenia', '1863 рік на Русі'),
  intro: N(
    'Powstanie styczniowe 1863 roku to nie tylko Królestwo Polskie. Do walki staje Ukrainiec z Połtawszczyzny, oficer armii rosyjskiej Andrij Potebnia, a wiosną powstanie przenosi się na Wołyń i Kijowszczyznę — z manifestem „Złota hramota” pisanym po ukraińsku, obiecującym chłopom ziemię na własność.',
    'The January Uprising of 1863 was not only in the Kingdom of Poland. A Ukrainian from the Poltava region, Russian army officer Andriy Potebnia, joins the fight, and in spring the rising spreads to Volhynia and the Kyiv region — with the “Golden Charter” manifesto written in Ukrainian, promising peasants the land as their own.',
    'Січневе повстання 1863 року — це не лише Королівство Польське. До боротьби стає українець із Полтавщини, офіцер російської армії Андрій Потебня, а навесні повстання перекидається на Волинь і Київщину — з маніфестом «Золота грамота», писаним українською, що обіцяв селянам землю у власність.'),
  about: N(
    '<p>Andrij Potebnia (1838–1863), brat językoznawcy Ołeksandra Potebni, założył w Królestwie Polskim tajny Komitet Oficerów Rosyjskich, który współpracował z polskim podziemiem. Po wybuchu powstania walczył w oddziale Mariana Langiewicza i zginął w marcu 1863 roku w walkach pod Skałą. Pochowano go w Ojcowskim Parku.</p><p>W maju 1863 roku powstanie wybuchło na Kijowszczyźnie i Wołyniu. Powstańcy rozpowszechniali „Złotą hramotę” — po ukraińsku napisany akt nadania chłopom ziemi. Większość chłopów nie poparła jednak powstania prowadzonego przez polską szlachtę, a w wielu miejscach sama wyłapywała powstańców. Najdłużej walczył na Wołyniu oddział jazdy Edmunda Różyckiego, który po zwycięstwie pod Salichą przeszedł do Galicji.</p><p>Ukraiński udział w powstaniu był więc niewielki, ale realny — a Potebnia stał się symbolem hasła „Za naszą i waszą wolność”.</p>',
    '<p>Andriy Potebnia (1838–1863), brother of the linguist Oleksandr Potebnia, founded in the Kingdom of Poland a secret Committee of Russian Officers that worked with the Polish underground. When the rising broke out he fought in Marian Langiewicz’s unit and was killed in March 1863 in the fighting near Skała. He is buried in the Ojców area.</p><p>In May 1863 the rising broke out in the Kyiv region and Volhynia. The insurgents spread the “Golden Charter” — an act, written in Ukrainian, granting land to the peasants. Most peasants, however, did not back a rising led by the Polish gentry, and in many places they caught the insurgents themselves. The longest fight in Volhynia was waged by Edmund Różycki’s cavalry, which after its victory at Salykha crossed into Galicia.</p><p>Ukrainian participation in the rising was thus small but real — and Potebnia became a symbol of the motto “For our freedom and yours”.</p>',
    '<p>Андрій Потебня (1838–1863), брат мовознавця Олександра Потебні, заснував у Королівстві Польському таємний Комітет російських офіцерів, що співпрацював із польським підпіллям. Коли спалахнуло повстання, він воював у загоні Мар’яна Лянгевича й загинув у березні 1863 року в боях під Скалою. Похований поблизу Ойцова.</p><p>У травні 1863 року повстання спалахнуло на Київщині й Волині. Повстанці поширювали «Золоту грамоту» — писаний українською акт про надання селянам землі. Проте більшість селян не підтримала повстання під проводом польської шляхти, а подекуди самі виловлювали повстанців. Найдовше на Волині воював кінний загін Едмунда Ружицького, що після перемоги під Салихою перейшов до Галичини.</p><p>Тож український внесок у повстання був невеликим, але справжнім — а Потебня став символом гасла «За нашу і вашу свободу».</p>'),
  outro: N(
    'Powstanie upadło w 1864 roku. Grób Potebni pod Ojcowem otaczali opieką Polacy, a w 1863 roku Aleksander Hercen napisał o nim, że oddał życie za wolność obu narodów.',
    'The rising collapsed in 1864. Potebnia’s grave near Ojców was cared for by Poles, and Alexander Herzen wrote of him that he gave his life for the freedom of both nations.',
    'Повстання впало 1864 року. Про могилу Потебні під Ойцовом дбали поляки, а Олександр Герцен писав про нього, що він віддав життя за свободу обох народів.'),
  battles: [
    {
      id: 'skala63', date: '1863-03-05', ec: N('mjr Stozenwald', 'Maj. Stozenwald', 'майор Штоценвальд'), dk: [2.25, 0.8], ll: [50.23, 19.86], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['ros_kozak', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['ros_pie19', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Skała', 'Skała', 'Скала'),
      brief: N(
        'Noc. Rosjanie rozbili obóz na cmentarzu pod Skałą. Langiewicz uderza z zaskoczenia — kosynierzy Potebni idą w pierwszej linii. Zdobądź cmentarz i zmuś wroga do odwrotu.',
        'Night. The Russians have camped in the cemetery at Skała. Langiewicz strikes by surprise — Potebnia’s scythemen go in the first line. Take the cemetery and force the enemy to retreat.',
        'Ніч. Росіяни стали табором на цвинтарі під Скалою. Лянгевич б’є несподівано — косинери Потебні йдуть у першій лінії. Здобудь цвинтар і змусь ворога до відступу.'),
      hist: N(
        'Po walkach pod Pieskową Skałą 4 marca 1863 roku, w nocy z 4 na 5 marca, oddział Langiewicza uderzył na obóz rosyjski na cmentarzu pod Skałą. Po trzygodzinnej walce zaskoczeni Rosjanie wycofali się ku Miechowowi, porzucając zaopatrzenie. W walkach tych dni poległ Andrij Potebnia.',
        'After the fighting at Pieskowa Skała on 4 March 1863, on the night of 4–5 March Langiewicz’s unit attacked the Russian camp in the cemetery at Skała. After three hours the surprised Russians withdrew towards Miechów, leaving their supplies. Andriy Potebnia fell in the fighting of those days.',
        'Після боїв під Песковою Скалою 4 березня 1863 року, у ніч на 5 березня, загін Лянгевича вдарив на російський табір на цвинтарі під Скалою. Після трьохгодинного бою заскочені росіяни відступили на Мехув, покинувши припаси. У боях тих днів загинув Андрій Потебня.'),
      map: { w: 40, h: 26, seed: 1863, f: [['village', 26, 13, 4, .45], ['rect', 28, 11, 31, 15, 'h'], ['forest', 6, 6, 5], ['forest', 6, 20, 5], ['hill', 16, 8, 2], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kosy', 10, 11, { name: N('Kosynierzy Potebni', 'Potebnia’s scythemen', 'Косинери Потебні') }], ['powst63', 10, 15], ['powst63', 8, 8], ['jazda63', 5, 18], ['cmd', 4, 13, { name: N('Marian Langiewicz', 'Marian Langiewicz', 'Мар’ян Лянгевич') }]],
      E: [['ros_pie19', 29, 12, { ai: 'hold', mor: 60 }], ['ros_pie19', 27, 16, { ai: 'hold', mor: 60 }], ['ros_kozak', 34, 5, { ai: 'attack', wakeT: 40 }], ['ros_art', 32, 13, { ai: 'hold' }]],
      ev: [{ t: 20, type: 'panic', side: 'E', v: 15, msg: N('Nocny atak zaskoczył Rosjan!', 'The night attack has taken the Russians by surprise!', 'Нічна атака заскочила росіян!'), cls: 'good' }],
      obj: { type: 'capture', x: 29, y: 13, r: 3, hold: 30 },
    },
    {
      id: 'miropol', date: '1863-05-17', ec: N('kpt. Kaznakow', 'Capt. Kaznakov', 'капітан Казнаков'), dk: [4, 3], ll: [50.1, 27.7], hres: 'loss',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['ros_kozak', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['ros_pie19', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Miropol', 'Myropil', 'Миропіль'),
      brief: N(
        'Wołyńscy powstańcy zostali dopadnięci pod Miropolem przez Rosjan kapitana Kaznakowa. Przebij się na zachód, ku Galicji — wyprowadź jak najwięcej ludzi.',
        'The Volhynian insurgents have been caught at Myropil by Captain Kaznakov’s Russians. Break out westwards, towards Galicia — get as many men out as you can.',
        'Волинських повстанців наздогнали під Мирополем росіяни капітана Казнакова. Прорвися на захід, до Галичини — виведи якомога більше людей.'),
      hist: N(
        'W maju 1863 roku oddziały wołyńskie próbowały przebić się ku granicy galicyjskiej. 16–17 maja pod Miropolem nad Słuczą zostały rozbite przez wojska rosyjskie kapitana Kaznakowa. Część powstańców zdołała ujść i dołączyć do innych oddziałów.',
        'In May 1863 the Volhynian units tried to break through towards the Galician border. On 16–17 May at Myropil on the Sluch they were defeated by Russian troops under Captain Kaznakov. Some insurgents managed to escape and join other units.',
        'У травні 1863 року волинські загони намагалися пробитися до галицького кордону. 16–17 травня під Мирополем над Случчю їх розбили російські війська капітана Казнакова. Частині повстанців вдалося вирватися й приєднатися до інших загонів.'),
      map: { w: 40, h: 26, seed: 1864, f: [['village', 26, 13, 4, .4], ['swamp', 18, 4, 3], ['swamp', 18, 22, 3], ['field', 12, 13, 6], ['forest', 4, 6, 4], ['forest', 4, 20, 4], ['road', [[0, 13], [40, 13]]]] },
      home: 'e',
      P: [['powst63', 27, 10, { mor: 66 }], ['powst63', 27, 16, { mor: 66 }], ['kosy', 30, 13], ['jazda63', 31, 10], ['cmd', 31, 15]],
      E: [['ros_pie19', 12, 13, { ai: 'hold' }], ['ros_kozak', 14, 3, { ai: 'attack', wakeT: 40 }], ['ros_kozak', 14, 23, { ai: 'attack', wakeT: 60 }], ['ros_pie19', 39, 13, { ai: 'attack', wakeT: 40 }]],
      R: [{ t: 100, side: 'E', u: [['ros_kozak', 39, 4, { ai: 'attack' }]] }],
      obj: { type: 'escape', edge: 'w', min: .35 },
    },
    {
      id: 'salicha', date: '1863-05-26', ec: N('kpt. Łomonosow', 'Capt. Lomonosov', 'капітан Ломоносов'), dk: [1.63, 1.75], ll: [49.8, 27.2], hres: 'win',
      hard: [null, { limit: 480 }],
      name: N('Salicha', 'Salykha', 'Салиха'),
      brief: N(
        'Jazda Edmunda Różyckiego idzie na zachód, ku Galicji. Rosjanie zastępują jej drogę. Użyj szybkości: zwiąż piechotę ogniem, a jazdą uderz w skrzydło.',
        'Edmund Różycki’s cavalry is heading west towards Galicia. The Russians bar its way. Use speed: pin the infantry with fire and hit the flank with the horse.',
        'Кіннота Едмунда Ружицького йде на захід, до Галичини. Росіяни заступають їй дорогу. Скористайся швидкістю: зв’яжи піхоту вогнем, а кіннотою вдар у фланг.'),
      hist: N(
        'Edmund Różycki wyruszył 8 maja 1863 roku spod Żytomierza z oddziałem jazdy na zachód. 26 maja pod Salichą rozbił zagradzający mu drogę oddział rosyjski — było to jedno z niewielu zwycięstw powstania na Rusi. Następnie przeszedł do Galicji.',
        'Edmund Różycki set out westwards from near Zhytomyr on 8 May 1863 with a cavalry unit. On 26 May at Salykha he defeated a Russian force barring his way — one of the rising’s few victories in Ruthenia. He then crossed into Galicia.',
        'Едмунд Ружицький вирушив 8 травня 1863 року з-під Житомира з кінним загоном на захід. 26 травня під Салихою він розбив російський загін, що заступав йому дорогу, — одна з небагатьох перемог повстання на Русі. Після того він перейшов до Галичини.'),
      map: { w: 40, h: 26, seed: 1865, f: [['field', 20, 13, 8], ['village', 28, 13, 3, .4], ['forest', 6, 5, 4], ['forest', 32, 22, 4], ['hill', 20, 4, 2], ['road', [[0, 13], [40, 13]]]] },
      home: 'e',
      P: [['jazda63', 32, 8], ['jazda63', 32, 18], ['jazda63', 34, 13], ['powst63', 30, 13], ['cmd', 36, 13, { name: N('Edmund Różycki', 'Edmund Różycki', 'Едмунд Ружицький') }]],
      E: [['ros_pie19', 14, 11, { ai: 'attack' }], ['ros_pie19', 14, 16, { ai: 'hold' }], ['ros_kozak', 10, 4, { ai: 'attack', wakeT: 30 }], ['ros_art', 8, 13, { ai: 'hold' }]],
      obj: { type: 'rout' },
    },
  ],
});
