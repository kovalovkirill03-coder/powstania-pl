CAMPAIGNS.push({
  id: '1683', years: '1683', region: 'PLUA', flagP: ['#ffffff', '#cc2222', '#2f5fa8'], flagE: FL_TUR, gold0: 320,
  recruit: ['piech_nm', 'dragon', 'pancerni', 'kozak_pie', 'koron_art'],
  title: N('Wiedeń 1683', 'Vienna 1683', 'Відень 1683'),
  intro: N(
    'Lato 1683 roku. Ponad stutysięczna armia wezyra Kara Mustafy oblega Wiedeń. Miasto słabnie, a odsiecz zbiera się powoli. Król Jan III Sobieski prowadzi wojsko Rzeczypospolitej — a z oblężonego miasta przez tureckie linie przekrada się posłaniec, Rusin spod Sambora, Jerzy Kulczycki.',
    'Summer 1683. Grand Vizier Kara Mustafa’s army of over a hundred thousand is besieging Vienna. The city is weakening and the relief army gathers slowly. King Jan III Sobieski leads the army of the Commonwealth — and out of the besieged city a messenger steals through the Turkish lines: Yurii Kulchytsky, a Ruthenian from near Sambir.',
    'Літо 1683 року. Понад стотисячне військо великого візира Кара-Мустафи облягає Відень. Місто слабне, а відсіч збирається повільно. Король Ян III Собеський веде військо Речі Посполитої — а з обложеного міста крізь турецькі лінії пробирається посланець, русин з-під Самбора Юрій Кульчицький.'),
  about: N(
    '<p>Odsiecz wiedeńska (12 września 1683) była największą bitwą kawaleryjską epoki. Sprzymierzona armia cesarska, niemiecka i polska pod naczelnym dowództwem Jana III Sobieskiego zeszła ze wzgórz Lasu Wiedeńskiego i rozbiła wojska osmańskie oblegające miasto.</p><p>Polska piechota i dragonia oczyszczały wąwozy i winnice, by otworzyć drogę jeździe. Po południu nastąpiła szarża kilkunastu tysięcy jeźdźców z husarią na czele, która przełamała Turków i zdobyła obóz wezyra.</p><p>Jerzy Franciszek Kulczycki pochodził ze wsi Kulczyce pod Samborem. Przebrany za Turka przekradł się w sierpniu przez linie oblężnicze z wiadomościami. Według niektórych źródeł wcześniej służył u Kozaków zaporoskich. Legenda przypisuje mu założenie jednej z pierwszych kawiarni w Wiedniu. Udział regularnych pułków zaporoskich pod samym Wiedniem jest niepewny; w tym samym roku jednak hetman Stefan Kunicki na prośbę Sobieskiego poprowadził Kozaków na Mołdawię i Budziak, wiążąc siły tatarskie.</p>',
    '<p>The Relief of Vienna (12 September 1683) was the greatest cavalry battle of its age. The allied Imperial, German and Polish army under the overall command of Jan III Sobieski came down from the hills of the Vienna Woods and smashed the Ottoman army besieging the city.</p><p>Polish infantry and dragoons cleared the ravines and vineyards to open the way for the horse. In the afternoon came the charge of well over ten thousand riders, led by the hussars, which broke the Turks and took the Vizier’s camp.</p><p>Yurii Frants Kulchytsky came from the village of Kulchytsi near Sambir. Disguised as a Turk he slipped through the siege lines in August with news. Some sources say he had earlier served with the Zaporozhian Cossacks. Legend credits him with founding one of Vienna’s first coffee houses. Whether regular Zaporozhian regiments fought at Vienna itself is uncertain; in the same year, however, Hetman Stefan Kunytsky, at Sobieski’s request, led the Cossacks into Moldavia and the Budjak, tying down the Tatars.</p>',
    '<p>Віденська відсіч (12 вересня 1683) була найбільшою кінною битвою своєї доби. Союзне цісарське, німецьке й польське військо під загальним проводом Яна III Собеського зійшло з пагорбів Віденського лісу й розгромило османську армію, що облягала місто.</p><p>Польська піхота й драгуни очищали яри й виноградники, щоб відкрити шлях кінноті. Пополудні настала атака понад десяти тисяч вершників на чолі з гусарією, яка зламала турків і здобула табір візира.</p><p>Юрій Франц Кульчицький походив із села Кульчиці під Самбором. Перебравшись за турка, він у серпні прокрався крізь облогові лінії з вістями. За деякими джерелами, раніше він служив у запорозьких козаків. Легенда приписує йому заснування однієї з перших кав’ярень Відня. Участь регулярних запорозьких полків під самим Віднем непевна; однак того ж року гетьман Стефан Куницький на прохання Собеського повів козаків на Молдову й Буджак, скувавши татарські сили.</p>'),
  outro: N(
    'Sobieski pisał do królowej: „Venimus, vidimus, Deus vicit”. Klęska pod Wiedniem rozpoczęła długi odwrót Imperium Osmańskiego z Europy Środkowej. W wojnie, która potem nastąpiła, Kozacy znów walczyli u boku wojsk królewskich na Mołdawii i nad Dniestrem.',
    'Sobieski wrote to the queen: “Venimus, vidimus, Deus vicit”. The defeat at Vienna began the Ottoman Empire’s long retreat from Central Europe. In the war that followed, the Cossacks again fought beside the royal army in Moldavia and on the Dniester.',
    'Собеський писав королеві: «Venimus, vidimus, Deus vicit». Поразка під Віднем започаткувала довгий відступ Османської імперії з Центральної Європи. У війні, що настала потім, козаки знову воювали пліч-о-пліч із королівським військом у Молдові й над Дністром.'),
  battles: [
    {
      id: 'kulczycki', date: '1683-08-13', ec: N('wezyr Kara Mustafa', 'Vizier Kara Mustafa', 'візир Кара-Мустафа'), dk: [4, 7.28], ll: [48.21, 16.37], hres: 'win',
      hard: [null, { R: [{ t: 140, side: 'E', u: [['janczar', 0, 4, { ai: 'attack' }]] }] }],
      name: N('Misja Kulczyckiego', 'Kulchytsky’s Mission', 'Місія Кульчицького'),
      brief: N(
        'Kulczycki w tureckim przebraniu i jego towarzysz muszą przejść przez obozy oblężnicze na wschód, do wojsk cesarskich. Omijaj posterunki, nie wdawaj się w walkę — patrole spahisów krążą po polach.',
        'Kulchytsky in Turkish disguise and his companion must cross the siege camps to the east, to the Imperial army. Avoid the outposts and don’t get into a fight — sipahi patrols roam the fields.',
        'Кульчицький у турецькому вбранні та його супутник мусять пройти крізь облогові табори на схід, до цісарського війська. Обминай застави, не вплутуйся в бій — полями гасають роз’їзди сипагів.'),
      hist: N(
        '13 sierpnia 1683 roku Jerzy Kulczycki, znający język i obyczaje tureckie, wyszedł z oblężonego Wiednia w przebraniu wraz ze sługą. Przekradł się przez obozy osmańskie, dotarł do księcia Karola Lotaryńskiego i wrócił do miasta z wiadomością, że nadchodzi odsiecz.',
        'On 13 August 1683 Yurii Kulchytsky, who knew Turkish language and customs, left besieged Vienna in disguise with a servant. He crept through the Ottoman camps, reached Duke Charles of Lorraine and came back to the city with news that relief was coming.',
        '13 серпня 1683 року Юрій Кульчицький, що знав турецьку мову й звичаї, вийшов з обложеного Відня перевдягненим разом зі слугою. Він прокрався крізь османські табори, дістався до герцога Карла Лотаринзького й повернувся до міста з вісткою, що надходить відсіч.'),
      map: { w: 40, h: 26, seed: 1683, f: [['village', 3, 13, 3, .6], ['field', 14, 8, 5], ['field', 14, 19, 5], ['village', 22, 6, 2.5, .3], ['village', 22, 20, 2.5, .3], ['forest', 30, 13, 5], ['forest', 36, 4, 4], ['swamp', 26, 13, 2]] },
      home: 'w',
      P: [['cmd', 4, 12, { name: N('Jerzy Kulczycki', 'Yurii Kulchytsky', 'Юрій Кульчицький') }], ['kozak_pie', 4, 14, { men: 12, name: N('Kulczycki i sługa', 'Kulchytsky and servant', 'Кульчицький і слуга') }]],
      E: [['janczar', 22, 4, { ai: 'hold', men: 30 }], ['janczar', 22, 22, { ai: 'hold', men: 30 }], ['sipah', 20, 1, { ai: 'hold', men: 20 }], ['sipah', 36, 25, { ai: 'hold', men: 20 }]],
      obj: { type: 'escape', edge: 'e', min: .5 },
    },
    {
      id: 'kahlenberg', date: '1683-09-12', ec: N('wezyr Kara Mustafa', 'Vizier Kara Mustafa', 'візир Кара-Мустафа'), dk: [0.75, 0.25], ll: [48.27, 16.33], hres: 'win',
      hard: [null, { limit: 480 }],
      name: N('Wąwozy Lasu Wiedeńskiego', 'Ravines of the Vienna Woods', 'Яри Віденського лісу'),
      brief: N(
        'Rano piechota i dragonia muszą zejść wąwozami i przez winnice, wypierając janczarów z zabudowań. Bez tego husaria nie rozwinie się do szarży. Zajmij przedpole u wylotu wąwozu.',
        'In the morning the infantry and dragoons must descend through the ravines and vineyards, driving the janissaries out of the buildings. Without this the hussars cannot deploy to charge. Take the ground at the mouth of the ravine.',
        'Уранці піхота й драгуни мусять спуститися ярами й виноградниками, вибиваючи яничарів із будівель. Без цього гусарія не розгорнеться до атаки. Займи передпілля біля виходу з яру.'),
      hist: N(
        '12 września od świtu wojska sprzymierzone schodziły ze wzgórz Kahlenberg i Leopoldsberg. Teren był pocięty wąwozami, winnicami i murkami, którymi Turcy się bronili. Polska piechota i dragoni na prawym skrzydle przez kilka godzin oczyszczali drogę, by jazda mogła wyjść na równinę.',
        'From dawn on 12 September the allied armies came down from the Kahlenberg and Leopoldsberg. The ground was cut by ravines, vineyards and low walls, which the Turks used for defence. On the right wing Polish infantry and dragoons spent hours clearing the way so the horse could reach the plain.',
        '12 вересня від світанку союзні війська спускалися з пагорбів Каленберг і Леопольдсберг. Місцевість була порізана ярами, виноградниками й мурами, за якими боронилися турки. Польська піхота й драгуни на правому крилі кілька годин розчищали дорогу, щоб кіннота могла вийти на рівнину.'),
      map: { w: 40, h: 26, seed: 1684, f: [['forest', 6, 6, 6, .85], ['forest', 6, 20, 6, .85], ['hill', 4, 13, 3], ['village', 22, 13, 3, .45], ['field', 30, 6, 5], ['field', 30, 20, 5], ['rect', 18, 6, 20, 9, 'h'], ['road', [[0, 13], [40, 13]]]] },
      home: 'w',
      P: [['piech_nm', 8, 10], ['piech_nm', 8, 16], ['dragon', 6, 13], ['koron_art', 3, 13], ['pancerni', 3, 4], ['cmd', 3, 17, { name: N('król Jan III Sobieski', 'King Jan III Sobieski', 'король Ян III Собеський') }]],
      E: [['janczar', 21, 11, { ai: 'hold' }], ['janczar', 21, 16, { ai: 'hold' }], ['janczar', 19, 7, { ai: 'hold' }], ['tur_art', 28, 13, { ai: 'hold' }], ['sipah', 32, 20, { ai: 'attack', wakeT: 60 }]],
      obj: { type: 'capture', x: 22, y: 13, r: 3.5, hold: 30 },
    },
    {
      id: 'szarza1683', date: '1683-09-12', ec: N('wezyr Kara Mustafa', 'Vizier Kara Mustafa', 'візир Кара-Мустафа'), dk: [2.29, 0.88], ll: [48.22, 16.3], hres: 'win',
      hard: [null, { R: [{ t: 60, side: 'E', u: [['sipah', 39, 4, { ai: 'attack' }]] }, { t: 120, side: 'E', u: [['janczar', 39, 22, { ai: 'attack' }]] }], limit: 480 }],
      name: N('Wielka szarża', 'The Great Charge', 'Велика атака'),
      brief: N(
        'Popołudnie. Jazda wyszła na równinę. Pierwsza chorągiew husarska zbadała siły wroga — teraz król daje znak do szarży całej jazdy. Złam linię Turków i zdobądź obóz wezyra.',
        'Afternoon. The horse has reached the plain. The first hussar banner probed the enemy line — now the king gives the signal for the whole cavalry to charge. Break the Turkish line and take the Vizier’s camp.',
        'Пополудні. Кіннота вийшла на рівнину. Перша гусарська хоругва розвідала ворожі сили — тепер король дає знак до атаки всієї кінноти. Злам лінію турків і здобудь табір візира.'),
      hist: N(
        'Po rozpoznawczym ataku jednej chorągwi husarskiej, około godziny 17 Sobieski poprowadził do szarży kilkanaście tysięcy jeźdźców polskich i cesarskich. Uderzenie zmiotło armię osmańską; Kara Mustafa uciekł, porzucając obóz z ogromnymi łupami, a oblężenie Wiednia zostało przerwane.',
        'After a probing attack by a single hussar banner, around 5 p.m. Sobieski led well over ten thousand Polish and Imperial riders into the charge. The blow swept away the Ottoman army; Kara Mustafa fled, abandoning his camp and its enormous booty, and the siege of Vienna was broken.',
        'Після розвідувальної атаки однієї гусарської хоругви близько 17-ї години Собеський повів в атаку понад десять тисяч польських і цісарських вершників. Удар змів османську армію; Кара-Мустафа втік, покинувши табір із величезною здобиччю, і облогу Відня було знято.'),
      map: { w: 42, h: 26, seed: 1685, f: [['field', 18, 13, 9], ['village', 34, 13, 4, .4], ['hill', 6, 13, 3], ['forest', 3, 3, 3], ['forest', 3, 23, 3], ['road', [[0, 13], [42, 13]]]] },
      home: 'w',
      P: [['husaria', 6, 8], ['husaria', 6, 13], ['husaria', 6, 18], ['pancerni', 4, 4], ['pancerni', 4, 22], ['piech_nm', 10, 13], ['cmd', 3, 13, { name: N('król Jan III Sobieski', 'King Jan III Sobieski', 'король Ян III Собеський') }]],
      E: [['janczar', 24, 10, { ai: 'hold' }], ['janczar', 24, 16, { ai: 'hold' }], ['sipah', 28, 5, { ai: 'attack', wakeT: 30 }], ['sipah', 28, 21, { ai: 'attack', wakeT: 30 }], ['tur_art', 30, 13, { ai: 'hold' }], ['janczar', 35, 13, { ai: 'hold' }], ['janczar', 33, 8, { ai: 'hold' }], ['sipah', 38, 18, { ai: 'attack', wakeT: 60 }]],
      ev: [{ t: 80, type: 'panic', side: 'E', v: 25, msg: N('Linia osmańska się chwieje — Kara Mustafa ucieka z obozu!', 'The Ottoman line wavers — Kara Mustafa flees the camp!', 'Османська лінія хитається — Кара-Мустафа тікає з табору!'), cls: 'good' }],
      obj: { type: 'rout' },
    },
  ],
});
