CAMPAIGNS.push({
  id: '1920unr', years: '1920–1921', region: 'UA', flagP: FL_UA, flagE: FL_RED, gold0: 320,
  recruit: ['unr_pie', 'koz_konni', 'taczanka', 'ua_km', 'ua_art'],
  title: N('Armia URL Petlury', 'Petliura’s UPR Army', 'Армія УНР Петлюри'),
  intro: N(
    'Wiosna 1920 roku. Ukraińska Republika Ludowa straciła prawie cały kraj na rzecz bolszewików. Symon Petlura zawiera sojusz z Józefem Piłsudskim: wojska polskie i ukraińskie mają razem wyzwolić Ukrainę spod władzy czerwonych. Prowadzisz Armię URL w wojnie z Armią Czerwoną — od marszu na Kijów po ostatni rajd w głąb sowieckiej Ukrainy.',
    'Spring 1920. The Ukrainian People’s Republic has lost almost the whole country to the Bolsheviks. Symon Petliura makes an alliance with Józef Piłsudski: Polish and Ukrainian troops are to free Ukraine from the Reds together. You lead the UPR Army in the war against the Red Army — from the march on Kyiv to the last raid deep into Soviet Ukraine.',
    'Весна 1920 року. Українська Народна Республіка втратила майже весь край на користь більшовиків. Симон Петлюра укладає союз із Юзефом Пілсудським: польські й українські війська мають разом визволити Україну з-під влади червоних. Ти ведеш Армію УНР у війні з Червоною армією — від походу на Київ до останнього рейду вглиб радянської України.'),
  about: N(
    '<p>Symon Petlura (1879–1926) był Głównym Otamanem wojsk i przewodniczącym Dyrektoriatu URL. Po klęskach 1919 roku resztki Armii URL przeszły Pierwszy Pochód Zimowy na tyłach wroga, a rząd szukał sojusznika w Polsce.</p><p>W kwietniu 1920 roku zawarto umowę warszawską: Polska uznała URL, a Ukraina zrzekła się roszczeń do Galicji Wschodniej. 25 kwietnia ruszyła wspólna wyprawa kijowska. Po kontrofensywie czerwonych żołnierze URL walczyli u boku Polaków aż do końca wojny, m.in. w obronie Zamościa.</p><p>Pokój ryski (marzec 1921) zakończył wojnę bez URL — Polska uznała sowiecką Ukrainę. Żołnierze Petlury trafili do obozów internowania w Polsce. W listopadzie 1921 roku część z nich wyruszyła w Drugi Pochód Zimowy, zakończony tragedią pod Bazarem.</p>',
    '<p>Symon Petliura (1879–1926) was Chief Otaman of the army and head of the UPR Directorate. After the defeats of 1919 the remnants of the UPR Army made the First Winter Campaign behind enemy lines, while the government sought an ally in Poland.</p><p>In April 1920 the Treaty of Warsaw was signed: Poland recognised the UPR and Ukraine gave up its claims to Eastern Galicia. On 25 April the joint Kyiv offensive began. After the Red counter-offensive UPR soldiers fought beside the Poles until the end of the war, among others in the defence of Zamość.</p><p>The Peace of Riga (March 1921) ended the war without the UPR — Poland recognised Soviet Ukraine. Petliura’s soldiers ended up in internment camps in Poland. In November 1921 some of them set out on the Second Winter Campaign, which ended in tragedy at Bazar.</p>',
    '<p>Симон Петлюра (1879–1926) — Головний отаман військ і голова Директорії УНР. Після поразок 1919 року рештки Армії УНР здійснили Перший зимовий похід тилами ворога, а уряд шукав союзника в Польщі.</p><p>У квітні 1920 року укладено Варшавський договір: Польща визнала УНР, а Україна відмовилася від претензій на Східну Галичину. 25 квітня розпочався спільний Київський похід. Після контрнаступу червоних вояки УНР воювали пліч-о-пліч із поляками до кінця війни, зокрема в обороні Замостя.</p><p>Ризький мир (березень 1921) завершив війну без УНР — Польща визнала радянську Україну. Вояків Петлюри інтернували в таборах у Польщі. У листопаді 1921 року частина з них вирушила в Другий зимовий похід, що закінчився трагедією під Базаром.</p>'),
  outro: N(
    'Pod Bazarem bolszewicy rozstrzelali 359 jeńców, którzy odmówili przejścia na ich stronę. Petlura pozostał na emigracji; w 1926 roku został zastrzelony w Paryżu. Sojusz Piłsudskiego i Petlury i obrona Zamościa pozostały symbolem polsko-ukraińskiego braterstwa broni.',
    'At Bazar the Bolsheviks shot 359 prisoners who refused to go over to their side. Petliura remained in exile; in 1926 he was shot dead in Paris. The Piłsudski–Petliura alliance and the defence of Zamość remained a symbol of Polish–Ukrainian brotherhood in arms.',
    'Під Базаром більшовики розстріляли 359 полонених, які відмовилися перейти на їхній бік. Петлюра залишився на еміграції; 1926 року його застрелили в Парижі. Союз Пілсудського й Петлюри та оборона Замостя залишилися символом польсько-українського братерства по зброї.'),
  battles: [
    {
      id: 'kijow1920', date: '1920-05-07', ec: N('Siergiej Mieżeninow', 'Sergei Mezheninov', 'Сергій Меженінов'), dk: [1, 1], ll: [50.45, 30.52], hres: 'win',
      hard: [{ E: [['czerw_kaw', 34, 22, { ai: 'attack', wakeT: 60 }]], limit: 480 }, { R: [{ t: 60, side: 'E', u: [['czerw_kaw', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['czerw', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Wyprawa kijowska', 'Kyiv Offensive', 'Київський похід'),
      brief: N(
        'Wojska polskie i ukraińskie zbliżają się do Kijowa. Czerwoni bronią przedmieścia na zachodnim brzegu Dniepru. Zajmij przyczółek przy moście, zanim wróg wysadzi przeprawę.',
        'Polish and Ukrainian troops are closing on Kyiv. The Reds defend the suburb on the west bank of the Dnieper. Take the bridgehead by the bridge before the enemy blows up the crossing.',
        'Польські й українські війська наближаються до Києва. Червоні обороняють передмістя на західному березі Дніпра. Займи плацдарм біля мосту, перш ніж ворог висадить переправу.'),
      hist: N(
        'Ofensywa ruszyła 25 kwietnia 1920 roku. Wraz z Polakami szła 6. Siczowa Dywizja Strzelecka płk. Marka Bezruczki. Bolszewicy wycofali się niemal bez walki i 7 maja wojska sojusznicze weszły do Kijowa. 9 maja na Kreszczatyku odbyła się wspólna polsko-ukraińska defilada.',
        'The offensive began on 25 April 1920. Alongside the Poles marched the 6th Sich Rifle Division of Colonel Marko Bezruchko. The Bolsheviks withdrew almost without a fight and on 7 May the allied troops entered Kyiv. On 9 May a joint Polish–Ukrainian parade was held on the Khreshchatyk.',
        'Наступ розпочався 25 квітня 1920 року. Разом із поляками йшла 6-та Січова стрілецька дивізія полковника Марка Безручка. Більшовики відступили майже без бою, і 7 травня союзні війська увійшли до Києва. 9 травня на Хрещатику відбувся спільний польсько-український парад.'),
      map: { w: 40, h: 26, seed: 411, f: [['field', 8, 7, 6], ['field', 8, 19, 6], ['forest', 18, 4, 4], ['forest', 18, 22, 4], ['village', 30, 13, 5, .5], ['road', [[0, 13], [40, 13]]], ['hill', 24, 9, 2], ['swamp', 37, 22, 3]] },
      home: 'w',
      P: [['unr_pie', 6, 10], ['unr_pie', 6, 16], ['pol_pie20', 4, 13], ['taczanka', 9, 13], ['koz_konni', 3, 5], ['ua_art', 2, 13], ['cmd', 3, 15, { name: N('płk Marko Bezruczko', 'Col. Marko Bezruchko', 'полк. Марко Безручко') }]],
      E: [['czerw', 28, 10, { ai: 'hold' }], ['czerw', 28, 16, { ai: 'hold' }], ['czerw_km', 25, 13, { ai: 'hold' }], ['czerw_kaw', 34, 4, { ai: 'attack', wakeT: 60 }]],
      obj: { type: 'capture', x: 31, y: 13, r: 3.5, hold: 30 },
    },
    {
      id: 'zamosc1920', date: '1920-08-31', ec: N('Siemion Budionny', 'Semyon Budyonny', 'Семен Будьонний'), dk: [0.47, 0.5], ll: [50.72, 23.25], hres: 'win',
      name: N('Obrona Zamościa', 'Defence of Zamość', 'Оборона Замостя'),
      brief: N(
        '1. Armia Konna Budionnego idzie od Lwowa na Zamość, by uderzyć na tyły wojsk polskich. Zamościa bronią żołnierze 6. Dywizji URL i polska załoga. Utrzymaj miasto, aż nadejdzie odsiecz.',
        'Budyonny’s 1st Cavalry Army is marching from Lwów (Lviv) on Zamość to strike the rear of the Polish armies. Zamość is held by soldiers of the UPR 6th Division and a Polish garrison. Hold the town until relief arrives.',
        '1-ша Кінна армія Будьонного йде від Львова на Замостя, щоб ударити в тил польських військ. Замостя обороняють вояки 6-ї дивізії УНР і польська залога. Утримай місто, доки надійде відсіч.'),
      hist: N(
        'Od 28 do 31 sierpnia 1920 roku ok. 3,5 tysiąca obrońców — Ukraińcy płk. Bezruczki i oddziały polskie — odpierało szturmy konnicy Budionnego. Uporczywa obrona zatrzymała 1. Armię Konną już po przegranej przez bolszewików Bitwie Warszawskiej, a 31 sierpnia armia Budionnego została pobita pod Komarowem.',
        'From 28 to 31 August 1920 about 3,500 defenders — Bezruchko’s Ukrainians and Polish units — beat off the assaults of Budyonny’s cavalry. Their stubborn defence held up the 1st Cavalry Army after the Bolsheviks had already lost the Battle of Warsaw, and on 31 August Budyonny’s army was beaten at Komarów.',
        'З 28 по 31 серпня 1920 року близько 3,5 тисячі оборонців — українці полковника Безручка й польські частини — відбивали штурми кінноти Будьонного. Завзята оборона затримала 1-шу Кінну армію вже після програної більшовиками Варшавської битви, а 31 серпня армію Будьонного розбили під Комаровом.'),
      map: { w: 40, h: 26, seed: 422, f: [['village', 12, 13, 5, .55], ['trench', [[18, 5], [19, 13], [18, 21]]], ['field', 28, 6, 6], ['field', 28, 20, 6], ['road', [[0, 13], [40, 13]]], ['road', [[12, 13], [40, 3]]], ['swamp', 6, 22, 3], ['forest', 36, 22, 4]] },
      home: 'w',
      P: [['unr_pie', 17, 8], ['unr_pie', 17, 18], ['pol_pie20', 14, 13], ['ua_km', 18, 13], ['ua_art', 9, 13], ['taczanka', 12, 9], ['cmd', 10, 15, { name: N('płk Marko Bezruczko', 'Col. Marko Bezruchko', 'полк. Марко Безручко') }]],
      E: [['czerw_kaw', 33, 6, { ai: 'attack' }], ['czerw_kaw', 33, 20, { ai: 'attack' }], ['czerw', 36, 13, { ai: 'attack' }], ['czerw_km', 38, 10, { ai: 'attack' }]],
      R: [{ t: 80, side: 'E', u: [['czerw_kaw', 39, 3, { ai: 'attack' }]] }, { t: 150, side: 'E', u: [['czerw', 39, 20, { ai: 'attack' }], ['czerw_kaw', 39, 13, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 13, y: 13, r: 5, time: 270 },
    },
    {
      id: 'bazar', date: '1921-11-17', ec: N('Grigorij Kotowski', 'Grigory Kotovsky', 'Григорій Котовський'), dk: [2.16, 1.5], ll: [50.78, 28.65], hres: 'loss',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['czerw_kaw', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['czerw_kaw', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Drugi Pochód Zimowy', 'Second Winter Campaign', 'Другий зимовий похід'),
      brief: N(
        'Grupa Wołyńska gen. Jurka Tiutiunnyka przeszła granicę, by wzniecić powstanie przeciw bolszewikom. Pod Małymi Mińkami otacza ją konnica Kotowskiego. Przebij się na zachód — wyprowadź jak najwięcej ludzi.',
        'General Yurko Tiutiunnyk’s Volhynian Group has crossed the border to raise a revolt against the Bolsheviks. At Mali Mynky Kotovsky’s cavalry is surrounding it. Break out to the west — get out as many men as you can.',
        'Волинська група генерала Юрка Тютюнника перейшла кордон, щоб підняти повстання проти більшовиків. Під Малими Миньками її оточує кіннота Котовського. Прорвися на захід — виведи якомога більше людей.'),
      hist: N(
        'W listopadzie 1921 roku ok. tysiąca żołnierzy URL wyruszyło w rajd na sowiecką Ukrainę, licząc na powstanie chłopskie. 17 listopada pod Małymi Mińkami zostali okrążeni przez konnicę Kotowskiego. Uciec zdołało niewielu, w tym Tiutiunnyk. 22–23 listopada pod Bazarem rozstrzelano 359 jeńców — przed śmiercią zaśpiewali hymn „Szcze ne wmerła Ukrajina”.',
        'In November 1921 about a thousand UPR soldiers set out on a raid into Soviet Ukraine, hoping for a peasant rising. On 17 November at Mali Mynky they were surrounded by Kotovsky’s cavalry. Few escaped, Tiutiunnyk among them. On 22–23 November 359 prisoners were shot at Bazar — before death they sang the anthem "Shche ne vmerla Ukraina".',
        'У листопаді 1921 року близько тисячі вояків УНР вирушили в рейд на радянську Україну, сподіваючись на селянське повстання. 17 листопада під Малими Миньками їх оточила кіннота Котовського. Вирватися вдалося небагатьом, серед них Тютюнникові. 22–23 листопада під Базаром розстріляли 359 полонених — перед смертю вони заспівали гімн «Ще не вмерла Україна».'),
      map: { w: 40, h: 26, seed: 433, f: [['forest', 4, 6, 4], ['forest', 4, 20, 4], ['field', 16, 13, 7], ['village', 24, 13, 3, .4], ['forest', 32, 5, 4], ['swamp', 14, 22, 3], ['road', [[0, 13], [40, 13]]]] },
      home: 'e',
      P: [['unr_pie', 25, 10, { mor: 70 }], ['unr_pie', 25, 16, { mor: 70 }], ['koz_konni', 27, 11], ['koz_konni', 27, 15], ['taczanka', 23, 13], ['cmd', 26, 13, { name: N('gen. Jurko Tiutiunnyk', 'Gen. Yurko Tiutiunnyk', 'ген. Юрко Тютюнник') }]],
      E: [['czerw_kaw', 14, 2, { ai: 'attack', wakeT: 40 }], ['czerw_kaw', 14, 24, { ai: 'attack', wakeT: 60 }], ['czerw_km', 6, 9, { ai: 'hold' }]],
      R: [{ t: 60, side: 'E', u: [['czerw_kaw', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['czerw_kaw', 39, 22, { ai: 'attack' }]] }],
      obj: { type: 'escape', edge: 'w', min: .35 },
    },
  ],
});
