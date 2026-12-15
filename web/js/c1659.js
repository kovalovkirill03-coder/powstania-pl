const FL_MOS = ['#e8c440', '#111111'];
CAMPAIGNS.push({
  id: '1659', years: '1659', region: 'PLUA', flagP: ['#2f5fa8', '#e8c440', '#cc2222'], flagE: FL_MOS, gold0: 300,
  recruit: ['kozak_pie', 'kozak_jaz', 'kozak_art', 'dragon', 'pancerni'],
  title: N('Konotop 1659', 'Konotop 1659', 'Конотоп 1659'),
  intro: N(
    'Rok 1659. Hetman Iwan Wyhowski zerwał z Moskwą i zawarł z Rzecząpospolitą unię hadziacką — Hetmanat miał wejść do niej jako trzecia, równorzędna część: Księstwo Ruskie. Car wysłał na Ukrainę wielką armię kniazia Aleksego Trubeckiego. Moskwa oblega Konotop. Kozacy Wyhowskiego, oddziały polskie i najemne oraz sprzymierzeni Tatarzy krymscy ruszają na odsiecz.',
    'The year 1659. Hetman Ivan Vyhovsky has broken with Moscow and made the Union of Hadiach with the Commonwealth — the Hetmanate was to join it as a third, equal part: the Grand Duchy of Ruthenia. The Tsar has sent a great army under Prince Aleksey Trubetskoy into Ukraine. Moscow is besieging Konotop. Vyhovsky’s Cossacks, Polish and mercenary units and the allied Crimean Tatars march to the rescue.',
    '1659 рік. Гетьман Іван Виговський розірвав із Москвою й уклав із Річчю Посполитою Гадяцьку унію — Гетьманщина мала ввійти до неї третьою, рівноправною частиною: Великим князівством Руським. Цар вислав в Україну велике військо князя Олексія Трубецького. Москва облягає Конотоп. Козаки Виговського, польські й найманські загони та союзні кримські татари рушають на відсіч.'),
  about: N(
    '<p>Unia hadziacka (1658) była próbą przekształcenia Rzeczypospolitej Obojga Narodów w Rzeczpospolitą Trojga Narodów — polskiego, litewskiego i ruskiego. Jej obrońcą był hetman Iwan Wyhowski, następca Chmielnickiego.</p><p>Pod Konotopem (czerwiec–lipiec 1659) Kozacy, oddziały polskie i najemne oraz Tatarzy chana Mehmeda IV Gireja rozbili kawalerię moskiewską. Kluczem była zasadzka: Wyhowski upozorował ucieczkę, a zalana nocą dolina rzeki Sosnówki unieruchomiła ciężką jazdę wroga.</p><p>Zwycięstwo nie uratowało jednak unii: w Hetmanacie wybuchł bunt przeciw Wyhowskiemu, który musiał oddać buławę. Sejm okroił postanowienia unii, a Ukraina pogrążyła się w Ruinie.</p>',
    '<p>The Union of Hadiach (1658) was an attempt to turn the Commonwealth of Two Nations into a Commonwealth of Three — Polish, Lithuanian and Ruthenian. Its champion was Hetman Ivan Vyhovsky, Khmelnytsky’s successor.</p><p>At Konotop (June–July 1659) the Cossacks, Polish and mercenary units and the Tatars of Khan Mehmed IV Giray destroyed the Muscovite cavalry. The key was an ambush: Vyhovsky feigned flight, and the valley of the Sosnivka, flooded overnight, trapped the enemy’s heavy horse.</p><p>The victory did not save the union, however: a revolt broke out in the Hetmanate against Vyhovsky, who had to give up the mace. The Sejm cut down the union’s terms, and Ukraine sank into the Ruin.</p>',
    '<p>Гадяцька унія (1658) — спроба перетворити Річ Посполиту Обох Народів на Річ Посполиту Трьох Народів — польського, литовського й руського. Її оборонцем був гетьман Іван Виговський, наступник Хмельницького.</p><p>Під Конотопом (червень–липень 1659) козаки, польські й найманські загони та татари хана Мехмеда IV Гірея розгромили московську кінноту. Ключем стала засідка: Виговський удав утечу, а затоплена вночі долина річки Соснівки знерухомила важку кінноту ворога.</p><p>Та перемога не врятувала унії: у Гетьманщині спалахнув бунт проти Виговського, і він мусив зректися булави. Сейм урізав умови унії, а Україна поринула в Руїну.</p>'),
  outro: N(
    'Wieść o Konotopie wywołała w Moskwie popłoch — zaczęto umacniać stolicę. Ale już jesienią 1659 roku część starszyzny zbuntowała się przeciw Wyhowskiemu, a nowym hetmanem został Jurij Chmielnicki. Unia hadziacka pozostała niespełnioną wizją wspólnego państwa Polaków, Litwinów i Rusinów.',
    'News of Konotop caused panic in Moscow — the capital’s defences were strengthened. Yet by autumn 1659 part of the Cossack officers rebelled against Vyhovsky and Yurii Khmelnytsky became hetman. The Union of Hadiach remained an unfulfilled vision of a common state of Poles, Lithuanians and Ruthenians.',
    'Звістка про Конотоп викликала в Москві паніку — почали зміцнювати столицю. Але вже восени 1659 року частина старшини збунтувалася проти Виговського, і гетьманом став Юрій Хмельницький. Гадяцька унія залишилася нездійсненою мрією про спільну державу поляків, литовців і русинів.'),
  battles: [
    {
      id: 'konotop_obl', date: '1659-05-20', ec: N('kniaź Aleksy Trubecki', 'Prince Aleksey Trubetskoy', 'князь Олексій Трубецький'), dk: [4, 2], ll: [51.24, 33.2], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['mos_jaz', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['strzelec_mos', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Oblężenie Konotopu', 'Siege of Konotop', 'Облога Конотопа'),
      brief: N(
        'Pułkownik nieżyński Hryhorij Hulanicki z kilkoma tysiącami Kozaków broni Konotopu przed wielokrotnie silniejszą armią Trubeckiego. Trzymaj wały i odpieraj szturmy, dopóki hetman nie przyjdzie z odsieczą.',
        'Colonel Hryhorii Hulianytsky of Nizhyn with a few thousand Cossacks defends Konotop against Trubetskoy’s far stronger army. Hold the ramparts and beat off the assaults until the hetman comes to the rescue.',
        'Ніжинський полковник Григорій Гуляницький із кількома тисячами козаків обороняє Конотоп від у кілька разів сильнішого війська Трубецького. Тримай вали й відбивай штурми, доки гетьман не прийде на відсіч.'),
      hist: N(
        'Od kwietnia 1659 roku Konotop był oblężony przez armię moskiewską. Załoga Hulanickiego przez ok. 70 dni odpierała szturmy, robiła wypady i naprawiała nocą zburzone wały. Oblężenie związało siły Trubeckiego i dało Wyhowskiemu czas na zebranie sprzymierzeńców.',
        'From April 1659 Konotop was besieged by the Muscovite army. Hulianytsky’s garrison beat off assaults for about 70 days, made sorties and repaired the battered ramparts at night. The siege tied down Trubetskoy’s forces and gave Vyhovsky time to gather his allies.',
        'Від квітня 1659 року Конотоп облягало московське військо. Залога Гуляницького близько 70 днів відбивала штурми, робила вилазки й ночами лагодила зруйновані вали. Облога скувала сили Трубецького й дала Виговському час зібрати союзників.'),
      map: { w: 40, h: 26, seed: 1659, f: [['village', 10, 13, 5, .55], ['trench', [[15, 5], [16, 13], [15, 21]]], ['field', 28, 8, 6], ['field', 28, 19, 6], ['swamp', 4, 22, 3], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kozak_pie', 14, 8], ['kozak_pie', 14, 18], ['kozak_pie', 11, 13], ['kozak_art', 8, 11], ['cmd', 7, 15, { name: N('płk Hryhorij Hulanicki', 'Col. Hryhorii Hulianytsky', 'полк. Григорій Гуляницький') }]],
      E: [['strzelec_mos', 26, 8, { ai: 'attack' }], ['strzelec_mos', 26, 18, { ai: 'attack' }], ['mos_art', 32, 13, { ai: 'hold' }], ['mos_jaz', 33, 4, { ai: 'attack', wakeT: 50 }]],
      R: [{ t: 100, side: 'E', u: [['strzelec_mos', 39, 13, { ai: 'attack' }], ['mos_jaz', 39, 22, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 10, y: 13, r: 5, time: 260 },
    },
    {
      id: 'sosnowka', date: '1659-07-08', ec: N('kniaź Semen Pożarski', 'Prince Semyon Pozharsky', 'князь Семен Пожарський'), dk: [4, 2.5], ll: [51.2, 33.35], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['mos_jaz', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['strzelec_mos', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Zasadzka nad Sosnówką', 'Ambush on the Sosnivka', 'Засідка над Соснівкою'),
      brief: N(
        'Plan hetmana: jazda kozacka zaczepi obóz kniazia Pożarskiego i upozoruje ucieczkę za rzekę. Nocą rozebrano most i spiętrzono wodę — łąki w dolinie zamieniły się w bagno. Wciągnij moskiewską jazdę w dolinę, a gdy ugrzęźnie, z zachodu uderzą główne siły, a ze wschodu Tatarzy chana.',
        'The hetman’s plan: the Cossack horse will provoke Prince Pozharsky’s camp and feign flight across the river. At night the bridge was taken down and the water dammed — the meadows in the valley have turned into bog. Draw the Muscovite horse into the valley, and when it gets stuck the main force will strike from the west and the Khan’s Tatars from the east.',
        'План гетьмана: козацька кіннота зачепить табір князя Пожарського й удасть утечу за річку. Уночі розібрали міст і загатили воду — луки в долині перетворилися на багно. Заведи московську кінноту в долину, а коли вона загрузне, із заходу вдарять головні сили, а зі сходу — татари хана.'),
      hist: N(
        'Pod koniec czerwca 1659 roku (według kalendarza juliańskiego) Wyhowski z niewielkim oddziałem zaatakował obóz moskiewski i rzucił się do pozornej ucieczki. Kniaź Semen Pożarski ruszył w pościg przez Sosnówkę. Ciężka jazda ugrzęzła w zalanej nocą dolinie; na sygnał trzech strzałów armatnich Kozacy, Polacy i najemnicy uderzyli od frontu, a Tatarzy z zasadzki od tyłu. Kawaleria moskiewska została zniszczona, a Pożarski dostał się do niewoli.',
        'At the end of June 1659 (Julian calendar) Vyhovsky attacked the Muscovite camp with a small force and broke into feigned flight. Prince Semyon Pozharsky pursued across the Sosnivka. His heavy horse got stuck in the valley flooded overnight; at the signal of three cannon shots the Cossacks, Poles and mercenaries struck from the front and the Tatars from ambush in the rear. The Muscovite cavalry was destroyed and Pozharsky was captured.',
        'Наприкінці червня 1659 року (за юліанським календарем) Виговський із невеликим загоном атакував московський табір і кинувся в удавану втечу. Князь Семен Пожарський погнався через Соснівку. Важка кіннота загрузла в затопленій уночі долині; на сигнал трьох гарматних пострілів козаки, поляки й найманці вдарили з фронту, а татари із засідки — з тилу. Московську кінноту знищено, а Пожарського взято в полон.'),
      map: { w: 40, h: 26, seed: 1660, f: [['swamp', 20, 13, 5], ['swamp', 20, 6, 3], ['swamp', 20, 20, 3], ['field', 30, 13, 6], ['village', 8, 13, 3, .4], ['forest', 8, 3, 4], ['forest', 8, 23, 4], ['forest', 36, 23, 3], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kozak_jaz', 26, 11, { mor: 75 }], ['kozak_jaz', 26, 15, { mor: 75 }], ['kozak_pie', 9, 9], ['kozak_pie', 9, 17], ['dragon', 6, 13], ['pancerni', 5, 5], ['kozak_art', 4, 13], ['cmd', 4, 16, { name: N('hetman Iwan Wyhowski', 'Hetman Ivan Vyhovsky', 'гетьман Іван Виговський') }]],
      E: [['mos_jaz', 33, 9, { ai: 'attack' }], ['mos_jaz', 33, 17, { ai: 'attack' }], ['mos_jaz', 36, 13, { ai: 'attack' }], ['mos_jaz', 36, 5, { ai: 'attack' }], ['mos_jaz', 36, 21, { ai: 'attack' }], ['strzelec_mos', 38, 13, { ai: 'attack', wakeT: 40 }], ['mos_art', 39, 9, { ai: 'hold' }]],
      ev: [{ t: 60, type: 'panic', side: 'E', v: 30, msg: N('Jazda moskiewska grzęźnie w zalanej dolinie! Trzy strzały armatnie — sygnał do ataku!', 'The Muscovite horse is stuck in the flooded valley! Three cannon shots — the signal to attack!', 'Московська кіннота грузне в затопленій долині! Три гарматні постріли — сигнал до атаки!'), cls: 'good' }],
      R: [{ t: 65, side: 'P', msg: N('Tatarzy chana Mehmeda Gireja uderzają z zasadzki od tyłu!', 'Khan Mehmed Giray’s Tatars strike from ambush in the rear!', 'Татари хана Мехмеда Гірея вдаряють із засідки з тилу!'), u: [['tatar', 39, 6], ['tatar', 39, 20]] }],
      obj: { type: 'rout' },
    },
    {
      id: 'konotop_odw', date: '1659-07-10', ec: N('kniaź Aleksy Trubecki', 'Prince Aleksey Trubetskoy', 'князь Олексій Трубецький'), dk: [1.56, 1], ll: [51.3, 33.5], hres: 'draw',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['mos_jaz', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['strzelec_mos', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Odwrót Trubeckiego', 'Trubetskoy’s Retreat', 'Відступ Трубецького'),
      brief: N(
        'Po klęsce Pożarskiego Trubecki zwinął oblężenie i cofa się w taborze ku Putywlowi. Ścigaj go, rozbij osłonę i zdobądź działa, zanim tabor ujdzie za granicę.',
        'After Pozharsky’s defeat Trubetskoy has lifted the siege and is retreating in a wagon-fort towards Putyvl. Pursue him, break the escort and take the guns before the column escapes over the border.',
        'Після розгрому Пожарського Трубецький зняв облогу й відступає табором на Путивль. Пожени його, розбий заслін і захопи гармати, перш ніж табір вислизне за кордон.'),
      hist: N(
        'Widząc klęskę swojej jazdy, Trubecki tego samego wieczoru zwinął oblężenie Konotopu i zaczął odwrót w szyku taborowym. Kozacy i Tatarzy ścigali go aż do granicy, zadając straty, ale zwartego taboru z artylerią nie zdołali rozbić — główna armia moskiewska dotarła do Putywla.',
        'Seeing his cavalry destroyed, Trubetskoy lifted the siege of Konotop that same evening and began to retreat in wagon-fort formation. The Cossacks and Tatars pursued him to the border, inflicting losses, but could not break the compact wagon-fort with its artillery — the main Muscovite army reached Putyvl.',
        'Побачивши загибель своєї кінноти, Трубецький того ж вечора зняв облогу Конотопа й почав відступ табором. Козаки й татари гнали його до кордону, завдаючи втрат, але щільного табору з артилерією розбити не змогли — головне московське військо дійшло до Путивля.'),
      map: { w: 40, h: 26, seed: 1661, f: [['field', 20, 13, 9], ['forest', 6, 4, 4], ['forest', 34, 22, 5], ['hill', 26, 6, 2], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kozak_jaz', 6, 8], ['kozak_jaz', 6, 18], ['tatar', 4, 3], ['kozak_pie', 8, 13], ['kozak_art', 3, 13], ['cmd', 3, 16, { name: N('hetman Iwan Wyhowski', 'Hetman Ivan Vyhovsky', 'гетьман Іван Виговський') }]],
      E: [['strzelec_mos', 26, 10, { ai: 'hold' }], ['strzelec_mos', 26, 16, { ai: 'hold' }], ['strzelec_mos', 29, 13, { ai: 'hold' }], ['mos_art', 31, 11, { ai: 'hold' }], ['mos_art', 31, 15, { ai: 'hold' }], ['mos_art', 34, 13, { ai: 'hold' }], ['mos_jaz', 32, 6, { ai: 'attack', wakeT: 40 }], ['mos_jaz', 36, 22, { ai: 'attack', wakeT: 90, men: 30, mor: 50 }]],
      obj: { type: 'guns' },
    },
  ],
});
