// ================= Config: every tunable value of the game. CF.<key> is the live value =================
// Values are edited in web/powstania.config.js (written by tools/make_config.js from this schema); the player changes only PLAYER_KEYS in the game.
const CFG_KEY = 'powstania_pl_cfg';
const cN = (pl, en, uk) => ({ pl, en, uk });
const TRACK_SCENES = ['musMenu', 'musMap', 'musBrief', 'musBattle', 'musWin', 'musLose'];
// row: [key, type, default, range|options, pl, en, uk]; types: n number, b switch, s select, c colour, t music track, k hotkey
const CFG_SCHEMA = [
  { id: 'music', t: cN('Muzyka', 'Music', 'Музика'), r: [
    ['musOn', 'b', true, 0, 'Muzyka włączona', 'Music on', 'Музика увімкнена'],
    ['musVol', 'n', .5, [0, 1, .05], 'Głośność muzyki', 'Music volume', 'Гучність музики'],
    ['musMenu', 't', 'sokoly', 0, 'Menu główne', 'Main menu', 'Головне меню'],
    ['musMap', 't', 'sokoly', 0, 'Mapa kampanii i obóz', 'Campaign map and camp', 'Мапа кампанії й табір'],
    ['musBrief', 't', 'same', 0, 'Odprawa', 'Briefing', 'Інструктаж'],
    ['musBattle', 't', 'cavalry', 0, 'Bitwa', 'Battle', 'Битва'],
    ['musWin', 't', 'none', 0, 'Po zwycięstwie', 'After a victory', 'Після перемоги'],
    ['musLose', 't', 'none', 0, 'Po porażce', 'After a defeat', 'Після поразки'],
    ['volMenu', 'n', 1, [0, 2, .05], 'Głośność: menu', 'Volume: menu', 'Гучність: меню'],
    ['volMap', 'n', .7, [0, 2, .05], 'Głośność: mapa, obóz, odprawa', 'Volume: map, camp, briefing', 'Гучність: мапа, табір, інструктаж'],
    ['volBattle', 'n', .7, [0, 2, .05], 'Głośność: bitwa', 'Volume: battle', 'Гучність: битва'],
    ['musFade', 'n', 1, [0, 5, .25], 'Przejście między utworami (s)', 'Cross-fade (s)', 'Перехід між мелодіями (с)'],
    ['musLoop', 'b', true, 0, 'Powtarzaj utwór', 'Repeat the track', 'Повторювати мелодію'],
    ['musHidden', 'b', false, 0, 'Graj także w tle', 'Keep playing in the background', 'Грати й у фоні'],
  ] },
  { id: 'sound', t: cN('Dźwięki bitwy', 'Battle sounds', 'Звуки бою'), r: [
    ['sfxOn', 'b', true, 0, 'Dźwięki włączone', 'Sounds on', 'Звуки увімкнені'],
    ['sfxVol', 'n', .8, [0, 1.5, .05], 'Głośność ogólna', 'Overall volume', 'Загальна гучність'],
    ['vCannon', 'n', 1, [0, 2, .05], 'Armaty', 'Cannon', 'Гармати'],
    ['vBoom', 'n', .8, [0, 2, .05], 'Wybuchy', 'Explosions', 'Вибухи'],
    ['vMusket', 'n', .8, [0, 2, .05], 'Muszkiety (do 1860)', 'Muskets (before 1860)', 'Мушкети (до 1860)'],
    ['vRifle', 'n', .8, [0, 2, .05], 'Karabiny', 'Rifles', 'Гвинтівки'],
    ['vMg', 'n', .8, [0, 2, .05], 'Karabiny maszynowe', 'Machine guns', 'Кулемети'],
    ['vArrow', 'n', .7, [0, 2, .05], 'Łuki', 'Bows', 'Луки'],
    ['vSword', 'n', .6, [0, 2, .05], 'Szable i kosy', 'Sabres and scythes', 'Шаблі й коси'],
    ['vShout', 'n', .6, [0, 2, .05], 'Okrzyki przy szarży', 'Shouts in a charge', 'Вигуки в атаці'],
    ['vHorse', 'n', .7, [0, 2, .05], 'Tętent koni', 'Hooves', 'Тупіт коней'],
    ['sfxPitch', 'n', .08, [0, .4, .02], 'Zmienność tonu', 'Pitch variation', 'Мінливість тону'],
    ['sfxPan', 'n', .7, [0, 1, .05], 'Stereo według miejsca na mapie', 'Stereo by map position', 'Стерео за місцем на мапі'],
    ['sfxRev', 'n', .2, [0, 1, .05], 'Echo pola bitwy', 'Battlefield echo', 'Відлуння поля бою'],
  ] },
  { id: 'video', t: cN('Grafika', 'Graphics', 'Графіка'), r: [
    ['gPaint', 'b', true, 0, 'Grafika malowana (wył. = piksele)', 'Painted art (off = pixel art)', 'Мальована графіка (вимк. = пікселі)'],
    ['gK', 'n', 3, [1, 4, 1], 'Szczegółowość pola bitwy', 'Battlefield detail', 'Деталізація поля бою'],
    ['gUnit', 'n', 1, [.6, 1.6, .05], 'Wielkość oddziałów', 'Unit size', 'Розмір загонів'],
    ['gBright', 'n', 1, [.5, 1.6, .05], 'Jasność', 'Brightness', 'Яскравість'],
    ['gContr', 'n', 1, [.5, 1.6, .05], 'Kontrast', 'Contrast', 'Контраст'],
    ['gSat', 'n', 1, [0, 2, .05], 'Nasycenie', 'Saturation', 'Насиченість'],
    ['gSepia', 'n', 0, [0, 1, .05], 'Sepia (stara fotografia)', 'Sepia (old photo)', 'Сепія (старе фото)'],
    ['gGrid', 'n', 0, [0, 1, .05], 'Siatka pól', 'Hex grid', 'Сітка полів'],
    ['gReach', 'n', 1, [0, 2, .1], 'Podświetlenie zasięgu marszu', 'Movement highlight', 'Підсвітка ходу'],
    ['gHeroes', 'b', true, 0, 'Dowódcy w rogach ekranu', 'Commanders in the corners', 'Командири в кутах екрана'],
    ['gPlate', 'b', true, 0, 'Tabliczki z liczebnością', 'Strength plates', 'Таблички з чисельністю'],
    ['gCorpse', 'b', true, 0, 'Polegli na polu', 'The fallen stay on the field', 'Полеглі на полі'],
    ['gSmoke', 'b', true, 0, 'Dym i iskry', 'Smoke and sparks', 'Дим та іскри'],
    ['gDust', 'b', true, 0, 'Kurz', 'Dust', 'Курява'],
    ['gNum', 'b', true, 0, 'Liczby strat', 'Loss numbers', 'Числа втрат'],
    ['gBanner', 'b', true, 0, 'Napis nowej rundy', 'New round banner', 'Напис нового раунду'],
    ['gMapArrows', 'b', true, 0, 'Strzałki marszu na mapie kampanii', 'March arrows on the campaign map', 'Стрілки маршу на мапі кампанії'],
    ['gMapTowns', 'b', true, 0, 'Miasta na mapie kampanii', 'Towns on the campaign map', 'Міста на мапі кампанії'],
    ['gHero', 'n', 1, [.5, 2, .1], 'Wielkość wodza na mapie', 'Leader size on the map', 'Розмір ватажка на мапі'],
    ['cP', 'c', '#5a4aa8', 0, 'Kolor twoich wojsk', 'Your colour', 'Колір твоїх військ'],
    ['cE', 'c', '#b03a2a', 0, 'Kolor wroga', 'Enemy colour', 'Колір ворога'],
  ] },
  { id: 'anim', t: cN('Tempo gry', 'Pace', 'Темп гри'), r: [
    ['spd0', 's', 'last', [['last', 'ostatnia', 'last used', 'остання'], ['1', '×1', '×1', '×1'], ['2', '×2', '×2', '×2'], ['4', '×4', '×4', '×4'], ['8', '×8', '×8', '×8']], 'Szybkość na początku bitwy', 'Speed at the start of a battle', 'Швидкість на початку бою'],
    ['spdMax', 's', '4', [['2', '×2', '×2', '×2'], ['4', '×4', '×4', '×4'], ['8', '×8', '×8', '×8'], ['16', '×16', '×16', '×16']], 'Największa szybkość', 'Top speed', 'Найбільша швидкість'],
    ['msMove', 'n', 110, [20, 500, 10], 'Krok o jedno pole (ms)', 'One hex step (ms)', 'Крок на одне поле (мс)'],
    ['msMelee', 'n', 300, [50, 1200, 10], 'Cios (ms)', 'Melee blow (ms)', 'Удар (мс)'],
    ['msDie', 'n', 450, [50, 1500, 10], 'Upadek poległych (ms)', 'Fall of the dead (ms)', 'Падіння полеглих (мс)'],
    ['gGait', 'n', 1, [0, 2, .1], 'Ruch nóg w marszu', 'Leg movement', 'Рух ніг у поході'],
    ['gBob', 'n', 1, [0, 2, .1], 'Kołysanie w marszu', 'Body sway on the march', 'Погойдування в поході'],
    ['gKick', 'n', 1, [0, 2, .1], 'Siła odrzutu i ciosów', 'Recoil and impact strength', 'Сила віддачі й ударів'],
    ['msFly', 'n', 1, [.2, 4, .1], 'Czas lotu pocisku ×', 'Projectile flight time ×', 'Час польоту снаряда ×'],
    ['msRound', 'n', 450, [0, 2000, 50], 'Przerwa między rundami (ms)', 'Pause between rounds (ms)', 'Пауза між раундами (мс)'],
    ['msAi', 'n', 220, [0, 2000, 20], 'Namysł wroga (ms)', 'Enemy thinking pause (ms)', 'Роздуми ворога (мс)'],
    ['msEnd', 'n', 700, [0, 5000, 100], 'Pauza przed wynikiem (ms)', 'Pause before the result (ms)', 'Пауза перед підсумком (мс)'],
  ] },
  { id: 'ui', t: cN('Interfejs', 'Interface', 'Інтерфейс'), r: [
    ['uiZoom', 'n', 1, [.7, 1.6, .05], 'Wielkość interfejsu', 'Interface scale', 'Масштаб інтерфейсу'],
    ['uiFont', 's', 'georgia', [['georgia', 'Georgia', 'Georgia', 'Georgia'], ['palatino', 'Palatino', 'Palatino', 'Palatino'], ['sans', 'bezszeryfowa', 'sans-serif', 'без засічок'], ['mono', 'maszynowa', 'monospace', 'друкарська']], 'Czcionka', 'Font', 'Шрифт'],
    ['uiGold', 'c', '#d8b050', 0, 'Kolor ramek', 'Frame colour', 'Колір рамок'],
    ['uiHead', 'c', '#f6dc8a', 0, 'Kolor nagłówków', 'Heading colour', 'Колір заголовків'],
    ['uiText', 'c', '#f0e2bc', 0, 'Kolor tekstu', 'Text colour', 'Колір тексту'],
    ['uiPane', 'c', '#24150a', 0, 'Tło okien', 'Window background', 'Тло вікон'],
    ['uiBtn', 'c', '#3e2410', 0, 'Kolor przycisków', 'Button colour', 'Колір кнопок'],
    ['uiMenuMap', 'n', .95, [0, 1, .05], 'Widoczność mapy w menu', 'Menu map opacity', 'Видимість мапи в меню'],
    ['uiQueue', 'b', true, 0, 'Kolejka oddziałów', 'Turn queue', 'Черга загонів'],
    ['uiMsgs', 'n', 4, [0, 7, 1], 'Liczba komunikatów', 'Messages shown', 'Кількість повідомлень'],
  ] },
  { id: 'ctrl', t: cN('Sterowanie', 'Controls', 'Керування'), r: [
    ['mConfirm', 'b', false, 0, 'Potwierdzaj rozkaz drugim kliknięciem', 'Confirm orders with a second click', 'Підтверджувати наказ другим кліком'],
    ['mWheel', 'b', true, 0, 'Kółko przybliża', 'Wheel zooms', 'Коліщатко наближає'],
    ['mInvert', 'b', false, 0, 'Odwróć kółko', 'Invert the wheel', 'Інвертувати коліщатко'],
    ['mDrag', 'n', 8, [2, 40, 1], 'Próg przeciągania (px)', 'Drag threshold (px)', 'Поріг перетягування (px)'],
    ['kWait', 'k', 'KeyW', 0, 'Czekaj', 'Wait', 'Чекати'],
    ['kDef', 'k', 'KeyD', 0, 'Obrona', 'Defend', 'Оборона'],
    ['kMel', 'k', 'KeyE', 0, 'Walka wręcz', 'Close combat', 'Рукопашна'],
    ['kAuto', 'k', 'KeyA', 0, 'Auto', 'Auto', 'Авто'],
    ['kSpeed', 'k', 'KeyS', 0, 'Szybkość', 'Speed', 'Швидкість'],
    ['kMenu', 'k', 'Escape', 0, 'Menu / wstecz', 'Menu / back', 'Меню / назад'],
    ['kMute', 'k', 'KeyM', 0, 'Muzyka wł./wył.', 'Music on/off', 'Музика увімк./вимк.'],
  ] },
  { id: 'diff', t: cN('Trudność', 'Difficulty', 'Складність'), note: cN('Mnożniki siły dla każdego poziomu. Poziom wybierasz w zakładce „Ogólne”.', 'Strength multipliers of each level. The level itself is chosen in General.', 'Множники сили для кожного рівня. Сам рівень обирається в «Загальному».'), r: [
    ['d0p', 'n', 1.15, [.2, 4, .01], 'Łatwy: ty', 'Easy: you', 'Легкий: ти'], ['d0e', 'n', .75, [.2, 4, .01], 'Łatwy: wróg', 'Easy: enemy', 'Легкий: ворог'],
    ['d1p', 'n', 1, [.2, 4, .01], 'Normalny: ty', 'Normal: you', 'Звичайний: ти'], ['d1e', 'n', 1, [.2, 4, .01], 'Normalny: wróg', 'Normal: enemy', 'Звичайний: ворог'],
    ['d2p', 'n', .9, [.2, 4, .01], 'Trudny: ty', 'Hard: you', 'Важкий: ти'], ['d2e', 'n', 1.25, [.2, 4, .01], 'Trudny: wróg', 'Hard: enemy', 'Важкий: ворог'],
    ['d3p', 'n', .82, [.2, 4, .01], 'Piekło: ty', 'Hell: you', 'Пекло: ти'], ['d3e', 'n', 1.5, [.2, 4, .01], 'Piekło: wróg', 'Hell: enemy', 'Пекло: ворог'],
    ['legDmg', 'n', 1.3, [1, 3, .05], '☠ Siła wroga w bitwach legendarnych ×', '☠ Enemy strength in legendary battles ×', '☠ Сила ворога в легендарних битвах ×'],
    ['legMor', 'n', 12, [0, 50, 1], '☠ Dodatkowe morale wroga', '☠ Extra enemy morale', '☠ Додаткова мораль ворога'],
    ['hardExtra', 'b', true, 0, 'Dodatkowe oddziały wroga na trudnym i w piekle', 'Extra enemy units on Hard and Hell', 'Додаткові загони ворога на важкому й у пеклі'],
    ['dkOn', 'b', true, 0, 'Dostrojenie mnożników do każdej bitwy', 'Per-battle balancing of multipliers', 'Підлаштування множників під кожну битву'],
    ['aiAll', 'b', false, 0, 'Wróg od razu atakuje', 'The enemy attacks at once', 'Ворог одразу атакує'],
    ['autoWin', 'b', false, 0, 'Autopilot może wygrywać', 'Autopilot may win battles', 'Автопілот може перемагати'],
    ['limOn', 'b', true, 0, 'Limit rund', 'Round limits', 'Ліміт раундів'],
    ['limK', 'n', 1, [.5, 4, .1], 'Limit rund ×', 'Round limit ×', 'Ліміт раундів ×'],
    ['holdK', 'n', 1, [.2, 3, .1], 'Czas utrzymania pozycji ×', 'Time to hold a position ×', 'Час утримання позиції ×'],
  ] },
  { id: 'army', t: cN('Wojska', 'Armies', 'Війська'), r: [
    ['menP', 'n', 1, [.2, 5, .05], 'Liczebność: ty ×', 'Strength: you ×', 'Чисельність: ти ×'], ['menE', 'n', 1, [.2, 5, .05], 'Liczebność: wróg ×', 'Strength: enemy ×', 'Чисельність: ворог ×'],
    ['dmgP', 'n', 1, [.2, 5, .05], 'Zadawane straty: ty ×', 'Damage: you ×', 'Завдані втрати: ти ×'], ['dmgE', 'n', 1, [.2, 5, .05], 'Zadawane straty: wróg ×', 'Damage: enemy ×', 'Завдані втрати: ворог ×'],
    ['morP', 'n', 0, [-50, 50, 1], 'Morale: ty +', 'Morale: you +', 'Мораль: ти +'], ['morE', 'n', 0, [-50, 50, 1], 'Morale: wróg +', 'Morale: enemy +', 'Мораль: ворог +'],
    ['mpP', 'n', 0, [-3, 10, 1], 'Pola ruchu: ty +', 'Moves: you +', 'Хід: ти +'], ['mpE', 'n', 0, [-3, 10, 1], 'Pola ruchu: wróg +', 'Moves: enemy +', 'Хід: ворог +'],
    ['kFire', 'n', 1, [.1, 5, .05], 'Siła broni ręcznej ×', 'Small arms power ×', 'Сила стрілецької зброї ×'],
    ['kArt', 'n', 1, [.1, 5, .05], 'Siła artylerii ×', 'Artillery power ×', 'Сила артилерії ×'],
    ['kMg', 'n', 1, [.1, 5, .05], 'Siła ckm i czołgów ×', 'Machine gun and tank power ×', 'Сила кулеметів і танків ×'],
    ['kMelee', 'n', 1, [.1, 5, .05], 'Siła walki wręcz ×', 'Melee power ×', 'Сила рукопашної ×'],
  ] },
  { id: 'rules', t: cN('Zasady walki', 'Combat rules', 'Правила бою'), r: [
    ['hit0', 'n', .95, [0, 1, .01], 'Celność z bliska', 'Hit chance, point blank', 'Влучність упритул'],
    ['hit25', 'n', .75, [0, 1, .01], 'Celność: 25% szerokości pola', 'Hit chance at 25% of the field', 'Влучність: 25% ширини поля'],
    ['hit50', 'n', .4, [0, 1, .01], 'Celność: 50% szerokości pola', 'Hit chance at 50% of the field', 'Влучність: 50% ширини поля'],
    ['hit100', 'n', .1, [0, 1, .01], 'Celność: cała szerokość pola', 'Hit chance across the field', 'Влучність: уся ширина поля'],
    ['spread', 'n', .2, [0, .9, .05], 'Losowość strat ±', 'Randomness of losses ±', 'Випадковість втрат ±'],
    ['hillAcc', 'n', 1.1, [1, 2, .05], 'Ogień ze wzgórza ×', 'Fire from a hill ×', 'Вогонь із пагорба ×'],
    ['splash', 'n', .35, [0, 1, .05], 'Odłamki na sąsiednich polach', 'Shell splash on next hexes', 'Уламки на сусідніх полях'],
    ['chStep', 'n', .07, [0, .5, .01], 'Szarża: premia za pole rozpędu', 'Charge bonus per hex', 'Атака з розгону: премія за поле'],
    ['chMax', 'n', .3, [0, 2, .05], 'Szarża: największa premia', 'Charge bonus cap', 'Атака з розгону: найбільша премія'],
    ['retal', 'n', .6, [0, 2, .05], 'Siła odwetu', 'Retaliation strength', 'Сила відповіді'],
    ['retalN', 'n', 1, [0, 6, 1], 'Odwetów na rundę', 'Retaliations per round', 'Відповідей за раунд'],
    ['defShot', 'n', .8, [.1, 1, .05], 'Obrona: straty od ognia ×', 'Defend: losses from fire ×', 'Оборона: втрати від вогню ×'],
    ['defMel', 'n', .7, [.1, 1, .05], 'Obrona: straty wręcz ×', 'Defend: melee losses ×', 'Оборона: втрати в рукопашній ×'],
    ['routAt', 'n', 18, [0, 60, 1], 'Ucieczka przy morale poniżej', 'Rout below morale', 'Втеча за моралі нижче'],
    ['rallyAt', 'n', 35, [1, 100, 1], 'Opanowanie paniki od morale', 'Rally from morale', 'Відновлення від моралі'],
    ['morHit', 'n', 85, [0, 300, 5], 'Spadek morale od strat', 'Morale lost to casualties', 'Падіння моралі від втрат'],
    ['morReg', 'n', 4, [0, 30, 1], 'Powrót morale na rundę', 'Morale regained per round', 'Відновлення моралі за раунд'],
    ['cmdReg', 'n', 3, [0, 30, 1], 'Dodatek przy dowódcy', 'Bonus near the commander', 'Додаток біля командира'],
    ['cmdR', 'n', 3, [0, 12, 1], 'Zasięg dowódcy (pola)', 'Commander radius (hexes)', 'Радіус командира (поля)'],
    ['cmdLoss', 'n', 10, [0, 60, 1], 'Spadek morale po śmierci dowódcy', 'Morale lost with the commander', 'Падіння моралі після загибелі командира'],
    ['cmdShield', 'n', .25, [.05, 1, .05], 'Straty dowódcy ×', 'Commander casualties ×', 'Втрати командира ×'],
    ['losOn', 'b', true, 0, 'Las zasłania widok', 'Forest blocks sight', 'Ліс закриває огляд'],
    ['star3', 'n', .25, [0, 1, .05], '★★★ przy stratach poniżej', '★★★ with losses below', '★★★ за втрат нижче'],
    ['star2', 'n', .5, [0, 1, .05], '★★ przy stratach poniżej', '★★ with losses below', '★★ за втрат нижче'],
  ] },
  { id: 'terrain', t: cN('Teren', 'Terrain', 'Місцевість'), r: [['F', 'Las', 'Forest', 'Ліс', 2, .45], ['h', 'Zabudowa', 'Houses', 'Забудова', 2, .55], ['u', 'Ruiny', 'Ruins', 'Руїни', 2, .5], ['o', 'Szańce i okopy', 'Earthworks', 'Шанці й окопи', 2, .7], ['H', 'Wzgórze', 'Hill', 'Пагорб', 1, .15], ['s', 'Bagno i bród', 'Swamp and ford', 'Болото й брід', 3, 0], ['f', 'Pole', 'Crops', 'Поле', 1, .1], ['t', 'Ulica', 'Street', 'Вулиця', 1, .05], ['r', 'Droga', 'Road', 'Дорога', 1, 0], ['g', 'Łąka', 'Meadow', 'Лука', 1, 0]]
    .flatMap(([k, pl, en, uk, c, v]) => [['tc_' + k, 'n', c, [1, 6, 1], pl + ': koszt ruchu', en + ': move cost', uk + ': ціна ходу'], ['tv_' + k, 'n', v, [0, .95, .05], pl + ': osłona', en + ': cover', uk + ': укриття']]) },
  { id: 'eco', t: cN('Kampania', 'Campaign', 'Кампанія'), r: [
    ['unlockAll', 'b', false, 0, 'Wszystkie bitwy odblokowane', 'All battles unlocked', 'Усі битви відкриті'],
    ['gold0K', 'n', 1, [0, 20, .25], 'Skarbiec na początku kampanii ×', 'Starting treasury ×', 'Скарбниця на початку кампанії ×'],
    ['rewWin', 'n', 150, [0, 5000, 10], 'Nagroda za zwycięstwo', 'Victory reward', 'Нагорода за перемогу'],
    ['rewStar', 'n', 60, [0, 2000, 10], 'Nagroda za gwiazdkę', 'Reward per star', 'Нагорода за зірку'],
    ['rewLeg', 'n', 2, [1, 10, .5], '☠ Nagroda ×', '☠ Reward ×', '☠ Нагорода ×'],
    ['resMax', 'n', 6, [0, 20, 1], 'Miejsca w odwodzie', 'Reserve slots', 'Місця в резерві'],
    ['costK', 'n', 1, [0, 5, .1], 'Cena werbunku ×', 'Recruit price ×', 'Ціна вербування ×'],
    ['upK', 'n', 1, [0, 5, .1], 'Cena ulepszeń ×', 'Upgrade price ×', 'Ціна покращень ×'],
    ['trainPct', 'n', 8, [0, 100, 1], 'Musztra: premia za poziom (%)', 'Drill: bonus per level (%)', 'Муштра: премія за рівень (%)'],
    ['supMor', 'n', 8, [0, 50, 1], 'Zaopatrzenie: morale za poziom', 'Supplies: morale per level', 'Постачання: мораль за рівень'],
  ] },
];
const CFG_ROWS = new Map(CFG_SCHEMA.flatMap(g => g.r).map(r => [r[0], r]));
const UNIT_FIELDS = { men: [1, 500, 1], fire: [0, 20, .001], mel: [0, 10, .05], rng: [0, 20, 1], spd: [0, 5, .05], mor: [1, 100, 1], at: [0, 100, 1], arm: [0, 1000, 5], cost: [0, 5000, 10] };

// returns a legal value for a row or undefined
function cfgClean(k, v) {
  const r = CFG_ROWS.get(k); if (!r) return undefined;
  if (r[1] === 'b') return typeof v === 'boolean' ? v : undefined;
  if (r[1] === 'n') { v = typeof v === 'string' && v.trim() === '' ? NaN : +v; return Number.isFinite(v) ? Math.max(r[3][0], Math.min(r[3][1], v)) : undefined; }
  if (typeof v !== 'string') return undefined;
  if (r[1] === 's') return r[3].some(o => o[0] === v) ? v : undefined;
  if (r[1] === 'c') return /^#[0-9a-f]{6}$/i.test(v) ? v : undefined;
  if (r[1] === 't') return /^[^/\\<>"]{1,80}$/.test(v) ? v : undefined;   // tune id or a file name in web/music
  return /^\w{0,20}$/.test(v) ? v : undefined;
}
function cfgCleanAll(o) {
  const out = { units: {} }; if (!o || typeof o !== 'object') return out;
  for (const k of Object.keys(o)) { if (k === 'units') continue; if (k === 'texts') { out.texts = o.texts; continue; } const v = cfgClean(k, o[k]); if (v !== undefined) out[k] = v; if (v !== o[k]) console.warn('config: bad value', k, o[k], '→', v); }
  for (const [u, f] of Object.entries(o.units || {})) if (/^\w+$/.test(u) && f && typeof f === 'object') for (const [k, v] of Object.entries(f)) if (UNIT_FIELDS[k] && Number.isFinite(+v)) (out.units[u] = out.units[u] || {})[k] = Math.max(UNIT_FIELDS[k][0], Math.min(UNIT_FIELDS[k][1], +v));
  return out;
}
const CFG_FILE = cfgCleanAll(typeof window !== 'undefined' && window.USER_CONFIG);
// the player can change only these, in the game's Settings; everything else comes from the file
const PLAYER_KEYS = ['musOn', 'musVol', 'musMenu', 'musMap', 'musBattle', 'sfxOn', 'sfxVol'];
let CFG_USER = {};
if (typeof localStorage !== 'undefined') try { const o = cfgCleanAll(JSON.parse(localStorage.getItem(CFG_KEY) || 'null')); for (const k of PLAYER_KEYS) if (o[k] !== undefined && o[k] !== 'kozak') CFG_USER[k] = o[k]; } catch (e) { }
const CF = {};
const cfgDef = k => CFG_FILE[k] !== undefined ? CFG_FILE[k] : CFG_ROWS.get(k)[2];
function cfgRebuild() { for (const k of CFG_ROWS.keys()) CF[k] = CFG_USER[k] !== undefined ? CFG_USER[k] : cfgDef(k); }
cfgRebuild();
function cfgSave() { try { localStorage.setItem(CFG_KEY, JSON.stringify(CFG_USER)); } catch (e) { } }
function cfgSet(k, v) { v = cfgClean(k, v); if (v === undefined) return; if (v === cfgDef(k)) delete CFG_USER[k]; else CFG_USER[k] = v; cfgRebuild(); cfgSave(); }
// historical texts: every {pl, en, uk} of a campaign, found by its place in the file section `texts`
// messages = reinforcements and events, people = named commanders, both in order of appearance
function cfgTextSlots(cp) {
  const isT = o => o && typeof o === 'object' && typeof o.pl === 'string' && typeof o.en === 'string', out = { main: {}, battles: {} };
  for (const k of ['title', 'intro', 'about', 'outro']) if (isT(cp[k])) out.main[k] = cp[k];
  for (const b of cp.battles) {
    const t = out.battles[b.id] = { messages: [], people: [] }; for (const [k, f] of [['name', 'name'], ['enemy', 'ec'], ['brief', 'brief'], ['hist', 'hist']]) if (isT(b[f])) t[k] = b[f];
    const walk = o => { if (!o || typeof o !== 'object') return; for (const k in o) if (isT(o[k])) (k === 'msg' ? t.messages : t.people).push(o[k]); else walk(o[k]); };
    for (const k of ['P', 'E', 'R', 'ev']) walk(b[k]);
  }
  return out;
}
function cfgTexts() {
  const F = CFG_FILE.texts; if (!F || typeof F !== 'object') return;
  const put = (slot, v) => { if (slot && v && typeof v === 'object') for (const l of ['pl', 'en', 'uk']) if (typeof v[l] === 'string') slot[l] = v[l]; };
  for (const cp of CAMPAIGNS) {
    const f = F[cp.id], s = cfgTextSlots(cp); if (!f) continue; for (const k in s.main) put(s.main[k], f[k]);
    for (const id in s.battles) { const t = s.battles[id], g = (f.battles || {})[id]; if (g) for (const k in t) if (Array.isArray(t[k])) t[k].forEach((o, i) => put(o, (g[k] || [])[i])); else put(t[k], g[k]); }
  }
  for (const e of ENCY) { const f = (F.encyclopedia || {})[e.id]; if (f) { put(e.title, f.title); put(e.text, f.text); } }
}
// unit statistics from the file
function cfgUnits() { for (const k in CFG_FILE.units) if (U[k]) Object.assign(U[k], CFG_FILE.units[k]); else console.warn('powstania.config.js: unknown unit', k); }
// rules read from tables: copied into them before every battle
function cfgRules() { for (const r of CFG_ROWS.keys()) if (r[0] === 't' && r[2] === '_') { const c = r[3]; if (r[1] === 'c') HCOST[c] = CF[r]; else TER[c].cv = CF[r]; } }
