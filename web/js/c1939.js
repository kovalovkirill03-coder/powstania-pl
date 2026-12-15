CAMPAIGNS.push({
  id: '1939ku', years: '1939', region: 'UA', flagP: ['#2f6fd0', '#f2cc30'], flagE: ['#cc2222', '#ffffff', '#2f8a3a'], gold0: 300,
  recruit: ['karp_sicz', 'karp_uczn', 'karp_km'],
  title: N('Ukraina Karpacka', 'Carpatho-Ukraine', 'Карпатська Україна'),
  intro: N(
    'Marzec 1939 roku. Czechosłowacja rozpada się pod naciskiem Hitlera. Autonomiczna Ukraina Karpacka ze stolicą w Chuście zostaje sama: Węgry, za zgodą Berlina, wysyłają armię. Broni jej Karpacka Sicz — około dwóch tysięcy słabo uzbrojonych ochotników, wśród nich uczniowie i studenci.',
    'March 1939. Czechoslovakia is falling apart under Hitler’s pressure. Autonomous Carpatho-Ukraine with its capital at Khust is left alone: Hungary, with Berlin’s consent, sends in its army. It is defended by the Carpathian Sich — about two thousand poorly armed volunteers, school pupils and students among them.',
    'Березень 1939 року. Чехословаччина розпадається під тиском Гітлера. Автономна Карпатська Україна зі столицею в Хусті лишається сама: Угорщина за згодою Берліна висилає армію. Її обороняє Карпатська Січ — близько двох тисяч погано озброєних добровольців, серед них гімназисти й студенти.'),
  about: N(
    '<p>Ruś Zakarpacka należała między wojnami do Czechosłowacji. Po Monachium uzyskała autonomię, a na czele jej rządu stanął ksiądz Awgustyn Wołoszyn. Południowe tereny z Użhorodem przyznano Węgrom już w listopadzie 1938 roku.</p><p>15 marca 1939 roku Sejm w Chuście ogłosił niepodległość Ukrainy Karpackiej i wybrał Wołoszyna na prezydenta. W tym samym czasie wojska węgierskie nacierały już na całej linii. Kraj zajęto do 18 marca.</p><p>Polska popierała wówczas aneksję, chcąc wspólnej granicy z Węgrami. Część wziętych do niewoli członków Siczy rozstrzelano. Wołoszyn zmarł w 1945 roku w sowieckim więzieniu.</p>',
    '<p>Between the wars Transcarpathia belonged to Czechoslovakia. After Munich it gained autonomy, and the priest Avhustyn Voloshyn headed its government. The southern lands with Uzhhorod had already been awarded to Hungary in November 1938.</p><p>On 15 March 1939 the Diet in Khust proclaimed the independence of Carpatho-Ukraine and elected Voloshyn president. Hungarian troops were by then attacking along the whole line. The country was occupied by 18 March.</p><p>Poland at the time supported the annexation, wanting a common border with Hungary. Some of the captured Sich members were shot. Voloshyn died in a Soviet prison in 1945.</p>',
    '<p>Між війнами Закарпаття належало до Чехословаччини. Після Мюнхена воно здобуло автономію, а уряд очолив священник Августин Волошин. Південні землі з Ужгородом Угорщині присудили ще в листопаді 1938 року.</p><p>15 березня 1939 року Сойм у Хусті проголосив незалежність Карпатської України й обрав Волошина президентом. Тим часом угорські війська вже наступали по всій лінії. Край захопили до 18 березня.</p><p>Польща тоді підтримувала анексію, прагнучи спільного кордону з Угорщиною. Частину полонених січовиків розстріляли. Волошин помер 1945 року в радянській в’язниці.</p>'),
  outro: N(
    'Republika istniała niespełna dobę, ale walczyła — w tych samych dniach, gdy Praga poddała się bez strzału. Co roku na Krasnym Polu pod Chustem wspomina się poległych jako początek ukraińskiego oporu w II wojnie światowej.',
    'The republic existed for barely a day, but it fought — in the same days when Prague surrendered without a shot. Every year the fallen are commemorated at Krasne Pole near Khust as the beginning of Ukrainian resistance in the Second World War.',
    'Республіка проіснувала заледве добу, але вона боролася — у ті самі дні, коли Прага здалася без пострілу. Щороку на Красному Полі під Хустом ушановують полеглих як початок українського спротиву у Другій світовій війні.'),
  battles: [
    {
      id: 'chust1939', date: '1939-03-14', ec: N('gen. Lev Prchala', 'Gen. Lev Prchala', 'ген. Лев Прхала'), dk: [8, 4.9], ll: [48.18, 23.3], hres: 'loss',
      hard: [{ R: [{ t: 140, side: 'E', u: [['czes_pie', 39, 4, { ai: 'attack' }]] }] }, { R: [{ t: 60, side: 'E', u: [['czes_pie', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['czes_pie', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Świt w Chuście', 'Dawn in Khust', 'Світанок у Хусті'),
      brief: N(
        'W nocy Sicz wzięła broń z magazynów żandarmerii. O świcie czechosłowacka załoga dostaje rozkaz ją odebrać i otacza kwatery siczowników. Utrzymaj centrum miasta do chwili zawieszenia broni.',
        'During the night the Sich took weapons from the gendarmerie stores. At dawn the Czechoslovak garrison is ordered to take them back and surrounds the Sich quarters. Hold the town centre until the ceasefire.',
        'Уночі Січ узяла зброю зі складів жандармерії. На світанку чехословацька залога дістає наказ відібрати її й оточує квартири січовиків. Утримай центр міста до перемир’я.'),
      hist: N(
        'Rankiem 14 marca 1939 roku w Chuście doszło do kilkugodzinnych walk między wojskiem czechosłowackim a Karpacką Siczą, w których siczownicy ulegli. Po południu Słowacja ogłosiła niepodległość, a czechosłowackie wojska zaczęły opuszczać kraj, zostawiając go wobec węgierskiego natarcia.',
        'On the morning of 14 March 1939 several hours of fighting broke out in Khust between the Czechoslovak army and the Carpathian Sich, in which the Sich was beaten. That day Slovakia declared independence and Czechoslovak troops began to leave the country, abandoning it to the Hungarian offensive.',
        'Уранці 14 березня 1939 року в Хусті кілька годин точилися бої між чехословацьким військом і Карпатською Січчю, у яких січовики зазнали поразки. Того дня Словаччина проголосила незалежність, а чехословацькі війська почали залишати край, покидаючи його перед угорським наступом.'),
      map: { w: 40, h: 26, seed: 1939, f: [['town', 8, 5, 22, 21, 0, 5, 4], ['hill', 4, 4, 3], ['river', [[0, 24], [20, 23], [40, 25]], 2], ['road', [[0, 13], [40, 13]]], ['forest', 34, 4, 4], ['field', 31, 17, 5]] },
      home: 'w',
      P: [['karp_sicz', 14, 9], ['karp_sicz', 15, 13], ['karp_sicz', 14, 17], ['karp_km', 12, 13], ['cmd', 10, 13, { name: N('Dowódca Karpackiej Siczy', 'Carpathian Sich commander', 'Командир Карпатської Січі') }]],
      E: [['czes_pie', 27, 9, { ai: 'attack' }], ['czes_pie', 27, 17, { ai: 'attack' }], ['czes_km', 30, 13, { ai: 'defend' }]],
      R: [{ t: 110, side: 'E', u: [['czes_pie', 39, 13, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 14, y: 13, r: 4, time: 240 },
    },
    {
      id: 'krasnepole', date: '1939-03-16', ec: N('Dowódca węgierskiej kolumny', 'Hungarian column commander', 'Командир угорської колони'), dk: [4.9, 3.25], ll: [48.15, 23.2], hres: 'loss', legend: true,
      hard: [{ R: [{ t: 140, side: 'E', u: [['wegr_pie', 39, 4, { ai: 'attack' }]] }] }, { R: [{ t: 60, side: 'E', u: [['wegr_pie', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['wegr_pie', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Krasne Pole', 'Krasne Pole', 'Красне Поле'),
      brief: N(
        'Równina nad Cisą, kilka kilometrów od Chustu. Pozycje obsadzili siczownicy, a obok nich uczniowie seminarium, którzy wczoraj dostali karabiny. Węgrzy mają artylerię i lotnictwo. Utrzymaj drogę na stolicę.',
        'A plain by the Tysa, a few kilometres from Khust. The line is held by Sich men and, beside them, seminary pupils who got their rifles only yesterday. The Hungarians have artillery and aircraft. Hold the road to the capital.',
        'Рівнина над Тисою, за кілька кілометрів від Хуста. Позиції тримають січовики, а поруч — учні семінарії, які дістали рушниці лише вчора. Угорці мають артилерію й авіацію. Утримай дорогу на столицю.'),
      hist: N(
        '16 marca 1939 roku na Krasnym Polu stoczono największą bitwę tej wojny. Obrońcy przez wiele godzin powstrzymywali silniejszego przeciwnika mimo ostrzału i nalotów. Wieczorem Węgrzy zajęli Chust. Liczba poległych jest sporna — podaje się od kilkudziesięciu do kilkuset.',
        'On 16 March 1939 the largest battle of this war was fought at Krasne Pole. The defenders held back a stronger enemy for many hours despite shelling and air raids. In the evening the Hungarians took Khust. The number of dead is disputed — figures range from several dozen to several hundred.',
        '16 березня 1939 року на Красному Полі відбувся найбільший бій цієї війни. Оборонці багато годин стримували сильнішого ворога попри обстріл і нальоти. Увечері угорці зайняли Хуст. Кількість полеглих спірна — називають від кількох десятків до кількох сотень.'),
      map: { w: 40, h: 26, seed: 1940, f: [['river', [[0, 23], [16, 24], [28, 22], [40, 23]], 2], ['trench', [[13, 5], [15, 12], [13, 19]]], ['rail', [[0, 9], [40, 9]]], ['road', [[0, 14], [40, 14]]], ['hill', 6, 3, 3], ['field', 27, 15, 7], ['village', 35, 5, 3, .4]] },
      home: 'w',
      P: [['karp_sicz', 13, 7], ['karp_sicz', 14, 12], ['karp_sicz', 13, 17], ['karp_uczn', 9, 10], ['karp_km', 11, 14], ['cmd', 7, 13, { name: N('Dowódca Karpackiej Siczy', 'Carpathian Sich commander', 'Командир Карпатської Січі') }]],
      E: [['wegr_pie', 28, 8, { ai: 'attack' }], ['wegr_pie', 28, 17, { ai: 'attack' }], ['wegr_pie', 33, 12, { ai: 'attack' }], ['wegr_art', 35, 13, { ai: 'hold' }], ['wegr_km', 31, 12, { ai: 'attack' }]],
      R: [{ t: 110, side: 'E', u: [['wegr_pie', 39, 14, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 11, y: 13, r: 5, time: 260 },
    },
    {
      id: 'tysa1939', date: '1939-03-17', ec: N('Dowódca węgierskiego pościgu', 'Hungarian pursuit commander', 'Командир угорської погоні'), dk: [4, 3.38], ll: [48.01, 23.57], hres: 'draw',
      hard: [{ R: [{ t: 140, side: 'E', u: [['wegr_pie', 0, 4, { ai: 'attack' }]] }] }, { R: [{ t: 60, side: 'E', u: [['wegr_pie', 0, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['wegr_pie', 0, 22, { ai: 'attack' }]] }] }],
      name: N('Odwrót doliną Cisy', 'Retreat along the Tysa', 'Відступ долиною Тиси'),
      brief: N(
        'Chust padł. Resztki Siczy cofają się doliną Cisy na wschód, w góry i ku granicy rumuńskiej. Węgrzy wyprzedzili kolumnę i obsadzili drogę. Przebij się z ludźmi.',
        'Khust has fallen. What is left of the Sich is retreating east along the Tysa valley, towards the mountains and the Romanian border. The Hungarians have overtaken the column and blocked the road. Break through with your men.',
        'Хуст упав. Рештки Січі відходять долиною Тиси на схід, у гори й до румунського кордону. Угорці випередили колону й перекрили дорогу. Пробийся з людьми.'),
      hist: N(
        'Po upadku Chustu oddziały Siczy wycofywały się na wschód, tocząc walki osłonowe. Część przeszła do Rumunii, skąd wielu odesłano z powrotem, część w góry. Do 18 marca Węgrzy zajęli cały kraj. Wielu jeńców rozstrzelano, m.in. w rejonie Przełęczy Wereckiej.',
        'After the fall of Khust the Sich units withdrew eastwards, fighting rearguard actions. Some crossed into Romania, from where many were sent back, others went into the mountains. By 18 March the Hungarians held the whole country. Many prisoners were shot, among other places near the Veretskyi Pass.',
        'Після падіння Хуста загони Січі відходили на схід, ведучи ар’єргардні бої. Частина перейшла до Румунії, звідки багатьох повернули назад, частина — у гори. До 18 березня угорці зайняли весь край. Багатьох полонених розстріляли, зокрема в районі Верецького перевалу.'),
      map: { w: 40, h: 26, seed: 1941, f: [['river', [[0, 20], [14, 22], [28, 20], [40, 22]], 2], ['road', [[0, 14], [40, 14]]], ['forest', 10, 4, 5], ['forest', 22, 3, 5], ['forest', 34, 4, 5], ['hill', 28, 8, 3], ['village', 20, 14, 3, .45]] },
      home: 'w',
      P: [['karp_sicz', 5, 12], ['karp_sicz', 5, 16], ['karp_uczn', 3, 14], ['karp_km', 4, 10], ['cmd', 2, 13, { name: N('Dowódca Karpackiej Siczy', 'Carpathian Sich commander', 'Командир Карпатської Січі') }]],
      E: [['wegr_pie', 21, 14, { ai: 'hold' }], ['wegr_km', 27, 10, { ai: 'hold' }], ['wegr_pie', 31, 16, { ai: 'defend' }]],
      R: [{ t: 120, side: 'E', u: [['wegr_pie', 0, 14, { ai: 'attack' }]] }],
      obj: { type: 'escape', edge: 'e', min: .4 },
    },
  ],
});
