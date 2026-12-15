CAMPAIGNS.push({
  id: '1846', years: '1846', region: 'PL', flagP: FL_PL, flagE: ['#111111', '#e8c440'], gold0: 280,
  recruit: ['kosy', 'powst63', 'mieszczanie', 'krakusi'],
  title: N('Powstanie krakowskie', 'Kraków Uprising', 'Краківське повстання'),
  intro: N(
    'Luty 1846 roku. Powstanie miało ogarnąć trzy zabory naraz, ale przywódców aresztowano w Poznaniu i plan się rozsypał. Walczy tylko Wolne Miasto Kraków i garstka górali z Chochołowa. Rząd Narodowy ogłasza zniesienie pańszczyzny — jednak chłopi w Galicji już ruszyli na dwory.',
    'February 1846. The uprising was to engulf all three partitions at once, but its leaders were arrested in Poznań and the plan fell apart. Only the Free City of Kraków and a handful of highlanders from Chochołów fight. The National Government proclaims the end of serfdom — but in Galicia the peasants are already marching on the manors.',
    'Лютий 1846 року. Повстання мало охопити три частини поділеної Польщі водночас, але провідників заарештували в Познані, і план розсипався. Б’ються лише Вільне місто Краків і жменька горян із Хохолова. Національний уряд оголошує скасування панщини — та селяни в Галичині вже рушили на маєтки.'),
  about: N(
    '<p>W lutym 1846 roku w Wolnym Mieście Krakowie wybuchło powstanie pod hasłami wolności narodowej i uwłaszczenia chłopów; dyktatorem ogłosił się Jan Tyssowski, a Edward Dembowski prowadził procesję do Podgórza, gdzie zginął. Jednocześnie w zachodniej Galicji chłopi, podburzani przez austriackich urzędników, wymordowali ponad tysiąc osób ze szlachty i służby dworskiej — tzw. rabacja, z przywódcą Jakubem Szelą.</p><p>Powstanie trwało dziewięć dni. Po jego upadku Kraków włączono do Austrii.</p>',
    '<p>In February 1846 an uprising broke out in the Free City of Kraków under slogans of national freedom and land for the peasants; Jan Tyssowski proclaimed himself dictator, and Edward Dembowski led a procession to Podgórze, where he was killed. At the same time in western Galicia peasants, incited by Austrian officials, killed over a thousand nobles and manor staff — the so-called Galician Slaughter, led by Jakub Szela.</p><p>The uprising lasted nine days. After it failed, Kraków was annexed by Austria.</p>',
    '<p>У лютому 1846 року у Вільному місті Кракові спалахнуло повстання під гаслами національної свободи й наділення селян землею; диктатором проголосив себе Ян Тиссовський, а Едвард Дембовський повів процесію до Подґужа, де загинув. Водночас у Західній Галичині селяни, підбурювані австрійськими урядовцями, вбили понад тисячу осіб зі шляхти та двірської служби — так звана галицька різанина на чолі з Якубом Шелею.</p><p>Повстання тривало дев’ять днів. Після його поразки Краків приєднали до Австрії.</p>'),
  outro: N(
    '4 marca 1846 roku do Krakowa weszły wojska rosyjskie i austriackie, a w listopadzie miasto straciło wolność. Dwa lata później Austria sama zniosła pańszczyznę w Galicji. Polscy demokraci zapamiętali lekcję: bez chłopów powstanie nie zwycięży.',
    'On 4 March 1846 Russian and Austrian troops entered Kraków, and in November the city lost its freedom. Two years later Austria itself abolished serfdom in Galicia. Polish democrats remembered the lesson: without the peasants no uprising can win.',
    '4 березня 1846 року до Кракова ввійшли російські й австрійські війська, а в листопаді місто втратило свободу. Через два роки Австрія сама скасувала панщину в Галичині. Польські демократи запам’ятали урок: без селян повстання не переможе.'),
  battles: [
    {
      id: 'krakow1846', date: '1846-02-21', ec: N('gen. Ludwig Collin', 'Gen. Ludwig Collin', 'ген. Людвіг Коллін'), dk: [2.5, 0.75], ll: [50.062, 19.938], hres: 'draw',
      hard: [{ R: [{ t: 140, side: 'E', u: [['aus_pie', 39, 4, { ai: 'attack' }]] }], limit: 480 }, { R: [{ t: 60, side: 'E', u: [['aus_pie', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['aus_pie', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Walki o Rynek', 'Fight for the Market Square', 'Бої за Ринок'),
      brief: N(
        'W nocy oddziały powstańcze wchodzą do Krakowa z kilku stron. Austriacka załoga generała Collina trzyma Rynek. Opanuj plac, zanim Austriacy zbiorą się w kolumnę.',
        'At night insurgent units enter Kraków from several sides. General Collin’s Austrian garrison holds the Market Square. Seize the square before the Austrians form a column.',
        'Уночі повстанські загони входять до Кракова з кількох боків. Австрійська залога генерала Колліна тримає Ринок. Опануй площу, перш ніж австрійці зберуться в колону.'),
      hist: N(
        'Pierwszy atak, w nocy z 20 na 21 lutego, Austriacy odparli. Gdy jednak do miasta zbliżały się kolejne gromady powstańców, Collin nie chciał ryzykować oblężenia i 22 lutego wycofał się do Podgórza. Tego dnia w Krakowie powstał Rząd Narodowy.',
        'The Austrians beat off the first attack on the night of 20–21 February. But as more bands of insurgents approached the city, Collin did not want to risk a siege and on 22 February withdrew to Podgórze. That day the National Government was formed in Kraków.',
        'Перший напад, у ніч із 20 на 21 лютого, австрійці відбили. Та коли до міста наближалися нові гурти повстанців, Коллін не захотів ризикувати облогою і 22 лютого відійшов до Подґужа. Того дня в Кракові постав Національний уряд.'),
      map: { w: 40, h: 26, seed: 1846, winter: true, urban: true, f: [['town', 6, 2, 34, 24, 0, 6, 5], ['rect', 18, 9, 24, 16, 't'], ['street', [[0, 12], [40, 12]], 2], ['street', [[20, 0], [20, 26]], 2]] },
      home: 'w',
      P: [['kosy', 3, 9], ['powst63', 3, 13], ['mieszczanie', 19, 1], ['powst63', 20, 25], ['krakusi', 1, 12], ['cmd', 1, 14, { name: N('Dowódca powstańców', 'Insurgent commander', 'Командир повстанців') }]],
      E: [['aus_pie', 21, 11, { ai: 'hold' }], ['aus_pie', 21, 15, { ai: 'hold' }], ['aus_art', 23, 13, { ai: 'hold' }]],
      R: [{ t: 110, side: 'E', u: [['aus_pie', 39, 12, { ai: 'attack' }]] }],
      obj: { type: 'capture', x: 21, y: 13, r: 4, hold: 45 },
    },
    {
      id: 'chocholow', date: '1846-02-22', ec: N('Romuald Fiutowski', 'Romuald Fiutowski', 'Ромуальд Фютовський'), dk: [1.88, 0.93], ll: [49.37, 19.82], hres: 'draw',
      hard: [{ R: [{ t: 140, side: 'E', u: [['straz46', 39, 4, { ai: 'attack' }]] }], limit: 480 }, { R: [{ t: 60, side: 'E', u: [['straz46', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['straz46', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Poruseństwo chochołowskie', 'The Chochołów Rising', 'Хохолівське повстання'),
      brief: N(
        'Górale z nauczycielem Andrusikiewiczem i księdzem Kmietowiczem rozbroili posterunki straży i czekają na wieści z Krakowa. Nocą do Chochołowa wraca straż z chłopami z Czarnego Dunajca. Obroń wieś.',
        'The highlanders, led by the teacher Andrusikiewicz and the priest Kmietowicz, have disarmed the guard posts and await news from Kraków. At night the guards return to Chochołów with peasants from Czarny Dunajec. Defend the village.',
        'Горяни з учителем Андрусікевичем і священником Кметовичем роззброїли пости варти й чекають вістей із Кракова. Уночі до Хохолова повертається варта із селянами з Чорного Дунайця. Оборони село.'),
      hist: N(
        'W nocy z 22 na 23 lutego górale odparli atak strażników dowodzonych przez Romualda Fiutowskiego, ale Andrusikiewicz i Kmietowicz zostali ranni. Następnego dnia, wobec nowych sił i bez pomocy z Krakowa, powstańcy złożyli broń. Około 150 z nich trafiło do więzienia.',
        'On the night of 22–23 February the highlanders beat off an attack by guards under Romuald Fiutowski, but Andrusikiewicz and Kmietowicz were wounded. The next day, facing fresh forces and with no help from Kraków, the insurgents laid down their arms. About 150 of them were imprisoned.',
        'У ніч із 22 на 23 лютого горяни відбили напад вартових під командою Ромуальда Фютовського, але Андрусікевича й Кметовича поранено. Наступного дня, перед новими силами й без допомоги з Кракова, повстанці склали зброю. Близько 150 із них потрапили до в’язниці.'),
      map: { w: 40, h: 26, seed: 1847, winter: true, f: [['river', [[17, 0], [18, 9], [16, 18], [18, 26]], 1], ['road', [[0, 13], [40, 13]]], ['ford', 17, 6, 2], ['ford', 17, 20, 2], ['village', 9, 13, 5, .5], ['forest', 32, 4, 5], ['forest', 33, 22, 5], ['hill', 5, 4, 3]] },
      home: 'w',
      P: [['gorale', 12, 9], ['gorale', 12, 17], ['powst63', 10, 13, { men: 60 }], ['cmd', 7, 13, { name: N('Jan Kanty Andrusikiewicz', 'Jan Kanty Andrusikiewicz', 'Ян Канти Андрусікевич') }]],
      E: [['straz46', 28, 12, { ai: 'attack' }], ['chlopi46', 28, 8, { ai: 'attack' }], ['chlopi46', 28, 18, { ai: 'attack' }]],
      R: [{ t: 110, side: 'E', u: [['straz46', 39, 13, { ai: 'attack' }]] }],
      obj: { type: 'rout' },
    },
    {
      id: 'gdow', date: '1846-02-26', ec: N('płk Ludwig von Benedek', 'Col. Ludwig von Benedek', 'полк. Людвіг фон Бенедек'), dk: [3, 2], ll: [49.91, 20.2], hres: 'loss', legend: true,
      hard: [{ R: [{ t: 140, side: 'E', u: [['aus_pie', 39, 4, { ai: 'attack' }]] }] }, { R: [{ t: 60, side: 'E', u: [['aus_pie', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['aus_pie', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Gdów', 'Gdów', 'Ґдув'),
      brief: N(
        'Pułkownik Benedek idzie na Kraków. Pod Gdowem dopadł źle pilnowany oddział Suchorzewskiego, a z nim idą chłopi, którym powiedziano, że powstańcy chcą przywrócić pańszczyznę. Zbierz ludzi i utrzymaj się przy cmentarzu.',
        'Colonel Benedek is marching on Kraków. At Gdów he has caught Suchorzewski’s poorly guarded unit, and with him come peasants who were told the insurgents want to bring serfdom back. Rally your men and hold by the cemetery.',
        'Полковник Бенедек іде на Краків. Під Ґдувом він застав зненацька погано вартований загін Сухожевського, а з ним ідуть селяни, яким сказали, що повстанці хочуть повернути панщину. Збери людей і втримайся біля цвинтаря.'),
      hist: N(
        '26 lutego 1846 roku Benedek z około 500 żołnierzami i tłumem chłopów zaskoczył oddział Jakuba Suchorzewskiego, który lekceważył ostrzeżenia. Kosynierów otoczono pod murem cmentarza. Pochowano tam 154 poległych. Była to jedyna bitwa polowa powstania krakowskiego.',
        'On 26 February 1846 Benedek, with about 500 soldiers and a crowd of peasants, surprised the unit of Jakub Suchorzewski, who had ignored warnings. The scythemen were surrounded against the cemetery wall. 154 of the fallen were buried there. It was the only field battle of the Kraków Uprising.',
        '26 лютого 1846 року Бенедек із близько 500 вояками й натовпом селян заскочив загін Якуба Сухожевського, який знехтував попередженнями. Косинерів оточили під муром цвинтаря. Там поховали 154 загиблих. Це була єдина польова битва краківського повстання.'),
      map: { w: 40, h: 26, seed: 1848, winter: true, f: [['village', 16, 13, 4, .5], ['fort', 6, 9, 11, 16], ['tile', 11, 12, 'g'], ['tile', 11, 13, 'r'], ['river', [[0, 22], [14, 23], [26, 22], [40, 24]], 2], ['field', 29, 10, 7], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kosy', 9, 11], ['kosy', 14, 16], ['powst63', 10, 14], ['mieszczanie', 13, 9], ['krakusi', 5, 5], ['cmd', 8, 13, { name: N('Jakub Suchorzewski', 'Jakub Suchorzewski', 'Якуб Сухожевський') }]],
      E: [['aus_pie', 28, 10, { ai: 'attack' }], ['aus_pie', 28, 16, { ai: 'attack' }], ['chlopi46', 25, 5, { ai: 'attack' }]],
      R: [{ t: 100, side: 'E', u: [['chlopi46', 39, 8, { ai: 'attack' }], ['aus_pie', 39, 15, { ai: 'attack' }], ['aus_art', 39, 12, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 9, y: 13, r: 5, time: 240 },
    },
  ],
});
