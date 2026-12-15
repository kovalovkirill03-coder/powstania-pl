const FL_TUR = ['#c8102e', '#f0f0f0'], FL_PLKOZ = ['#ffffff', '#cc2222', '#2f5fa8'];
CAMPAIGNS.push({
  id: '1621', years: '1621', region: 'PLUA', flagP: FL_PLKOZ, flagE: FL_TUR, gold0: 300,
  recruit: ['kozak_pie', 'kozak_jaz', 'kozak_art', 'piech_nm', 'pancerni'],
  title: N('Chocim 1621', 'Khotyn 1621', 'Хотин 1621'),
  intro: N(
    'Lato 1621 roku. Rok po klęsce pod Cecorą sułtan Osman II prowadzi nad Dniestr ogromną armię, by zgnieść Rzeczpospolitą. Hetman Jan Karol Chodkiewicz okopuje się pod twierdzą Chocim, a z Ukrainy nadciągają dziesiątki tysięcy Kozaków zaporoskich hetmana Piotra Konaszewicza-Sahajdacznego. Polacy i Kozacy stają ramię w ramię w ufortyfikowanym obozie — i muszą wytrzymać miesiąc szturmów.',
    'Summer 1621. A year after the disaster at Cecora, Sultan Osman II leads a huge army to the Dniester to crush the Commonwealth. Hetman Jan Karol Chodkiewicz digs in by the fortress of Khotyn, and tens of thousands of Zaporozhian Cossacks under Hetman Petro Konashevych-Sahaidachny arrive from Ukraine. Poles and Cossacks stand side by side in a fortified camp — and must endure a month of assaults.',
    'Літо 1621 року. Через рік після поразки під Цецорою султан Осман II веде над Дністер величезне військо, щоб розчавити Річ Посполиту. Гетьман Ян Кароль Ходкевич окопується під Хотинською фортецею, а з України надходять десятки тисяч запорозьких козаків гетьмана Петра Конашевича-Сагайдачного. Поляки й козаки стають пліч-о-пліч в укріпленому таборі — і мусять витримати місяць штурмів.'),
  about: N(
    '<p>Bitwa pod Chocimiem (2 września – 9 października 1621) była obroną ufortyfikowanego obozu nad Dniestrem. Wojsko polsko-litewskie liczyło ok. 35 tysięcy ludzi, a Kozacy Sahajdacznego ok. 30–40 tysięcy; armia osmańska była kilkakrotnie większa.</p><p>Kozacy rozłożyli się w osobnym, okopanym obozie i przyjęli pierwsze uderzenia. Taktyka sprzymierzonych opierała się na wałach i ogniu piechoty, kontratakach husarii w chwilach przełamania oraz kozackich nocnych wypadach do obozu tureckiego. Chodkiewicz zmarł w obozie 24 września; dowództwo objął Stanisław Lubomirski.</p><p>Wyczerpany Osman II zgodził się na pokój. Bitwa zatrzymała ekspansję osmańską na północ, a Sahajdaczny, ranny w czasie kampanii, zmarł kilka miesięcy później w Kijowie.</p>',
    '<p>The Battle of Khotyn (2 September – 9 October 1621) was the defence of a fortified camp on the Dniester. The Polish–Lithuanian army numbered about 35,000 men and Sahaidachny’s Cossacks about 30–40,000; the Ottoman army was several times larger.</p><p>The Cossacks camped in a separate entrenched camp and took the first blows. The allies’ tactics rested on ramparts and infantry fire, hussar counter-charges whenever the line broke, and Cossack night raids into the Ottoman camp. Chodkiewicz died in the camp on 24 September and Stanisław Lubomirski took command.</p><p>An exhausted Osman II agreed to peace. The battle stopped Ottoman expansion northwards; Sahaidachny, wounded during the campaign, died a few months later in Kyiv.</p>',
    '<p>Хотинська битва (2 вересня – 9 жовтня 1621) — оборона укріпленого табору над Дністром. Польсько-литовське військо налічувало близько 35 тисяч, козаки Сагайдачного — близько 30–40 тисяч; османська армія була в кілька разів більшою.</p><p>Козаки стали окремим окопаним табором і прийняли перші удари. Тактика союзників спиралася на вали й вогонь піхоти, контратаки гусарії в разі прориву та козацькі нічні вилазки до турецького табору. Ходкевич помер у таборі 24 вересня; командування перебрав Станіслав Любомирський.</p><p>Виснажений Осман II погодився на мир. Битва зупинила османську експансію на північ, а Сагайдачний, поранений під час кампанії, помер за кілька місяців у Києві.</p>'),
  outro: N(
    'Pokój chocimski przywrócił dawne granice. W Europie mówiono, że Rzeczpospolita i Kozacy zatrzymali potęgę, przed którą drżał cały kontynent. Sahajdaczny wrócił do Kijowa ciężko ranny i zmarł w kwietniu 1622 roku; Kozacy zaś liczyli na nagrodę i rozszerzenie rejestru — a gdy jej nie otrzymali, narastał konflikt, który wybuchnie w 1648 roku.',
    'The Peace of Khotyn restored the old borders. Europe said that the Commonwealth and the Cossacks had stopped a power the whole continent feared. Sahaidachny returned to Kyiv badly wounded and died in April 1622; the Cossacks hoped for reward and a larger register — and when they did not get it, the conflict that would explode in 1648 kept growing.',
    'Хотинський мир відновив давні кордони. У Європі казали, що Річ Посполита й козаки зупинили силу, перед якою тремтів увесь континент. Сагайдачний повернувся до Києва тяжко пораненим і помер у квітні 1622 року; козаки ж сподівалися на нагороду й розширення реєстру — а не отримавши її, накопичували кривди, що вибухнуть 1648 року.'),
  battles: [
    {
      id: 'chocim_koz', date: '1621-09-02', ec: N('sułtan Osman II', 'Sultan Osman II', 'султан Осман II'), dk: [4, 1.63], ll: [48.52, 26.5], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['sipah', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['janczar', 39, 22, { ai: 'attack' }]] }] }],
      name: N('Obóz kozacki', 'The Cossack Camp', 'Козацький табір'),
      brief: N(
        'Turcy uderzają najpierw na obóz kozacki, który nie zdążył się jeszcze w pełni okopać. Trzymaj wały ogniem piechoty z taboru, nie wychodź w pole przed czasem. Gdy szturm się załamie — możesz kontratakować.',
        'The Turks strike first at the Cossack camp, which has not yet fully dug in. Hold the ramparts with infantry fire from the wagon-fort and don’t go into the open too early. When the assault breaks — you may counter-attack.',
        'Турки б’ють насамперед по козацькому табору, що ще не встиг як слід окопатися. Тримай вали вогнем піхоти з табору, не виходь у поле передчасно. Коли штурм захлинеться — можеш контратакувати.'),
      hist: N(
        '2 września 1621 roku, zaraz po nadejściu armii osmańskiej, janczarzy i spahisi uderzyli na obóz kozacki. Kozacy odparli szturm ogniem zza wozów i wałów, a potem rzucili się w pościg aż do obozu tureckiego, skąd o zmroku wrócili z łupami.',
        'On 2 September 1621, right after the Ottoman army arrived, janissaries and sipahis attacked the Cossack camp. The Cossacks beat off the assault with fire from behind wagons and ramparts, then pursued the enemy right into the Ottoman camp and returned at dusk with booty.',
        '2 вересня 1621 року, щойно підійшла османська армія, яничари й сипаги вдарили на козацький табір. Козаки відбили штурм вогнем з-за возів і валів, а тоді кинулися в погоню аж до турецького табору, звідки повернулися затемна зі здобиччю.'),
      map: { w: 40, h: 26, seed: 1621, f: [['trench', [[14, 4], [15, 13], [14, 22]]], ['field', 26, 13, 8], ['hill', 30, 6, 2], ['swamp', 4, 22, 3], ['forest', 36, 22, 4], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['kozak_pie', 13, 7], ['kozak_pie', 13, 13], ['kozak_pie', 13, 19], ['kozak_art', 9, 13], ['kozak_jaz', 6, 6], ['cmd', 8, 15, { name: N('hetman Piotr Sahajdaczny', 'Hetman Petro Sahaidachny', 'гетьман Петро Сагайдачний') }]],
      E: [['janczar', 27, 9, { ai: 'attack' }], ['janczar', 27, 17, { ai: 'attack' }], ['sipah', 31, 4, { ai: 'attack' }], ['sipah', 31, 22, { ai: 'attack', wakeT: 30 }], ['tur_art', 33, 13, { ai: 'hold' }]],
      R: [{ t: 90, side: 'E', u: [['janczar', 39, 13, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 12, y: 13, r: 5, time: 220 },
    },
    {
      id: 'chocim_wal', date: '1621-09-07', ec: N('sułtan Osman II', 'Sultan Osman II', 'султан Осман II'), dk: [4, 1.88], ll: [48.53, 26.48], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['sipah', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['janczar', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Przełamanie wału', 'The Breach', 'Прорив валу'),
      brief: N(
        'Turcy atakują wszystkie odcinki naraz i przedarli się przez główny wał. Piechota i Kozacy muszą zatrzymać napór, a Chodkiewicz zbiera husarię do kontrataku. Wytrzymaj — a potem razem z husarią wyrzuć wroga za wały.',
        'The Turks attack every sector at once and have broken through the main rampart. Infantry and Cossacks must stop the push while Chodkiewicz gathers the hussars for a counter-attack. Hold on — then throw the enemy back over the walls together with the hussars.',
        'Турки атакують усі ділянки одночасно й прорвалися через головний вал. Піхота й козаки мусять зупинити натиск, а Ходкевич збирає гусарію до контратаки. Витримай — а тоді разом із гусарією викинь ворога за вали.'),
      hist: N(
        '7 września 1621 roku Turcy uderzyli jednocześnie na obóz kozacki, polski i litewski. Po raz pierwszy sforsowali główny wał. Sytuację uratował kontratak husarii i Kozaków prowadzony przez samego Chodkiewicza — wróg został odrzucony z ciężkimi stratami.',
        'On 7 September 1621 the Turks struck the Cossack, Polish and Lithuanian camps at once. For the first time they forced the main rampart. The situation was saved by a counter-attack of hussars and Cossacks led by Chodkiewicz himself — the enemy was thrown back with heavy losses.',
        '7 вересня 1621 року турки вдарили одночасно на козацький, польський і литовський табори. Уперше вони подолали головний вал. Становище врятувала контратака гусарії й козаків на чолі з самим Ходкевичем — ворога відкинуто з великими втратами.'),
      map: { w: 40, h: 26, seed: 1622, f: [['trench', [[18, 3], [19, 10]]], ['trench', [[19, 16], [18, 23]]], ['field', 30, 13, 7], ['rect', 4, 10, 8, 16, 'h'], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['piech_nm', 16, 8], ['kozak_pie', 16, 18], ['kozak_pie', 13, 13], ['koron_art', 8, 8], ['cmd', 6, 18, { name: N('hetman Jan Karol Chodkiewicz', 'Hetman Jan Karol Chodkiewicz', 'гетьман Ян Кароль Ходкевич') }]],
      E: [['janczar', 22, 13, { ai: 'attack' }], ['janczar', 26, 9, { ai: 'attack' }], ['janczar', 26, 17, { ai: 'attack' }], ['sipah', 32, 13, { ai: 'attack', wakeT: 40 }], ['tur_art', 35, 8, { ai: 'hold' }]],
      R: [{ t: 70, side: 'P', msg: N('Chodkiewicz prowadzi husarię i Kozaków do kontrataku!', 'Chodkiewicz leads the hussars and Cossacks in a counter-attack!', 'Ходкевич веде гусарію й козаків у контратаку!'), u: [['husaria', 2, 10], ['husaria', 2, 16], ['kozak_jaz', 2, 4]] }],
      obj: { type: 'rout' },
    },
    {
      id: 'chocim_noc', date: '1621-09-18', ec: N('sułtan Osman II', 'Sultan Osman II', 'султан Осман II'), dk: [4, 2.88], ll: [48.5, 26.55], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['sipah', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['janczar', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Nocny wypad', 'Night Raid', 'Нічна вилазка'),
      brief: N(
        'Noc. Kozacy po cichu przeprawiają się ku obozowi tureckiemu nad Dniestrem. Wróg śpi — uderz, zanim się zorganizuje, zagwoźdź działa i wycofaj się z łupem.',
        'Night. The Cossacks quietly steal towards the Ottoman camp on the Dniester. The enemy is asleep — strike before he can organise, spike the guns and withdraw with the booty.',
        'Ніч. Козаки нишком підбираються до турецького табору над Дністром. Ворог спить — удар, поки він не отямився, заклепай гармати й відійди зі здобиччю.'),
      hist: N(
        'Nocą 18 września 1621 roku Kozacy wdarli się do obozu osmańskiego nad Dniestrem. Atak się udał — Turcy ponieśli ciężkie straty, a Kozacy wrócili z łupem. Podobny wypad powtórzyli w nocy z 21 na 22 września. Takie napady odbierały wrogowi sen i ducha.',
        'On the night of 18 September 1621 the Cossacks burst into the Ottoman camp on the Dniester. The attack succeeded — the Turks suffered heavy losses and the Cossacks came back with booty. They repeated the raid on the night of 21–22 September. Such raids robbed the enemy of sleep and spirit.',
        'Уночі 18 вересня 1621 року козаки вдерлися до османського табору над Дністром. Напад удався — турки зазнали великих втрат, а козаки повернулися зі здобиччю. Подібну вилазку повторили в ніч на 22 вересня. Такі напади позбавляли ворога сну й духу.'),
      map: { w: 40, h: 26, seed: 1623, f: [['forest', 6, 6, 5], ['forest', 6, 20, 5], ['field', 18, 13, 6], ['village', 30, 13, 5, .35], ['swamp', 38, 22, 3]] },
      home: 'w',
      P: [['kozak_pie', 8, 10], ['kozak_pie', 8, 16], ['kozak_pie', 5, 13], ['kozak_jaz', 4, 4], ['cmd', 3, 18, { name: N('hetman Piotr Sahajdaczny', 'Hetman Petro Sahaidachny', 'гетьман Петро Сагайдачний') }]],
      E: [['janczar', 26, 9, { ai: 'hold', mor: 55 }], ['janczar', 26, 17, { ai: 'hold', mor: 55 }], ['tur_art', 28, 12, { ai: 'hold' }], ['tur_art', 28, 14, { ai: 'hold' }], ['sipah', 36, 5, { ai: 'attack', wakeT: 60, mor: 55 }]],
      ev: [{ t: 25, type: 'panic', side: 'E', v: 20, msg: N('Alarm w obozie tureckim — zaspani żołnierze w zamęcie!', 'Alarm in the Ottoman camp — sleepy soldiers in confusion!', 'Тривога в турецькому таборі — заспані вояки в сум’ятті!') }],
      obj: { type: 'guns' },
    },
  ],
});
