// ============================================================
// === СИСТЕМА ЛОКАЛИЗАЦИИ (RU + EN) ===
// ============================================================
const LANG_KEY = 'fih-game-lang';

const I18N = {
  ru: {
    'title': '🎣 RNG Рыбалка Deluxe',
    'h1': '🎣 RNG Рыбалка',
    'subtitle': 'DELUXE EDITION',
    'noJs': 'Для игры нужен JavaScript.<br>Включите его в настройках браузера.',
    'updateLog.title': 'Обновление игры!',
    'multitab.title': 'Игра уже открыта',
    'multitab.text': 'Прогресс сохраняется только в одной вкладке.<br>Закройте эту вкладку и вернитесь к уже открытой игре.',
    'resetBtn.title': 'Сбросить весь прогресс',
    'resetBtn.text': 'Сброс',
    'bank.bar': 'Банк:',
    'bank.rate': '+{rate}%/час',
    'credit.bar': 'Кредит:',
    'aq.bar': 'Буст аквариума:',
    'buff.text': 'Буст: <strong id="buffLuckValue">+0%</strong> удача · <strong id="buffSpeedValue">+0%</strong> скорость · <strong id="buffSellValue">+0%</strong> цена',
    'rat.label': 'Крыса:',
    'rat.feed': '🍽 Покормить',
    'rat.collapse': 'Свернуть',
    'rat.open': 'Открыть панель крысы',
    'fish.castPrompt': 'Забрось удочку!',
    'decision.keep': 'В инвентарь',
    'decision.sell': 'Продать',
    'roll.btn': 'Забросить',
    'autoroll.auto': 'АВТО',
    'autoroll.settings': 'Настройки авторолла',
    'rod2.text': 'Вторая удочка',
    'rod2.toggle': 'Переключить вторую удочку',
    'minigame.btn': 'Мини-игры',
    'casino.btn': 'Казино',
    'stat.coins': 'Монеты',
    'shop.btn': 'Магазин',
    'inv.btn': 'Инвентарь',
    'bank.btn': 'Банк',
    'book.btn': 'Индекс рыб',
    'aq.btn': 'Аквариум',
    'close': 'Закрыть',
    'shop.title': '🛒 Магазин',
    'shop.balance': 'Ваш баланс: ',
    'book.title': '📖 Индекс рыб',
    'book.opened': 'Открыто',
    'book.totalCaught': 'Всего поймано',
    'book.record': 'Рекорд 💰',
    'book.rarityChances': '🎲 Шансы по редкостям',
    'book.note': '«Базовый» — без бонусов. «Текущий» — с учётом удачи, бафов и аквариума',
    'inv.title': '🎒 Инвентарь',
    'aq.title': '🐠 Аквариум',
    'aq.info': 'Размещайте <strong style="color:#fbbf24">Ультимативных</strong> или <strong style="color:#999">Экзотических</strong> рыб.<br>Экзотика даёт <strong>×2.5 больше буста к цене</strong> и <strong>×3 больше к удаче</strong>!<br><span style="font-size: 11px; opacity: 0.7;">Ультима: +10% 💰, +0.5% 🍀 · Экзот: +25% 💰, +1.5% 🍀</span>',
    'aq.totalBoost': 'Общий буст:',
    'aq.available': 'Доступные рыбы',
    'ar.title': '⚙️ Настройки Автопроката',
    'ar.keepRarities': 'Оставлять редкости',
    'ar.noFilter': 'Если ничего не выбрано — все продаются',
    'ar.minPrice': 'Мин. цена продажи',
    'ar.minPriceHint': 'Рыбы дешевле будут автоматически продаваться',
    'ar.keepSpecies': 'Оставлять виды рыб',
    'ar.speciesHint': 'Кликните чтобы включить/выключить',
    'ar.speciesWarn': '⚠️ Показаны только те виды, которые вам уже выпадали',
    'mg.title': '🎯 Мини-игры',
    'mg.tokensPrefix': 'У вас',
    'mg.tokensSuffix': '/ 15 жетонов',
    'mg.tokenHint': '+1 жетон за 15 ручных роллов · Купить: 1000 💰 · Макс: 15',
    'mg.buyToken': '💰 Купить жетон (1000)',
    'mg.cooldown': '⏱ Кулдаун:',
    'mg.sec': 'сек',
    'casino.title': '🎰 Казино',
    'casino.info': 'Выберите рыбу и множитель — попробуйте продать дороже!<br><span style="color: #fbbf24;">Чем выше множитель — тем меньше шанс.</span><br><span style="color: #f43f5e; font-size: 11px;">⚠️ При провале рыба теряется и списывается её стоимость из кошелька!</span><br><span style="color: #4ade80; font-size: 11px;">🛡️ Деньги в банке защищены.</span>',
    'casino.chooseFish': 'Выберите рыбу из инвентаря:',
    'casino.back': '← Назад',
    'casino.chooseMult': 'Выберите множитель:',
    'bank.title': '🏦 Банк',
    'bank.level': 'Уровень {level}/5 · {rate}% в час · Лимит: {limit}',
    'bank.onAccount': 'На счету:',
    'bank.wallet': 'В кошельке:',
    'bank.deposit': 'Положить',
    'bank.all': 'Всё',
    'bank.withdraw': 'Снять',
    'bank.tip': '💡 Проценты начисляются только пока игра открыта.<br>🛡️ Деньги в банке защищены от проигрыша в казино.',
    'cvm.title': '⚠️ Нарушение',
    'cvm.ok': 'Понятно',
    'reset.title': '⚠️ Сброс прогресса',
    'reset.warning': '<strong>ВНИМАНИЕ!</strong> Это действие <u>полностью удалит</u>:',
    'reset.listCoins': '💰 Все монеты',
    'reset.listFish': '🎒 Весь инвентарь рыбы',
    'reset.listIndex': '📖 Открытые виды в индексе',
    'reset.listAq': '🐠 Весь аквариум',
    'reset.listUpgrades': '⬆️ Все улучшения и уровни',
    'reset.listTokens': '🎯 Жетоны мини-игр',
    'reset.listBank': '🏦 Деньги в банке и кредиты',
    'reset.irreversible': 'Это действие <strong style="color:#f43f5e;">НЕОБРАТИМО</strong>.',
    'reset.codeLabel': 'Код подтверждения (введите его на шагах 1 и 2):',
    'reset.step1': 'Шаг 1 / 2 — Введите код подтверждения:',
    'reset.step2': 'Шаг 2 / 2 — Введите код ещё раз:',
    'reset.placeholder': 'Введите 7 цифр',
    'reset.confirm1': 'Подтвердить шаг 1',
    'reset.confirm2': '💀 СБРОСИТЬ ВСЁ',
    'ratFeed.title': '🐀 Покормить крысу',
    'ratFeed.info': 'Крыса будет довольна 5 минут:<br><strong style="color:#4ade80;">+1% удача</strong> · <strong style="color:#fbbf24;">+2% цена продажи</strong><br><span style="font-size: 11px; opacity: 0.7;">Отсылка на <a href="https://astral228777.github.io/rat-coin-game/" target="_blank" style="color:#fbbf24; text-decoration:underline;">Rat Coin Game</a> 🐀💰</span>',
    'ratFeed.choose': 'Выберите рыбу:',

    'notify.token': '🎯 Получен жетон мини-игры!',
    'notify.tokenLimit': '🎯 Лимит жетонов (15)',
    'notify.doubleCatch': '🎏 Двойной улов: +{name}!',
    'notify.errorRoll': 'Ошибка ролла. Попробуйте ещё раз.',
    'notify.inventoryEmpty': 'Инвентарь пуст',
    'notify.sold': 'Продано {count} рыб за 💰{total}',
    'notify.soldOne': 'Продано {n}x {name} за 💰{total}',
    'notify.kept': '🎒 {name} — в инвентарь',
    'notify.soldPending': '💰 {name} — продано за {total}',
    'notify.aqFull': 'Аквариум заполнен!',
    'notify.aqOnlySpecial': 'Только ультимативные и экзотические рыбы!',
    'notify.aqAdded': '{emoji} {name} добавлен в аквариум!',
    'notify.aqRemoved': '{name} возвращён в инвентарь',
    'notify.ratFed': '🐀 Крыса довольна! +1% удача, +2% цена (5 мин)',
    'notify.ratEmpty': 'Инвентарь пуст.<br>Нечего кормить!',
    'notify.bankLimitOverflow': '🏦 Лимит банка достигнут. Излишек ({amount}) переведён в кошелёк',
    'notify.bankDeposit': '🏦 Положено {amount} в банк',
    'notify.bankWithdraw': '🏦 Снято {amount} из банка',
    'notify.bankLimit': 'Лимит банка достигнут',
    'notify.bankBuyFirst': 'Купите Банк в магазине!',
    'notify.creditTaken': '💳 Взят кредит {amount}. Вернуть {owed} за 10 минут',
    'notify.creditAmountErr': 'Сумма должна быть от 1 до {max}',
    'notify.creditNoMoney': 'Недостаточно средств для выплаты кредита!',
    'notify.creditPaid': '✅ Кредит выплачен!',
    'notify.creditAutoPaid': '✅ Кредит автоматически погашен',
    'notify.creditViolation': '🚨 Нарушение кредита (уровень {level})! Долг: {debt}',
    'notify.debtPaid': '💸 Выплачено {amount} в счёт долга',
    'notify.debtFull': '✅ Долг полностью погашен!',
    'notify.debtNothing': 'Нечем платить!',
    'notify.confiscation': '💀 Конфискация! Остаток долга: {amount}',
    'notify.upgradeBought': '{icon} Куплено: {name}!',
    'notify.autorollBuy': 'Купите Автопрокат',
    'notify.autorollOn': 'Авторолл ВКЛЮЧЁН',
    'notify.autorollOff': 'Авторолл ВЫКЛЮЧЕН',
    'notify.customAutorollBuy': 'Купите "Настраиваемый авторолл"',
    'notify.rod2On': '🎏 Вторая удочка ВКЛ',
    'notify.rod2Off': '🎏 Вторая удочка ВЫКЛ',
    'notify.tokenBought': '🎯 Куплен жетон!',
    'notify.tokenNoMoney': 'Недостаточно монет!',
    'notify.minigameWait': '⏱ Подожди {sec} сек',
    'notify.minigameNeedToken': 'Нужен жетон!',
    'notify.minigameError': 'Ошибка мини-игры. Жетон возвращён.',
    'notify.clickWin': '👆 Победа! +{reward} монет и буст',
    'notify.clickLose': '👆 Не успел!',
    'notify.guessWin': '🎲 Угадал! +{reward} монет и буст',
    'notify.guessLose': '🎲 Мимо! Было число {num}',
    'notify.reactionWin': '⚡ Отлично! +{reward} монет и буст',
    'notify.reactionEarly': '⚡ Рано! Жди зелёного',
    'notify.reactionSlow': '⚡ Слишком медленно!',
    'notify.casinoWin': '🎰 УСПЕХ! {name} x{mult} → 💰{reward}',
    'notify.casinoLose': '🎰 Провал! {name} потеряна. Списано 💰{lost}',
    'notify.casinoLoseForgiven': '🎰 Провал! {name} потеряна. Списано 💰{lost} (остаток {forgiven} прощён)',
    'notify.casinoNoFish': 'Нет такой рыбы',
    'notify.resetDone': '💀 Прогресс полностью сброшен!',
    'notify.resetNeed7': 'Нужно ровно 7 цифр',
    'notify.resetWrong': '❌ Неверный код',

    'rarity.common': 'Обычная',
    'rarity.uncommon': 'Необычная',
    'rarity.rare': 'Редкая',
    'rarity.epic': 'Эпическая',
    'rarity.legendary': 'Легендарная',
    'rarity.exotic': 'Экзотическая',
    'rarity.mythic': 'Мифическая',
    'rarity.ultimate': 'УЛЬТИМАТИВНАЯ',

    'fish.perch': 'Окунь', 'fish.crucian': 'Карась', 'fish.roach': 'Плотва',
    'fish.pike': 'Щука', 'fish.zander': 'Судак', 'fish.carp': 'Карп',
    'fish.catfish': 'Сом', 'fish.trout': 'Форель', 'fish.octopus': 'Осьминог',
    'fish.shark': 'Акула', 'fish.swordfish': 'Меч-рыба', 'fish.sturgeon': 'Осётр',
    'fish.whale': 'Кит', 'fish.crab': 'Камчатский Краб', 'fish.manta': 'Манта',
    'fish.searabbit': 'Морской Кролик', 'fish.seaurchin': 'Морской Ёж',
    'fish.coelacanth': 'Латимерия', 'fish.giantsquid': 'Гигантский Кальмар',
    'fish.bluewhale': 'Синий Кит', 'fish.megamouth': 'Большерот', 'fish.greenland': 'Гренландская Акула',

    'ui.casting': 'Клюёт...',
    'ui.coins': 'монет',
    'ui.level': 'Уровень',
    'ui.max': 'МАКС',
    'ui.on': 'ВКЛ',
    'ui.off': 'ВЫКЛ',
    'ui.sellAll': '💰 Продать всё ({total})',
    'ui.sell': 'Продать',
    'ui.feed': '🍽 Скормить',
    'ui.place': '🐠 Поместить',
    'ui.choose': '🎰 Выбрать',
    'ui.play': 'Играть (1 🎯)',
    'ui.hungry': 'голодна',
    'ui.happy': 'довольна 😊 +1% удача, +2% цена',
    'ui.creditReturn': '⏳ Вернуть через:',
    'ui.creditPay': 'Выплатить кредит',
    'ui.debt': 'Долг',
    'ui.debtPay': 'Погасить долг',
    'ui.creditAvailable': 'Доступный кредит:',
    'ui.creditTerms': 'Процент: 20% · Срок: 10 минут',
    'ui.takeCredit': 'Взять кредит',
    'ui.creditLevel5': 'Кредит доступен на 5 уровне банка.',
    'ui.base': 'База:',
    'ui.bankBlocked': 'Банк заблокирован. Погасите долг.',
    'ui.clickFast': 'Кликай быстро!',
    'ui.guessTitle': '🎲 Угадай число 1-5',
    'ui.waitGreen': 'Жди зелёного...',
    'ui.dontClick': 'Кликать сейчас НЕЛЬЗЯ!',
    'ui.press': 'ЖМИ!!!',
    'ui.buff': 'Буст: +10% удача, +5% скорость, +10% цена (30 сек)',

    'upg.luck.name': 'Улучшенная удача',
    'upg.luck.desc': 'Повышает шанс выпадения редких рыб',
    'upg.autoroll.name': 'Автопрокат',
    'upg.autoroll.desc': 'Автоматически забрасывает удочку. Включает автопродажу (фильтры по шестерёнке)',
    'upg.autoroll.hint': 'Требуется удача 2/10',
    'upg.customAutoroll.name': 'Настраиваемый авторолл',
    'upg.customAutoroll.desc': 'Открывает фильтры авторолла: редкости, виды рыб, мин. цена продажи',
    'upg.customAutoroll.hint': 'Требуется Автопрокат',
    'upg.fastRod.name': 'Быстрая удочка',
    'upg.fastRod.desc': 'Ускоряет ручной ролл и автопрокат (по 10% за уровень)',
    'upg.fastRod.hint': 'Требуется Автопрокат 1/1',
    'upg.extraRod.name': 'Вторая удочка',
    'upg.extraRod.desc': 'Шанс поймать 2 рыбы за заброс (+8%/ур). Переключатель на главном экране',
    'upg.extraRod.hint': 'Требуется Быстрая удочка 2/5',
    'upg.minigames.name': 'Мини-игры',
    'upg.minigames.desc': 'Мини-игры: 2000 монет + буст на 30с (+10% удача, +5% скорость, +10% цена)',
    'upg.minigames.hint': 'Требуется Вторая удочка 1/5',
    'upg.casino.name': 'Казино',
    'upg.casino.desc': 'Открывает казино — попытайся продать рыбу в 2/3/4/5 раз дороже!',
    'upg.casino.hint': 'Требуется Мини-игры',
    'upg.aqLevel.name': 'Аквариум',
    'upg.aqLevel.desc': 'Расширяет аквариум: 1 слот → 2 → 3 → 4 → 5. Буст к цене и удаче',
    'upg.aqLevel.hint': 'Требуется удача 10/10',
    'upg.rat.name': 'Крыса',
    'upg.rat.desc': 'Скорми рыбу → на 5 мин: +1% удача, +2% цена. Отсылка на другую игру создателя 🐀💰',
    'upg.rat.hint': 'Требуется Казино',
    'upg.bank.name': 'Банк',
    'upg.bank.desc': 'Храните деньги под проценты (до 25%/час). На 5 уровне — кредиты',
    'upg.bank.hint': 'Требуется Крыса',

    'mg.clicker.name': 'Точный клик',
    'mg.clicker.desc': 'Кликни 10 раз за 3 секунды. +2000 монет',
    'mg.guess.name': 'Угадай число',
    'mg.guess.desc': 'Угадай число 1-5. Правильно = 2000 монет',
    'mg.reaction.name': 'Реакция',
    'mg.reaction.desc': 'Жди зелёного и кликай. +2000 монет',
  },

  en: {
    'title': '🎣 RNG Fishing Deluxe',
    'h1': '🎣 RNG Fishing',
    'subtitle': 'DELUXE EDITION',
    'noJs': 'This game requires JavaScript.<br>Enable it in your browser settings.',
    'updateLog.title': 'Game Update!',
    'multitab.title': 'Game is already open',
    'multitab.text': 'Progress is saved in only one tab.<br>Close this tab and return to the already opened game.',
    'resetBtn.title': 'Reset all progress',
    'resetBtn.text': 'Reset',
    'bank.bar': 'Bank:',
    'bank.rate': '+{rate}%/hour',
    'credit.bar': 'Credit:',
    'aq.bar': 'Aquarium boost:',
    'buff.text': 'Buff: <strong id="buffLuckValue">+0%</strong> luck · <strong id="buffSpeedValue">+0%</strong> speed · <strong id="buffSellValue">+0%</strong> price',
    'rat.label': 'Rat:',
    'rat.feed': '🍽 Feed',
    'rat.collapse': 'Collapse',
    'rat.open': 'Open rat panel',
    'fish.castPrompt': 'Cast your rod!',
    'decision.keep': 'To inventory',
    'decision.sell': 'Sell',
    'roll.btn': 'Cast',
    'autoroll.auto': 'AUTO',
    'autoroll.settings': 'Autoroll settings',
    'rod2.text': 'Second rod',
    'rod2.toggle': 'Toggle second rod',
    'minigame.btn': 'Minigames',
    'casino.btn': 'Casino',
    'stat.coins': 'Coins',
    'shop.btn': 'Shop',
    'inv.btn': 'Inventory',
    'bank.btn': 'Bank',
    'book.btn': 'Fish index',
    'aq.btn': 'Aquarium',
    'close': 'Close',
    'shop.title': '🛒 Shop',
    'shop.balance': 'Your balance: ',
    'book.title': '📖 Fish Index',
    'book.opened': 'Opened',
    'book.totalCaught': 'Total caught',
    'book.record': 'Record 💰',
    'book.rarityChances': '🎲 Chances by rarity',
    'book.note': '"Base" — without bonuses. "Current" — with luck, buffs and aquarium',
    'inv.title': '🎒 Inventory',
    'aq.title': '🐠 Aquarium',
    'aq.info': 'Place <strong style="color:#fbbf24">Ultimate</strong> or <strong style="color:#999">Exotic</strong> fish.<br>Exotic gives <strong>×2.5 more price boost</strong> and <strong>×3 more luck</strong>!<br><span style="font-size: 11px; opacity: 0.7;">Ultimate: +10% 💰, +0.5% 🍀 · Exotic: +25% 💰, +1.5% 🍀</span>',
    'aq.totalBoost': 'Total boost:',
    'aq.available': 'Available fish',
    'ar.title': '⚙️ Autoroll Settings',
    'ar.keepRarities': 'Keep rarities',
    'ar.noFilter': 'If nothing is selected — everything is sold',
    'ar.minPrice': 'Min. sale price',
    'ar.minPriceHint': 'Cheaper fish will be sold automatically',
    'ar.keepSpecies': 'Keep fish species',
    'ar.speciesHint': 'Click to toggle',
    'ar.speciesWarn': '⚠️ Only species you have already caught are shown',
    'mg.title': '🎯 Minigames',
    'mg.tokensPrefix': 'You have',
    'mg.tokensSuffix': '/ 15 tokens',
    'mg.tokenHint': '+1 token per 15 manual rolls · Buy: 1000 💰 · Max: 15',
    'mg.buyToken': '💰 Buy token (1000)',
    'mg.cooldown': '⏱ Cooldown:',
    'mg.sec': 'sec',
    'casino.title': '🎰 Casino',
    'casino.info': 'Choose a fish and a multiplier — try to sell for more!<br><span style="color: #fbbf24;">Higher multiplier — lower chance.</span><br><span style="color: #f43f5e; font-size: 11px;">⚠️ On failure the fish is lost and its value is deducted from your wallet!</span><br><span style="color: #4ade80; font-size: 11px;">🛡️ Money in the bank is protected.</span>',
    'casino.chooseFish': 'Choose a fish from inventory:',
    'casino.back': '← Back',
    'casino.chooseMult': 'Choose a multiplier:',
    'bank.title': '🏦 Bank',
    'bank.level': 'Level {level}/5 · {rate}%/hour · Limit: {limit}',
    'bank.onAccount': 'On account:',
    'bank.wallet': 'In wallet:',
    'bank.deposit': 'Deposit',
    'bank.all': 'All',
    'bank.withdraw': 'Withdraw',
    'bank.tip': '💡 Interest only accrues while the game is open.<br>🛡️ Money in the bank is protected from casino losses.',
    'cvm.title': '⚠️ Violation',
    'cvm.ok': 'Got it',
    'reset.title': '⚠️ Reset Progress',
    'reset.warning': '<strong>WARNING!</strong> This action will <u>completely delete</u>:',
    'reset.listCoins': '💰 All coins',
    'reset.listFish': '🎒 All fish inventory',
    'reset.listIndex': '📖 Opened species in the index',
    'reset.listAq': '🐠 The entire aquarium',
    'reset.listUpgrades': '⬆️ All upgrades and levels',
    'reset.listTokens': '🎯 Minigame tokens',
    'reset.listBank': '🏦 Money in the bank and credits',
    'reset.irreversible': 'This action is <strong style="color:#f43f5e;">IRREVERSIBLE</strong>.',
    'reset.codeLabel': 'Confirmation code (enter it in steps 1 and 2):',
    'reset.step1': 'Step 1 / 2 — Enter the confirmation code:',
    'reset.step2': 'Step 2 / 2 — Enter the code again:',
    'reset.placeholder': 'Enter 7 digits',
    'reset.confirm1': 'Confirm step 1',
    'reset.confirm2': '💀 RESET EVERYTHING',
    'ratFeed.title': '🐀 Feed the rat',
    'ratFeed.info': 'The rat will be happy for 5 minutes:<br><strong style="color:#4ade80;">+1% luck</strong> · <strong style="color:#fbbf24;">+2% sale price</strong><br><span style="font-size: 11px; opacity: 0.7;">Reference to <a href="https://astral228777.github.io/rat-coin-game/" target="_blank" style="color:#fbbf24; text-decoration:underline;">Rat Coin Game</a> 🐀💰</span>',
    'ratFeed.choose': 'Choose a fish:',

    'notify.token': '🎯 Minigame token received!',
    'notify.tokenLimit': '🎯 Token limit (15)',
    'notify.doubleCatch': '🎏 Double catch: +{name}!',
    'notify.errorRoll': 'Roll error. Try again.',
    'notify.inventoryEmpty': 'Inventory is empty',
    'notify.sold': 'Sold {count} fish for 💰{total}',
    'notify.soldOne': 'Sold {n}x {name} for 💰{total}',
    'notify.kept': '🎒 {name} — added to inventory',
    'notify.soldPending': '💰 {name} — sold for {total}',
    'notify.aqFull': 'Aquarium is full!',
    'notify.aqOnlySpecial': 'Only ultimate and exotic fish!',
    'notify.aqAdded': '{emoji} {name} added to aquarium!',
    'notify.aqRemoved': '{name} returned to inventory',
    'notify.ratFed': '🐀 Rat is happy! +1% luck, +2% price (5 min)',
    'notify.ratEmpty': 'Inventory is empty.<br>Nothing to feed!',
    'notify.bankLimitOverflow': '🏦 Bank limit reached. Overflow ({amount}) moved to wallet',
    'notify.bankDeposit': '🏦 Deposited {amount} to bank',
    'notify.bankWithdraw': '🏦 Withdrew {amount} from bank',
    'notify.bankLimit': 'Bank limit reached',
    'notify.bankBuyFirst': 'Buy the Bank in the shop!',
    'notify.creditTaken': '💳 Credit taken {amount}. Repay {owed} in 10 minutes',
    'notify.creditAmountErr': 'Amount must be between 1 and {max}',
    'notify.creditNoMoney': 'Not enough funds to repay credit!',
    'notify.creditPaid': '✅ Credit repaid!',
    'notify.creditAutoPaid': '✅ Credit auto-repaid',
    'notify.creditViolation': '🚨 Credit violation (level {level})! Debt: {debt}',
    'notify.debtPaid': '💸 Paid {amount} toward debt',
    'notify.debtFull': '✅ Debt fully repaid!',
    'notify.debtNothing': 'Nothing to pay with!',
    'notify.confiscation': '💀 Confiscation! Remaining debt: {amount}',
    'notify.upgradeBought': '{icon} Purchased: {name}!',
    'notify.autorollBuy': 'Buy Auto-roll',
    'notify.autorollOn': 'Auto-roll ON',
    'notify.autorollOff': 'Auto-roll OFF',
    'notify.customAutorollBuy': 'Buy "Custom auto-roll"',
    'notify.rod2On': '🎏 Second rod ON',
    'notify.rod2Off': '🎏 Second rod OFF',
    'notify.tokenBought': '🎯 Token purchased!',
    'notify.tokenNoMoney': 'Not enough coins!',
    'notify.minigameWait': '⏱ Wait {sec} sec',
    'notify.minigameNeedToken': 'Token required!',
    'notify.minigameError': 'Minigame error. Token refunded.',
    'notify.clickWin': '👆 Win! +{reward} coins and buff',
    'notify.clickLose': '👆 Too slow!',
    'notify.guessWin': '🎲 Correct! +{reward} coins and buff',
    'notify.guessLose': '🎲 Miss! The number was {num}',
    'notify.reactionWin': '⚡ Great! +{reward} coins and buff',
    'notify.reactionEarly': '⚡ Too early! Wait for green',
    'notify.reactionSlow': '⚡ Too slow!',
    'notify.casinoWin': '🎰 SUCCESS! {name} x{mult} → 💰{reward}',
    'notify.casinoLose': '🎰 Fail! {name} lost. Deducted 💰{lost}',
    'notify.casinoLoseForgiven': '🎰 Fail! {name} lost. Deducted 💰{lost} (remaining {forgiven} forgiven)',
    'notify.casinoNoFish': 'No such fish',
    'notify.resetDone': '💀 Progress fully reset!',
    'notify.resetNeed7': 'Exactly 7 digits required',
    'notify.resetWrong': '❌ Wrong code',

    'rarity.common': 'Common', 'rarity.uncommon': 'Uncommon', 'rarity.rare': 'Rare',
    'rarity.epic': 'Epic', 'rarity.legendary': 'Legendary', 'rarity.exotic': 'Exotic',
    'rarity.mythic': 'Mythic', 'rarity.ultimate': 'ULTIMATE',

    'fish.perch': 'Perch', 'fish.crucian': 'Crucian carp', 'fish.roach': 'Roach',
    'fish.pike': 'Pike', 'fish.zander': 'Zander', 'fish.carp': 'Carp',
    'fish.catfish': 'Catfish', 'fish.trout': 'Trout', 'fish.octopus': 'Octopus',
    'fish.shark': 'Shark', 'fish.swordfish': 'Swordfish', 'fish.sturgeon': 'Sturgeon',
    'fish.whale': 'Whale', 'fish.crab': 'Kamchatka Crab', 'fish.manta': 'Manta Ray',
    'fish.searabbit': 'Sea Rabbit', 'fish.seaurchin': 'Sea Urchin',
    'fish.coelacanth': 'Coelacanth', 'fish.giantsquid': 'Giant Squid',
    'fish.bluewhale': 'Blue Whale', 'fish.megamouth': 'Megamouth Shark', 'fish.greenland': 'Greenland Shark',

    'ui.casting': 'Biting...',
    'ui.coins': 'coins',
    'ui.level': 'Level',
    'ui.max': 'MAX',
    'ui.on': 'ON',
    'ui.off': 'OFF',
    'ui.sellAll': '💰 Sell all ({total})',
    'ui.sell': 'Sell',
    'ui.feed': '🍽 Feed',
    'ui.place': '🐠 Place',
    'ui.choose': '🎰 Choose',
    'ui.play': 'Play (1 🎯)',
    'ui.hungry': 'hungry',
    'ui.happy': 'happy 😊 +1% luck, +2% price',
    'ui.creditReturn': '⏳ Repay in:',
    'ui.creditPay': 'Repay credit',
    'ui.debt': 'DEBT',
    'ui.debtPay': 'Pay debt',
    'ui.creditAvailable': 'Available credit:',
    'ui.creditTerms': 'Rate: 20% · Term: 10 minutes',
    'ui.takeCredit': 'Take credit',
    'ui.creditLevel5': 'Credit is available at bank level 5.',
    'ui.base': 'Base:',
    'ui.bankBlocked': 'Bank is blocked. Repay the debt.',
    'ui.clickFast': 'Click fast!',
    'ui.guessTitle': '🎲 Guess the number 1-5',
    'ui.waitGreen': 'Wait for green...',
    'ui.dontClick': 'Do NOT click now!',
    'ui.press': 'CLICK!!!',
    'ui.buff': 'Buff: +10% luck, +5% speed, +10% price (30 sec)',

    'upg.luck.name': 'Improved luck',
    'upg.luck.desc': 'Increases the chance of rare fish',
    'upg.autoroll.name': 'Auto-roll',
    'upg.autoroll.desc': 'Automatically casts the rod. Enables auto-sell (gear filters)',
    'upg.autoroll.hint': 'Requires luck 2/10',
    'upg.customAutoroll.name': 'Custom auto-roll',
    'upg.customAutoroll.desc': 'Opens autoroll filters: rarities, species, min sale price',
    'upg.customAutoroll.hint': 'Requires Auto-roll',
    'upg.fastRod.name': 'Fast rod',
    'upg.fastRod.desc': 'Speeds up manual roll and auto-roll (10% per level)',
    'upg.fastRod.hint': 'Requires Auto-roll 1/1',
    'upg.extraRod.name': 'Second rod',
    'upg.extraRod.desc': 'Chance to catch 2 fish per cast (+8%/lvl). Toggle on main screen',
    'upg.extraRod.hint': 'Requires Fast rod 2/5',
    'upg.minigames.name': 'Minigames',
    'upg.minigames.desc': 'Minigames: 2000 coins + 30s buff (+10% luck, +5% speed, +10% price)',
    'upg.minigames.hint': 'Requires Second rod 1/5',
    'upg.casino.name': 'Casino',
    'upg.casino.desc': 'Opens the casino — try to sell fish for 2/3/4/5x more!',
    'upg.casino.hint': 'Requires Minigames',
    'upg.aqLevel.name': 'Aquarium',
    'upg.aqLevel.desc': 'Expands the aquarium: 1 slot → 2 → 3 → 4 → 5. Boost to price and luck',
    'upg.aqLevel.hint': 'Requires luck 10/10',
    'upg.rat.name': 'Rat',
    'upg.rat.desc': 'Feed a fish → for 5 min: +1% luck, +2% price. Reference to another game by the creator 🐀💰',
    'upg.rat.hint': 'Requires Casino',
    'upg.bank.name': 'Bank',
    'upg.bank.desc': 'Keep money with interest (up to 25%/hour). At level 5 — credits',
    'upg.bank.hint': 'Requires Rat',

    'mg.clicker.name': 'Precise click',
    'mg.clicker.desc': 'Click 10 times in 3 seconds. +2000 coins',
    'mg.guess.name': 'Guess the number',
    'mg.guess.desc': 'Guess the number 1-5. Correct = 2000 coins',
    'mg.reaction.name': 'Reaction',
    'mg.reaction.desc': 'Wait for green and click. +2000 coins',
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || 'ru';
if (!I18N[currentLang]) currentLang = 'ru';

function t(key, params = {}) {
  const dict = I18N[currentLang] || I18N.ru;
  let str = dict[key];
  if (str === undefined) str = I18N.ru[key];
  if (str === undefined) return key;
  return str.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? params[k] : `{${k}}`));
}

function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });
  document.documentElement.lang = currentLang;
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = currentLang === 'ru' ? '🌐 EN' : '🌐 RU';
  // плейсхолдеры
  const r1 = document.getElementById('resetInput1');
  const r2 = document.getElementById('resetInput2');
  if (r1) r1.placeholder = t('reset.placeholder');
  if (r2) r2.placeholder = t('reset.placeholder');
}

function setLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'ru';
  localStorage.setItem(LANG_KEY, currentLang);
  applyStaticTranslations();
  try {
    if (typeof updateAllUI === 'function') updateAllUI();
    if (typeof renderShop === 'function') renderShop();
    if (typeof renderBook === 'function') renderBook();
    if (typeof renderAquarium === 'function') renderAquarium();
    if (typeof renderInventoryModal === 'function') renderInventoryModal();
    if (typeof renderMinigames === 'function') renderMinigames();
    if (typeof renderCasino === 'function') renderCasino();
    if (typeof renderAutorollSettings === 'function') renderAutorollSettings();
    if (typeof updateRatUI === 'function') updateRatUI();
    if (typeof renderBankModal === 'function') {
      const m = document.getElementById('bankModal');
      if (m && m.classList.contains('active')) renderBankModal();
    }
  } catch (e) { console.warn('i18n redraw error', e); }
}

// ============================================================
// === ДАЛЬШЕ ИДЁТ ВАШ game.js — с заменёнными строками ===
// ============================================================

let totalCaughtGlobal = 0;
let manualRollsCount = 0;

const CURRENT_VERSION = 'v1.8';
const UPDATE_LOG_KEY = 'fih-game-last-seen-version';

function getUpdateLogContent() {
  if (currentLang === 'en') {
    return `
      <ul>
        <li>🏦 <strong>Bank</strong> — new upgrade! Keep money with interest (up to 25%/hour). Unlocks after Rat</li>
        <li>💳 <strong>Credit</strong> — at bank level 5 you can take a credit at 20%. Don't repay on time — face the consequences!</li>
        <li>⚖️ <strong>Casino</strong> — chances increased, but on loss the fish value is deducted too</li>
        <li>🐠 <strong>Aquarium</strong> — now gives a luck boost (exotics are better than ultimates!)</li>
        <li>📖 <strong>Index</strong> — shows current chances with all buffs and upgrades</li>
        <li>⚖️ <strong>Balance</strong> — each next rarity is strictly rarer than the previous</li>
      </ul>
      <div class="ul-hint">Good luck fishing!</div>
    `;
  }
  return `
    <ul>
      <li>🏦 <strong>Банк</strong> — новый апгрейд! Храните деньги под проценты (до 25%/час). Открывается после Крысы</li>
      <li>💳 <strong>Кредит</strong> — на 5 уровне банка можно взять кредит под 20%. Не вернёте вовремя — ждите последствий!</li>
      <li>⚖️ <strong>Казино</strong> — шансы повышены, но при проигрыше теперь списывается и стоимость рыбы</li>
      <li>🐠 <strong>Аквариум</strong> — теперь даёт буст к удаче (экзотика лучше ультимативов!)</li>
      <li>📖 <strong>Индекс</strong> — показывает текущие шансы с учётом всех бафов и улучшений</li>
      <li>⚖️ <strong>Баланс</strong> — каждая следующая редкость строго реже предыдущей</li>
    </ul>
    <div class="ul-hint">Удачи на рыбалке!</div>
  `;
}

function showUpdateLog() {
  const lastSeen = localStorage.getItem(UPDATE_LOG_KEY);
  if (lastSeen === CURRENT_VERSION) return;
  const logEl = document.getElementById('updateLog');
  const bodyEl = document.getElementById('updateLogBody');
  if (!logEl || !bodyEl) return;
  bodyEl.innerHTML = `<div class="ul-version">${CURRENT_VERSION}</div>${getUpdateLogContent()}`;
  logEl.classList.remove('hidden');
  logEl.classList.remove('closing');
  clearTimeout(logEl._timer);
  logEl._timer = setTimeout(hideUpdateLog, 15000);
}
function hideUpdateLog() {
  const logEl = document.getElementById('updateLog');
  if (!logEl) return;
  logEl.classList.add('closing');
  setTimeout(() => { logEl.classList.add('hidden'); logEl.classList.remove('closing'); }, 400);
  localStorage.setItem(UPDATE_LOG_KEY, CURRENT_VERSION);
}
const updateLogCloseBtn = document.getElementById('updateLogClose');
if (updateLogCloseBtn) updateLogCloseBtn.addEventListener('click', hideUpdateLog);

const TAB_KEY = 'fih-game-active-tab';
const TAB_ID = 'tab_' + Date.now() + '_' + Math.random().toString(36).slice(2);
function checkMultitab() {
  const activeTab = localStorage.getItem(TAB_KEY);
  if (activeTab && activeTab !== TAB_ID) {
    const hb = localStorage.getItem(TAB_KEY + '_hb');
    if (hb && (Date.now() - parseInt(hb)) < 3000) {
      document.getElementById('multitabOverlay').classList.add('active');
      return false;
    }
  }
  claimTab();
  return true;
}
function claimTab() { localStorage.setItem(TAB_KEY, TAB_ID); localStorage.setItem(TAB_KEY + '_hb', Date.now().toString()); }
function releaseTab() { if (localStorage.getItem(TAB_KEY) === TAB_ID) { localStorage.removeItem(TAB_KEY); localStorage.removeItem(TAB_KEY + '_hb'); } }
let heartbeatInterval = null;
function startHeartbeat() {
  heartbeatInterval = setInterval(() => {
    if (localStorage.getItem(TAB_KEY) === TAB_ID) localStorage.setItem(TAB_KEY + '_hb', Date.now().toString());
    else { document.getElementById('multitabOverlay').classList.add('active'); if (heartbeatInterval) clearInterval(heartbeatInterval); }
  }, 1500);
}
window.addEventListener('beforeunload', releaseTab);

const SAVE_KEY = 'fih-game-save-v1';
function saveGame() {
  try {
    const data = {
      totalCaught: gameState.totalCaught, coins: gameState.coins, inventory: gameState.inventory,
      caughtSpecies: gameState.caughtSpecies, aquarium: gameState.aquarium, upgrades: gameState.upgrades,
      autorollFilters: gameState.autorollFilters, bestValue: gameState.bestValue, minigameTokens: gameState.minigameTokens,
      rod2Enabled: gameState.rod2Enabled, lastMinigameTime: gameState.lastMinigameTime,
      ratState: gameState.rat.state, ratVisible: gameState.rat.visible, ratFedUntil: gameState.rat.fedUntil,
      bank: gameState.bank,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) { console.warn('Save error', e); }
}
let saveTimer = null;
function scheduleSave() { clearTimeout(saveTimer); saveTimer = setTimeout(saveGame, 1000); }
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    Object.assign(gameState, {
      totalCaught: data.totalCaught || 0, coins: data.coins || 0, inventory: data.inventory || {},
      caughtSpecies: data.caughtSpecies || {}, aquarium: data.aquarium || [],
      upgrades: Object.assign({ luck: 0, autoroll: false, customAutoroll: false, aqLevel: 0, fastRod: 0, minigames: false, extraRod: 0, casino: false, rat: false }, data.upgrades || {}),
      autorollFilters: Object.assign({ rarities: [], species: [], minPrice: 0 }, data.autorollFilters || {}),
      bestValue: data.bestValue || 0, minigameTokens: data.minigameTokens || 0,
      rod2Enabled: data.rod2Enabled !== false, lastMinigameTime: data.lastMinigameTime || 0,
      rat: { state: data.ratState || 'hungry', visible: data.ratVisible !== false, fedUntil: data.ratFedUntil || 0 },
      bank: Object.assign({ level: 0, balance: 0, lastTick: Date.now(), credit: { active: false, amount: 0, owed: 0, dueAt: 0 }, debt: 0, penaltyLevel: 0 }, data.bank || {}),
    });
    gameState.bank.lastTick = Date.now();
    return true;
  } catch (e) { console.warn('Load error', e); return false; }
}
setInterval(saveGame, 15000);
window.addEventListener('beforeunload', saveGame);

const rarityMultiplier = { common: 1, uncommon: 2.2, rare: 6, epic: 14, legendary: 45, exotic: 120, mythic: 300, ultimate: 900 };
const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'exotic', 'mythic', 'ultimate'];
function rarityName(r) { return t('rarity.' + r); }

const fishList = [
  { id: 'perch', emoji: '🐟', rarity: 'common', chance: 33.0, price: 5 },
  { id: 'crucian', emoji: '🐠', rarity: 'common', chance: 27.0, price: 4 },
  { id: 'roach', emoji: '🐟', rarity: 'common', chance: 21.0, price: 3 },
  { id: 'pike', emoji: '🐡', rarity: 'uncommon', chance: 7.0, price: 15 },
  { id: 'zander', emoji: '🐟', rarity: 'uncommon', chance: 5.0, price: 18 },
  { id: 'carp', emoji: '🐠', rarity: 'uncommon', chance: 3.5, price: 20 },
  { id: 'catfish', emoji: '🐋', rarity: 'rare', chance: 1.5, price: 60 },
  { id: 'trout', emoji: '🐟', rarity: 'rare', chance: 1.0, price: 80 },
  { id: 'octopus', emoji: '🐙', rarity: 'rare', chance: 0.7, price: 100 },
  { id: 'shark', emoji: '🦈', rarity: 'epic', chance: 0.3, price: 250 },
  { id: 'swordfish', emoji: '🗡️', rarity: 'epic', chance: 0.2, price: 300 },
  { id: 'sturgeon', emoji: '🐟', rarity: 'epic', chance: 0.15, price: 400 },
  { id: 'whale', emoji: '🐳', rarity: 'legendary', chance: 0.08, price: 500 },
  { id: 'crab', emoji: '🦀', rarity: 'legendary', chance: 0.05, price: 800 },
  { id: 'manta', emoji: '🐟', rarity: 'legendary', chance: 0.04, price: 900 },
  { id: 'searabbit', emoji: '🐰', rarity: 'exotic', chance: 0.020, price: 6000 },
  { id: 'seaurchin', emoji: '🦔', rarity: 'exotic', chance: 0.015, price: 7000 },
  { id: 'coelacanth', emoji: '🐟', rarity: 'mythic', chance: 0.012, price: 1500 },
  { id: 'giantsquid', emoji: '🦑', rarity: 'mythic', chance: 0.008, price: 2000 },
  { id: 'bluewhale', emoji: '🌈', rarity: 'ultimate', chance: 0.006, price: 10000 },
  { id: 'megamouth', emoji: '🌈', rarity: 'ultimate', chance: 0.004, price: 8000 },
  { id: 'greenland', emoji: '🌈', rarity: 'ultimate', chance: 0.003, price: 12000 },
];
function fishName(id) { return t('fish.' + id); }

const AQUARIUM_LEVELS = [ { level: 0, slots: 1 }, { level: 1, slots: 2 }, { level: 2, slots: 3 }, { level: 3, slots: 4 }, { level: 4, slots: 5 } ];
const BANK_LEVELS = [ { level: 0, limit: 0, rate: 0 }, { level: 1, limit: 100000, rate: 5 }, { level: 2, limit: 1000000, rate: 8 }, { level: 3, limit: 10000000, rate: 12 }, { level: 4, limit: 100000000, rate: 18 }, { level: 5, limit: 1000000000, rate: 25 } ];

function getAqSlots() { const lvl = Math.max(0, Math.min(gameState.upgrades.aqLevel || 0, AQUARIUM_LEVELS.length - 1)); return AQUARIUM_LEVELS[lvl].slots; }
function getBankInfo() { return BANK_LEVELS[Math.max(0, Math.min(gameState.bank.level || 0, 5))]; }

const MINIGAME_TOKEN_MAX = 15;
const MINIGAME_COOLDOWN = 60 * 1000;
const MINIGAME_BUFF_DURATION = 30 * 1000;
const MINIGAME_BUFF_LUCK = 10;
const MINIGAME_BUFF_SPEED = 5;
const MINIGAME_BUFF_SELL = 10;
const MINIGAME_REWARD = 2000;
const RAT_FEED_DURATION = 5 * 60 * 1000;
const RAT_LUCK_BONUS = 1;
const RAT_SELL_BONUS = 2;

const gameState = {
  totalCaught: 0, coins: 0, inventory: {}, caughtSpecies: {}, aquarium: [], bestValue: 0, minigameTokens: 0,
  buff: { luckBoost: 0, speedBoost: 0, sellBoost: 0, expiresAt: 0 }, rod2Enabled: true, lastMinigameTime: 0,
  rat: { state: 'hungry', visible: true, fedUntil: 0 },
  upgrades: { luck: 0, autoroll: false, customAutoroll: false, aqLevel: 0, fastRod: 0, minigames: false, extraRod: 0, casino: false, rat: false },
  autorollFilters: { rarities: [], species: [], minPrice: 0 }, autorollActive: false,
  bank: { level: 0, balance: 0, lastTick: Date.now(), credit: { active: false, amount: 0, owed: 0, dueAt: 0 }, debt: 0, penaltyLevel: 0 }
};

function upgradeName(u) { return t('upg.' + u.id + '.name'); }
function upgradeDesc(u) { return t('upg.' + u.id + '.desc'); }
function upgradeHint(u) { return u.lockedHintKey ? t('upg.' + u.id + '.hint') : ''; }

const upgradesList = [
  { id: 'luck', icon: '🍀', maxLevel: 10, baseCost: 300, costMult: 1.6, isUnlocked: () => true, getLevel: () => gameState.upgrades.luck, onBuy: () => { gameState.upgrades.luck++; } },
  { id: 'autoroll', icon: '🔄', maxLevel: 1, baseCost: 1500, costMult: 1, isUnlocked: () => gameState.upgrades.luck >= 2, getLevel: () => gameState.upgrades.autoroll ? 1 : 0, onBuy: () => { gameState.upgrades.autoroll = true; }, lockedHintKey: 'upg.autoroll.hint' },
  { id: 'customAutoroll', icon: '⚙️', maxLevel: 1, baseCost: 8000, costMult: 1, isUnlocked: () => gameState.upgrades.autoroll, getLevel: () => gameState.upgrades.customAutoroll ? 1 : 0, onBuy: () => { gameState.upgrades.customAutoroll = true; }, lockedHintKey: 'upg.customAutoroll.hint' },
  { id: 'fastRod', icon: '🎣', maxLevel: 5, baseCost: 5000, costMult: 1.9, isUnlocked: () => gameState.upgrades.autoroll, getLevel: () => gameState.upgrades.fastRod, onBuy: () => { gameState.upgrades.fastRod++; }, lockedHintKey: 'upg.fastRod.hint' },
  { id: 'extraRod', icon: '🎏', maxLevel: 5, baseCost: 12000, costMult: 2.0, isUnlocked: () => gameState.upgrades.fastRod >= 2, getLevel: () => gameState.upgrades.extraRod, onBuy: () => { gameState.upgrades.extraRod++; }, lockedHintKey: 'upg.extraRod.hint' },
  { id: 'minigames', icon: '🎯', maxLevel: 1, baseCost: 25000, costMult: 1, isUnlocked: () => gameState.upgrades.extraRod >= 1, getLevel: () => gameState.upgrades.minigames ? 1 : 0, onBuy: () => { gameState.upgrades.minigames = true; }, lockedHintKey: 'upg.minigames.hint' },
  { id: 'casino', icon: '🎰', maxLevel: 1, baseCost: 35000, costMult: 1, isUnlocked: () => gameState.upgrades.minigames, getLevel: () => gameState.upgrades.casino ? 1 : 0, onBuy: () => { gameState.upgrades.casino = true; }, lockedHintKey: 'upg.casino.hint' },
  { id: 'aqLevel', icon: '🐠', maxLevel: 4, baseCost: 40000, costMult: 2.2, isUnlocked: () => gameState.upgrades.luck >= 10, getLevel: () => gameState.upgrades.aqLevel, onBuy: () => { gameState.upgrades.aqLevel++; }, lockedHintKey: 'upg.aqLevel.hint' },
  { id: 'rat', icon: '🐀', maxLevel: 1, baseCost: 15000, costMult: 1, isUnlocked: () => gameState.upgrades.casino, getLevel: () => gameState.upgrades.rat ? 1 : 0, onBuy: () => { gameState.upgrades.rat = true; }, lockedHintKey: 'upg.rat.hint', link: 'https://astral228777.github.io/rat-coin-game/', linkText: '🐀 Rat Coin Game' },
  { id: 'bank', icon: '🏦', maxLevel: 5, baseCost: 50000, costMult: 2.5, isUnlocked: () => gameState.upgrades.rat, getLevel: () => gameState.bank.level, onBuy: () => { gameState.bank.level++; }, lockedHintKey: 'upg.bank.hint' }
];

const minigamesList = [
  { id: 'clicker', icon: '👆', run: runClickGame },
  { id: 'guess', icon: '🎲', run: runGuessGame },
  { id: 'reaction', icon: '⚡', run: runReactionGame },
];

const casinoChances = {
  common: { 2: 92, 3: 65, 4: 35, 5: 15 }, uncommon: { 2: 84, 3: 55, 4: 27, 5: 11 },
  rare: { 2: 75, 3: 45, 4: 20, 5: 9 }, epic: { 2: 65, 3: 35, 4: 15, 5: 6 },
  legendary: { 2: 55, 3: 27, 4: 11, 5: 5 }, exotic: { 2: 45, 3: 22, 4: 9, 5: 4 },
  mythic: { 2: 35, 3: 16, 4: 7, 5: 3 }, ultimate: { 2: 30, 3: 14, 4: 6, 5: 2.5 },
};

const $ = id => document.getElementById(id);
const rollBtn = $('rollBtn'), fishEmoji = $('fishEmoji'), fishNameEl = $('fishName'), fishRarity = $('fishRarity'), fishValue = $('fishValue');
const catchDisplay = $('catchDisplay'), coinsDisplay = $('coinsDisplay'), shopCoins = $('shopCoins'), inventoryCoins = $('inventoryCoins');
const notificationEl = $('notification'), autorollToggle = $('autorollToggle'), autorollIcon = $('autorollIcon'), autorollSettingsBtn = $('autorollSettingsBtn');
const aqBadge = $('aqBadge'), aqBoostValue = $('aqBoostValue'), aqCount = $('aqCount'), decisionRow = $('decisionRow'), keepBtn = $('keepBtn');
const sellBtn = $('sellBtn'), decPrice = $('decPrice'), extraBar = $('extraBar'), minigameBadge = $('minigameBadge'), rod2ToggleRow = $('rod2ToggleRow');
const rod2Toggle = $('rod2Toggle'), rod2State = $('rod2State'), buffBar = $('buffBar');

function formatNumber(n) { if (n >= 1e9) return (n/1e9).toFixed(2) + 'B'; if (n >= 1e6) return (n/1e6).toFixed(2) + 'M'; if (n >= 1e3) return (n/1e3).toFixed(2) + 'K'; return Math.floor(n).toString(); }
function notify(msg, type = '') { notificationEl.textContent = msg; notificationEl.className = 'notification show ' + type; clearTimeout(notificationEl._timer); notificationEl._timer = setTimeout(() => { notificationEl.className = 'notification ' + type; }, 2200); }
function getRarityColor(rarity) { return { common: '#b0b0b0', uncommon: '#4ade80', rare: '#38bdf8', epic: '#c084fc', legendary: '#fbbf24', exotic: '#999', mythic: '#f43f5e', ultimate: '#ffffff' }[rarity] || '#fff'; }

function isBuffActive() { return gameState.buff.expiresAt > Date.now(); }
function isRatFed() { return gameState.upgrades.rat && gameState.rat.state === 'happy' && gameState.rat.fedUntil > Date.now(); }
function getBuffLuckBonus() { let bonus = isBuffActive() ? MINIGAME_BUFF_LUCK : 0; if (isRatFed()) bonus += RAT_LUCK_BONUS; return bonus; }
function getBuffSpeedBonus() { return isBuffActive() ? MINIGAME_BUFF_SPEED : 0; }
function getBuffSellBonus() { let bonus = isBuffActive() ? MINIGAME_BUFF_SELL : 0; if (isRatFed()) bonus += RAT_SELL_BONUS; return bonus; }

function applyMinigameBuff() {
  gameState.buff.luckBoost = MINIGAME_BUFF_LUCK; gameState.buff.speedBoost = MINIGAME_BUFF_SPEED; gameState.buff.sellBoost = MINIGAME_BUFF_SELL;
  gameState.buff.expiresAt = Date.now() + MINIGAME_BUFF_DURATION; updateBuffBar(); scheduleSave();
}
function updateBuffBar() {
  if (isBuffActive()) {
    buffBar.classList.remove('hidden');
    const left = Math.max(0, Math.ceil((gameState.buff.expiresAt - Date.now()) / 1000));
    $('buffTimer').textContent = left + 's'; $('buffLuckValue').textContent = '+' + gameState.buff.luckBoost + '%';
    $('buffSpeedValue').textContent = '+' + gameState.buff.speedBoost + '%';
    const sellEl = $('buffSellValue'); if (sellEl) sellEl.textContent = '+' + gameState.buff.sellBoost + '%';
  } else { buffBar.classList.add('hidden'); }
}
setInterval(updateBuffBar, 1000);

function getAquariumLuckBonus() { let bonus = 0; for (const aq of gameState.aquarium) { const fish = fishList.find(f => f.id === aq.fishId); if (!fish) continue; if (fish.rarity === 'ultimate') bonus += 0.005; if (fish.rarity === 'exotic') bonus += 0.015; } return bonus; }
function rollFish() {
  const luckLevel = gameState.upgrades.luck; const buffLuck = getBuffLuckBonus() / 100; const baseLuckBoost = 1 + luckLevel * 0.12 + buffLuck; const aqLuckBonus = getAquariumLuckBonus();
  const weighted = fishList.map(f => { let weight = f.chance; const rarityIdx = rarityOrder.indexOf(f.rarity); if (rarityIdx >= 4) { weight *= baseLuckBoost; weight *= (1 + aqLuckBonus); } else if (rarityIdx === 3) { weight *= (1 + luckLevel * 0.08); } return { fish: f, weight }; });
  const total = weighted.reduce((s, x) => s + x.weight, 0); let r = Math.random() * total;
  for (const x of weighted) { r -= x.weight; if (r <= 0) return x.fish; } return fishList[0];
}
function calcCurrentChances() {
  const luckLevel = gameState.upgrades.luck; const buffLuck = getBuffLuckBonus() / 100; const baseLuckBoost = 1 + luckLevel * 0.12 + buffLuck; const aqLuckBonus = getAquariumLuckBonus();
  let totalWeight = 0;
  const weights = fishList.map(f => { let weight = f.chance; const rarityIdx = rarityOrder.indexOf(f.rarity); if (rarityIdx >= 4) { weight *= baseLuckBoost; weight *= (1 + aqLuckBonus); } else if (rarityIdx === 3) { weight *= (1 + luckLevel * 0.08); } totalWeight += weight; return { fish: f, weight }; });
  const result = {}; weights.forEach(({ fish, weight }) => { result[fish.id] = { percent: (weight / totalWeight) * 100, oneIn: weight > 0 ? Math.round(totalWeight / weight) : Infinity }; }); return result;
}
function calcFishValue(fish) { return Math.floor(fish.price * rarityMultiplier[fish.rarity]); }
function getAquariumSellBonus() { let bonus = 0; for (const aq of gameState.aquarium) { const fish = fishList.find(f => f.id === aq.fishId); if (!fish) continue; if (fish.rarity === 'ultimate') bonus += 0.10; if (fish.rarity === 'exotic') bonus += 0.25; } return bonus; }
function applyAquariumBoost(value) { const aquariumBoost = getAquariumSellBonus(); const buffSellBoost = getBuffSellBonus() / 100; return Math.floor(value * (1 + aquariumBoost + buffSellBoost)); }

function registerCatch(fish, value) { gameState.totalCaught++; totalCaughtGlobal++; if (value > gameState.bestValue) gameState.bestValue = value; if (!gameState.caughtSpecies[fish.id]) gameState.caughtSpecies[fish.id] = true; }

let isRolling = false;
let pendingCatch = null;
async function castRod(silent = false) {
  if (isRolling) return; if (pendingCatch) return;
  isRolling = true; decisionRow.classList.remove('active'); let spinInterval = null;
  try {
    const fastRodBonus = (gameState.upgrades.fastRod || 0) * 0.10; const buffSpeed = getBuffSpeedBonus() / 100; const rodSpeed = Math.max(0.25, 1 - fastRodBonus - buffSpeed);
    if (!silent) rollBtn.disabled = true;
    catchDisplay.classList.remove('glow-epic','glow-legendary','glow-exotic','glow-mythic','glow-ultimate'); catchDisplay.classList.add('rolling');
    fishEmoji.classList.remove('pop'); fishEmoji.classList.add('spinning'); fishNameEl.textContent = t('ui.casting'); fishNameEl.style.color = '#fff'; fishRarity.textContent = ''; fishRarity.className = 'fish-rarity'; fishValue.textContent = '';
    const spinEmojis = ['🐟', '🐠', '🐡', '🦈', '🐙', '🦑', '🐳', '🦀', '🌈', '🐰', '🦔'];
    spinInterval = setInterval(() => { fishEmoji.textContent = spinEmojis[Math.floor(Math.random() * spinEmojis.length)]; }, 70);
    const baseDelay = silent ? 4000 : 2200; const delay = Math.floor(baseDelay * rodSpeed); await new Promise(r => setTimeout(r, delay));
    clearInterval(spinInterval); spinInterval = null; catchDisplay.classList.remove('rolling'); fishEmoji.classList.remove('spinning');
    const fish = rollFish(); const value = applyAquariumBoost(calcFishValue(fish));
    fishEmoji.textContent = fish.emoji; fishEmoji.classList.add('pop'); fishNameEl.textContent = fishName(fish.id); fishNameEl.style.color = getRarityColor(fish.rarity);
    fishRarity.textContent = rarityName(fish.rarity); fishRarity.className = 'fish-rarity rarity-' + fish.rarity; fishValue.textContent = `💰 ${formatNumber(value)} ${t('ui.coins')}`;
    if (fish.rarity === 'epic') catchDisplay.classList.add('glow-epic'); if (fish.rarity === 'legendary') catchDisplay.classList.add('glow-legendary'); if (fish.rarity === 'exotic') catchDisplay.classList.add('glow-exotic'); if (fish.rarity === 'mythic') catchDisplay.classList.add('glow-mythic'); if (fish.rarity === 'ultimate') catchDisplay.classList.add('glow-ultimate');
    registerCatch(fish, value);
    const extraChance = gameState.rod2Enabled ? (gameState.upgrades.extraRod || 0) * 0.08 : 0; let bonusFish = null, bonusValue = 0;
    if (extraChance > 0 && Math.random() < extraChance) { bonusFish = rollFish(); bonusValue = applyAquariumBoost(calcFishValue(bonusFish)); registerCatch(bonusFish, bonusValue); }
    if (!silent) {
      manualRollsCount++; if (gameState.upgrades.minigames && manualRollsCount % 15 === 0) { if (gameState.minigameTokens < MINIGAME_TOKEN_MAX) { gameState.minigameTokens++; notify(t('notify.token'), 'gold'); } else { notify(t('notify.tokenLimit'), 'error'); } }
      if (bonusFish) { notify(t('notify.doubleCatch', { name: fishName(bonusFish.id) }), 'gold'); pendingCatch = { fish, value, bonusFish, bonusValue }; } else { pendingCatch = { fish, value }; }
      decPrice.textContent = `+💰${formatNumber(value)}`; decisionRow.classList.add('active'); rollBtn.disabled = true; updateAllUI(); scheduleSave(); return;
    }
    handleFishCatch(fish, value); if (bonusFish) handleFishCatch(bonusFish, bonusValue); updateAllUI(); scheduleSave();
  } catch (e) { console.error('castRod error', e); notify(t('notify.errorRoll'), 'error'); catchDisplay.classList.remove('rolling'); fishEmoji.classList.remove('spinning'); if (!silent) rollBtn.disabled = false; } finally { if (spinInterval) clearInterval(spinInterval); isRolling = false; }
}

function decideKeep() { if (!pendingCatch) return; const { fish, bonusFish } = pendingCatch; gameState.inventory[fish.id] = (gameState.inventory[fish.id] || 0) + 1; let msg = `🎒 ${fishName(fish.id)}`; if (bonusFish) { gameState.inventory[bonusFish.id] = (gameState.inventory[bonusFish.id] || 0) + 1; msg += ` + ${fishName(bonusFish.id)}`; } notify(msg + ' ' + (currentLang === 'en' ? '— to inventory' : '— в инвентарь')); finishDecision(); }
function decideSell() { if (!pendingCatch) return; const { fish, value, bonusFish, bonusValue } = pendingCatch; let total = value; let msg = `💰 ${fishName(fish.id)}`; if (bonusFish) { total += bonusValue; msg += ` + ${fishName(bonusFish.id)}`; } gameState.coins += total; notify(`${msg} — ${currentLang === 'en' ? 'sold for' : 'продано за'} ${formatNumber(total)}`, 'gold'); finishDecision(); }
function finishDecision() { pendingCatch = null; decisionRow.classList.remove('active'); rollBtn.disabled = false; updateAllUI(); scheduleSave(); }

function handleFishCatch(fish, value) { if (gameState.autorollActive) { if (shouldAutorollKeep(fish, value)) { gameState.inventory[fish.id] = (gameState.inventory[fish.id] || 0) + 1; } else { gameState.coins += value; } } else { gameState.inventory[fish.id] = (gameState.inventory[fish.id] || 0) + 1; } }
function shouldAutorollKeep(fish, value) { const f = gameState.autorollFilters; const hasRarityFilter = f.rarities.length > 0; const hasSpeciesFilter = f.species.length > 0; const hasPriceFilter = f.minPrice > 0; if (!hasRarityFilter && !hasSpeciesFilter && !hasPriceFilter) return false; const rarityMatch = !hasRarityFilter || f.rarities.includes(fish.rarity); const speciesMatch = !hasSpeciesFilter || f.species.includes(fish.id); const priceMatch = !hasPriceFilter || value >= f.minPrice; return rarityMatch && speciesMatch && priceMatch; }

function sellFishQty(fishId, qty) { const have = gameState.inventory[fishId] || 0; const n = Math.min(qty, have); if (n < 1) return; const fish = fishList.find(f => f.id === fishId); const unitValue = applyAquariumBoost(calcFishValue(fish)); const totalValue = unitValue * n; gameState.inventory[fishId] -= n; if (gameState.inventory[fishId] <= 0) delete gameState.inventory[fishId]; gameState.coins += totalValue; notify(t('notify.soldOne', { n, name: fishName(fish.id), total: formatNumber(totalValue) }), 'gold'); updateAllUI(); scheduleSave(); }
function sellAll() { let total = 0, count = 0; for (const [fishId, num] of Object.entries(gameState.inventory)) { const fish = fishList.find(f => f.id === fishId); if (!fish) continue; total += applyAquariumBoost(calcFishValue(fish)) * num; count += num; } if (count === 0) { notify(t('notify.inventoryEmpty'), 'error'); return; } gameState.inventory = {}; gameState.coins += total; notify(t('notify.sold', { count, total: formatNumber(total) }), 'gold'); updateAllUI(); scheduleSave(); }

function addToAquarium(fishId) { const slots = getAqSlots(); if (gameState.aquarium.length >= slots) { notify(t('notify.aqFull'), 'error'); return; } const have = gameState.inventory[fishId] || 0; if (have < 1) return; const fish = fishList.find(f => f.id === fishId); if (fish.rarity !== 'ultimate' && fish.rarity !== 'exotic') { notify(t('notify.aqOnlySpecial'), 'error'); return; } const value = applyAquariumBoost(calcFishValue(fish)); gameState.inventory[fishId]--; if (gameState.inventory[fishId] <= 0) delete gameState.inventory[fishId]; gameState.aquarium.push({ fishId, value }); notify(t('notify.aqAdded', { emoji: fish.emoji, name: fishName(fish.id) })); updateAllUI(); scheduleSave(); }
function removeFromAquarium(idx) { if (idx < 0 || idx >= gameState.aquarium.length) return; const aq = gameState.aquarium[idx]; const fish = fishList.find(f => f.id === aq.fishId); gameState.inventory[aq.fishId] = (gameState.inventory[aq.fishId] || 0) + 1; gameState.aquarium.splice(idx, 1); notify(t('notify.aqRemoved', { name: fishName(fish.id) })); updateAllUI(); scheduleSave(); }

function updateRatUI() {
  const ratBar = $('ratBar'); const ratMini = $('ratMini');
  if (!gameState.upgrades.rat) { ratBar.classList.add('hidden'); ratMini.classList.add('hidden'); return; }
  if (gameState.rat.state === 'happy' && gameState.rat.fedUntil <= Date.now()) { gameState.rat.state = 'hungry'; }
  if (gameState.rat.visible) { ratBar.classList.remove('hidden'); ratMini.classList.add('hidden'); } else { ratBar.classList.add('hidden'); ratMini.classList.remove('hidden'); }
  const stateEl = $('ratState');
  if (isRatFed()) { const left = Math.max(0, Math.ceil((gameState.rat.fedUntil - Date.now()) / 1000)); const m = Math.floor(left / 60); const s = left % 60; const timeStr = m > 0 ? `${m}${currentLang==='en'?'m':'м'} ${s}${currentLang==='en'?'s':'с'}` : `${s}${currentLang==='en'?'s':'с'}`; stateEl.textContent = `${t('ui.happy')} · ${timeStr}`; stateEl.style.color = '#4ade80'; } else { stateEl.textContent = t('ui.hungry'); stateEl.style.color = '#fbbf24'; }
}
setInterval(updateRatUI, 1000);
function openRatFeedModal() {
  const container = $('ratFishList'); container.innerHTML = '';
  const keys = Object.keys(gameState.inventory);
  if (keys.length === 0) { container.innerHTML = `<div class="empty-msg">${t('notify.ratEmpty')}</div>`; $('ratFeedModal').classList.add('active'); return; }
  const sorted = keys.sort((a, b) => { const fa = fishList.find(f => f.id === a); const fb = fishList.find(f => f.id === b); return rarityOrder.indexOf(fa.rarity) - rarityOrder.indexOf(fb.rarity); });
  sorted.forEach(fishId => {
    const fish = fishList.find(f => f.id === fishId); const count = gameState.inventory[fishId];
    const card = document.createElement('div'); card.className = 'fish-card rat-feed-pick';
    card.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · x${count}</div></div><div class="fc-actions"><button class="btn-sell">${t('ui.feed')}</button></div>`;
    card.querySelector('.btn-sell').addEventListener('click', () => feedRat(fishId)); container.appendChild(card);
  });
  $('ratFeedModal').classList.add('active');
}
function feedRat(fishId) {
  if (!gameState.upgrades.rat) return; const have = gameState.inventory[fishId] || 0; if (have < 1) return;
  const fish = fishList.find(f => f.id === fishId); if (!fish) return;
  gameState.inventory[fishId]--; if (gameState.inventory[fishId] <= 0) delete gameState.inventory[fishId];
  gameState.rat.state = 'happy'; gameState.rat.fedUntil = Date.now() + RAT_FEED_DURATION;
  notify(t('notify.ratFed'), 'green'); updateRatUI(); updateAllUI(); scheduleSave(); $('ratFeedModal').classList.remove('active');
}

let bankTickInterval = null;
function startBankTick() {
  if (bankTickInterval) clearInterval(bankTickInterval);
  bankTickInterval = setInterval(() => {
    if (gameState.bank.level === 0 || gameState.bank.debt > 0 || (gameState.bank.credit.active && Date.now() > gameState.bank.credit.dueAt) || gameState.bank.balance <= 0) return;
    const now = Date.now(); const elapsed = now - gameState.bank.lastTick;
    if (elapsed >= 10000 && document.visibilityState === 'visible') {
      const info = getBankInfo(); const ratePerSec = (info.rate / 100) / 3600; const seconds = elapsed / 1000;
      const gain = Math.floor(gameState.bank.balance * ratePerSec * seconds);
      if (gain > 0) {
        gameState.bank.balance += gain;
        if (gameState.bank.balance > info.limit) { const overflow = gameState.bank.balance - info.limit; gameState.bank.balance = info.limit; gameState.coins += overflow; notify(t('notify.bankLimitOverflow', { amount: formatNumber(overflow) }), 'gold'); }
        scheduleSave(); if ($('bankModal').classList.contains('active')) renderBankModal();
      }
      gameState.bank.lastTick = now;
    }
  }, 5000);
}

function getTotalCapital() { let fishValue = 0; for (const [fishId, count] of Object.entries(gameState.inventory)) { const fish = fishList.find(f => f.id === fishId); if (!fish) continue; fishValue += calcFishValue(fish) * count; } return gameState.coins + gameState.bank.balance + fishValue; }
function openBankModal() { if (gameState.bank.level === 0) { notify(t('notify.bankBuyFirst'), 'error'); return; } renderBankModal(); $('bankModal').classList.add('active'); }

function renderBankModal() {
  const modal = $('bankModal'); if (!modal) return;
  const info = getBankInfo(); const bank = gameState.bank;
  $('bankLevelInfo').textContent = t('bank.level', { level: bank.level, rate: info.rate, limit: formatNumber(info.limit) });
  $('bankBalance').textContent = formatNumber(bank.balance); $('bankLimit').textContent = formatNumber(info.limit); $('bankCoins').textContent = formatNumber(gameState.coins);
  const creditBlock = $('bankCreditBlock');
  if (bank.credit.active) {
    const leftMs = Math.max(0, bank.credit.dueAt - Date.now()); const leftSec = Math.ceil(leftMs / 1000); const m = Math.floor(leftSec / 60); const s = leftSec % 60; const timeStr = `${m}:${s.toString().padStart(2, '0')}`;
    creditBlock.innerHTML = `<div class="credit-info urgent"><div>💳 ${currentLang==='en'?'Credit':'Кредит'}: <strong>${formatNumber(bank.credit.owed)}</strong> (${currentLang==='en'?'taken':'взято'} ${formatNumber(bank.credit.amount)})</div><div class="credit-timer">${t('ui.creditReturn')} <strong>${timeStr}</strong></div><button class="bank-btn repay" id="repayCreditBtn">${t('ui.creditPay')}</button></div>`;
    $('repayCreditBtn').addEventListener('click', repayCredit);
  } else if (bank.debt > 0) {
    creditBlock.innerHTML = `<div class="credit-info danger"><div>🚨 ${t('ui.debt')}: <strong>${formatNumber(bank.debt)}</strong></div><div style="font-size:12px;margin-top:4px;">${t('ui.bankBlocked')}</div><button class="bank-btn repay" id="repayDebtBtn">${t('ui.debtPay')}</button></div>`;
    $('repayDebtBtn').addEventListener('click', repayDebt);
  } else if (bank.level === 5) {
    const maxCredit = Math.floor(getTotalCapital() * 0.5);
    creditBlock.innerHTML = `<div class="credit-info"><div>${t('ui.creditAvailable')} <strong>${formatNumber(maxCredit)}</strong></div><div style="font-size:12px;opacity:0.7;">${t('ui.creditTerms')}</div><input type="number" id="creditAmountInput" placeholder="${currentLang==='en'?'Credit amount':'Сумма кредита'}" min="1000" max="${maxCredit}" step="1000"><button class="bank-btn credit" id="takeCreditBtn">${t('ui.takeCredit')}</button></div>`;
    $('takeCreditBtn').addEventListener('click', () => { const val = parseInt($('creditAmountInput').value) || 0; takeCredit(val, maxCredit); });
  } else { creditBlock.innerHTML = `<div class="credit-info"><div style="opacity:0.7;">${t('ui.creditLevel5')}</div></div>`; }
  const penaltyBlock = $('bankPenaltyBlock');
  if (bank.penaltyLevel > 0) {
    const levelNames = currentLang==='en' ? ['', '⚠️ Warning', '🚫 Block + Penalty', '💀 Confiscation'] : ['', '⚠️ Предупреждение', '🚫 Блокировка + Штраф', '💀 Конфискация'];
    const levelColors = ['', '#fbbf24', '#f97316', '#f43f5e'];
    penaltyBlock.innerHTML = `<div class="penalty-banner" style="border-color:${levelColors[bank.penaltyLevel]};"><div style="color:${levelColors[bank.penaltyLevel]};font-weight:700;">${levelNames[bank.penaltyLevel]}</div><div style="font-size:12px;margin-top:4px;">${currentLang==='en'?'Credit violation. Repay the debt to remove restrictions.':'Нарушение кредита. Погасите долг для снятия ограничений.'}</div></div>`;
  } else { penaltyBlock.innerHTML = ''; }
  $('depositBtn').disabled = gameState.coins <= 0 || bank.balance >= info.limit || bank.debt > 0; $('withdrawBtn').disabled = bank.balance <= 0 || bank.debt > 0; $('depositInput').value = ''; $('withdrawInput').value = '';
}
function depositToBank(amount) { const info = getBankInfo(); if (amount <= 0) return; if (amount > gameState.coins) amount = gameState.coins; if (gameState.bank.balance + amount > info.limit) { amount = info.limit - gameState.bank.balance; } if (amount <= 0) { notify(t('notify.bankLimit'), 'error'); return; } gameState.coins -= amount; gameState.bank.balance += amount; notify(t('notify.bankDeposit', { amount: formatNumber(amount) }), 'gold'); gameState.bank.lastTick = Date.now(); updateAllUI(); renderBankModal(); scheduleSave(); }
function withdrawFromBank(amount) { if (amount <= 0) return; if (amount > gameState.bank.balance) amount = gameState.bank.balance; gameState.bank.balance -= amount; gameState.coins += amount; notify(t('notify.bankWithdraw', { amount: formatNumber(amount) }), 'gold'); updateAllUI(); renderBankModal(); scheduleSave(); }
function takeCredit(amount, maxCredit) {
  if (gameState.bank.credit.active || gameState.bank.debt > 0) return;
  if (amount <= 0 || amount > maxCredit) { notify(t('notify.creditAmountErr', { max: formatNumber(maxCredit) }), 'error'); return; }
  gameState.coins += amount; gameState.bank.credit = { active: true, amount: amount, owed: Math.floor(amount * 1.2), dueAt: Date.now() + 10 * 60 * 1000 };
  notify(t('notify.creditTaken', { amount: formatNumber(amount), owed: formatNumber(gameState.bank.credit.owed) }), 'gold'); updateAllUI(); renderBankModal(); scheduleSave();
}
function repayCredit() {
  const credit = gameState.bank.credit; if (!credit.active) return; const owed = credit.owed;
  if (gameState.coins + gameState.bank.balance < owed) { notify(t('notify.creditNoMoney'), 'error'); return; }
  let remaining = owed; if (gameState.coins >= remaining) { gameState.coins -= remaining; } else { remaining -= gameState.coins; gameState.coins = 0; gameState.bank.balance -= remaining; }
  gameState.bank.credit = { active: false, amount: 0, owed: 0, dueAt: 0 }; gameState.bank.penaltyLevel = 0;
  notify(t('notify.creditPaid'), 'green'); updateAllUI(); renderBankModal(); scheduleSave();
}
function repayDebt() {
  const debt = gameState.bank.debt; if (debt <= 0) return; const available = gameState.coins + gameState.bank.balance; if (available <= 0) { notify(t('notify.debtNothing'), 'error'); return; }
  const pay = Math.min(debt, available); let remaining = pay; if (gameState.coins >= remaining) { gameState.coins -= remaining; } else { remaining -= gameState.coins; gameState.coins = 0; gameState.bank.balance -= remaining; }
  gameState.bank.debt -= pay; notify(t('notify.debtPaid', { amount: formatNumber(pay) }), 'gold');
  if (gameState.bank.debt <= 0) { gameState.bank.debt = 0; gameState.bank.penaltyLevel = 0; notify(t('notify.debtFull'), 'green'); }
  updateAllUI(); renderBankModal(); scheduleSave();
}
function checkCreditOverdue() {
  const bank = gameState.bank; const credit = bank.credit; if (!credit.active || Date.now() < credit.dueAt) return;
  const owed = credit.owed; const available = gameState.coins + bank.balance; const deficit = Math.max(0, owed - available); const deficitPercent = deficit / owed;
  let penaltyLevel = 0; if (deficitPercent <= 0) { repayCreditFromAll(); return; } else if (deficitPercent < 0.10) { penaltyLevel = 1; } else if (deficitPercent < 0.50) { penaltyLevel = 2; } else { penaltyLevel = 3; }
  bank.penaltyLevel = penaltyLevel;
  if (penaltyLevel >= 3) { applySeverePenalty(owed, deficit); } else { bank.credit = { active: false, amount: 0, owed: 0, dueAt: 0 }; bank.debt = deficit; showCreditViolationModal(penaltyLevel, owed, deficit); notify(t('notify.creditViolation', { level: penaltyLevel, debt: formatNumber(deficit) }), 'error'); }
  updateAllUI(); scheduleSave();
}
function repayCreditFromAll() {
  const bank = gameState.bank; let remaining = bank.credit.owed;
  if (gameState.coins >= remaining) { gameState.coins -= remaining; } else { remaining -= gameState.coins; gameState.coins = 0; bank.balance -= remaining; }
  bank.credit = { active: false, amount: 0, owed: 0, dueAt: 0 }; bank.debt = 0; bank.penaltyLevel = 0; notify(t('notify.creditAutoPaid'), 'green');
}
function applySeverePenalty(owed, deficit) {
  const bank = gameState.bank; let remaining = owed;
  const fromCoins = Math.min(gameState.coins, remaining); gameState.coins -= fromCoins; remaining -= fromCoins;
  if (remaining > 0) { const fromBank = Math.min(bank.balance, remaining); bank.balance -= fromBank; remaining -= fromBank; }
  if (remaining > 0) {
    const fishEntries = Object.entries(gameState.inventory).map(([id, count]) => { const fish = fishList.find(f => f.id === id); return { id, count, fish, value: calcFishValue(fish) }; }).filter(e => e.fish).sort((a, b) => a.value - b.value);
    for (const entry of fishEntries) {
      if (remaining <= 0) break;
      while (entry.count > 0 && remaining > 0) {
        const val = entry.value;
        if (remaining >= val) { remaining -= val; entry.count--; gameState.inventory[entry.id]--; if (gameState.inventory[entry.id] <= 0) delete gameState.inventory[entry.id]; } else { remaining = 0; entry.count--; gameState.inventory[entry.id]--; if (gameState.inventory[entry.id] <= 0) delete gameState.inventory[entry.id]; }
      }
    }
  }
  if (remaining > 0) { bank.debt = remaining; } else { bank.debt = 0; bank.penaltyLevel = 0; }
  bank.credit = { active: false, amount: 0, owed: 0, dueAt: 0 }; showCreditViolationModal(3, owed, remaining); notify(t('notify.confiscation', { amount: formatNumber(remaining) }), 'error');
}
function showCreditViolationModal(level, owed, deficit) {
  const titles = currentLang==='en' ? ['', '⚠️ Warning', '🚫 Bank blocked', '💀 CONFISCATION'] : ['', '⚠️ Предупреждение', '🚫 Блокировка банка', '💀 КОНФИСКАЦИЯ'];
  let messages;
  if (currentLang==='en') {
    messages = ['', `You failed to repay the credit on time.\nShortfall: ${formatNumber(deficit)}\nPlease repay the debt as soon as possible. The bank keeps working.`, `You failed to repay the credit on time.\nShortfall: ${formatNumber(deficit)}\nThe bank is blocked, interest is not accrued. Money is not forcibly deducted. Repay the debt to unblock.`, `You failed to repay the credit on time.\nShortfall: ${formatNumber(deficit)}\nALL your funds (wallet, bank, fish) have been confiscated to repay the debt. Remaining: ${formatNumber(deficit)}. All future income will go toward the debt.`];
  } else {
    messages = ['', `Вы не выплатили кредит вовремя.\nНедостача: ${formatNumber(deficit)}\nПожалуйста, выплатите долг как можно скорее. Банк продолжает работать.`, `Вы не выплатили кредит вовремя.\nНедостача: ${formatNumber(deficit)}\nБанк заблокирован, проценты не начисляются. Деньги не списываются принудительно. Погасите долг для разблокировки.`, `Вы не выплатили кредит вовремя.\nНедостача: ${formatNumber(deficit)}\nВСЕ ваши средства (кошелёк, банк, рыбы) конфискованы в счёт долга. Остаток: ${formatNumber(deficit)}. Все будущие доходы будут идти в счёт долга.`];
  }
  const modal = $('creditViolationModal'); if (!modal) return;
  $('cvmTitle').textContent = titles[level]; $('cvmMessage').textContent = messages[level]; $('cvmTitle').style.color = ['', '#fbbf24', '#f97316', '#f43f5e'][level]; modal.classList.add('active');
}

function updateAllUI() {
  coinsDisplay.textContent = formatNumber(gameState.coins); shopCoins.textContent = formatNumber(gameState.coins); inventoryCoins.textContent = formatNumber(gameState.coins);
  const aqBar = document.querySelector('.aquarium-boost-bar'); if (aqBar) { if (gameState.upgrades.aqLevel === 0 && gameState.aquarium.length === 0) aqBar.style.display = 'none'; else aqBar.style.display = 'flex'; }
  const slots = getAqSlots(); const aqSellBonus = getAquariumSellBonus(); aqBadge.textContent = `${gameState.aquarium.length}/${slots}`; aqBoostValue.textContent = '+' + Math.floor(aqSellBonus * 100) + '%'; aqCount.textContent = `${gameState.aquarium.length}/${slots}`;
  const showMinigame = gameState.upgrades.minigames; const showCasino = gameState.upgrades.casino; if (showMinigame || showCasino) extraBar.classList.remove('hidden'); else extraBar.classList.add('hidden');
  $('minigameBtn').classList.toggle('hidden', !showMinigame); $('casinoBtn').classList.toggle('hidden', !showCasino); minigameBadge.textContent = gameState.minigameTokens;
  if (gameState.upgrades.extraRod > 0) { rod2ToggleRow.classList.remove('hidden'); if (gameState.rod2Enabled) { rod2Toggle.classList.add('active'); rod2State.textContent = t('ui.on'); } else { rod2Toggle.classList.remove('active'); rod2State.textContent = t('ui.off'); } } else { rod2ToggleRow.classList.add('hidden'); }
  if (gameState.upgrades.customAutoroll) autorollSettingsBtn.classList.remove('locked'); else autorollSettingsBtn.classList.add('locked');

  const bankBar = $('bankMainBar');
  if (bankBar) { if (gameState.bank.level > 0) { bankBar.classList.remove('hidden'); const info = getBankInfo(); $('bankMainBalance').textContent = formatNumber(gameState.bank.balance); $('bankMainRate').textContent = t('bank.rate', { rate: info.rate }); } else bankBar.classList.add('hidden'); }

  const bankBtn = $('bankBtn');
  if (bankBtn) { if (gameState.bank.level > 0) bankBtn.classList.remove('hidden'); else bankBtn.classList.add('hidden'); }

  const creditBar = $('creditMainBar');
  if (creditBar) { if (gameState.bank.credit.active) { creditBar.classList.remove('hidden'); const left = Math.max(0, gameState.bank.credit.dueAt - Date.now()); const sec = Math.ceil(left / 1000); const m = Math.floor(sec / 60); const s = sec % 60; $('creditMainAmount').textContent = formatNumber(gameState.bank.credit.owed); $('creditMainTimer').textContent = `${m}:${s.toString().padStart(2, '0')}`; } else if (gameState.bank.debt > 0) { creditBar.classList.remove('hidden'); $('creditMainAmount').textContent = formatNumber(gameState.bank.debt); $('creditMainTimer').textContent = t('ui.debt'); } else creditBar.classList.add('hidden'); }

  renderShop(); renderAquarium(); renderInventoryModal(); updateAutorollVisual(); updateBuffBar(); updateRatUI();
}

function updateAutorollVisual() { if (!gameState.upgrades.autoroll) { autorollToggle.classList.add('locked'); autorollToggle.classList.remove('active'); autorollIcon.textContent = '🔒'; return; } autorollToggle.classList.remove('locked'); if (gameState.autorollActive) { autorollToggle.classList.add('active'); autorollIcon.textContent = '⏸️'; } else { autorollToggle.classList.remove('active'); autorollIcon.textContent = '▶️'; } }
function getUpgradeCost(u) { const lvl = u.getLevel(); return Math.floor(u.baseCost * Math.pow(u.costMult, lvl)); }
function renderShop() {
  const container = $('shopItems'); container.innerHTML = ''; const visible = []; let blockedShown = false;
  for (const u of upgradesList) { if (u.isUnlocked()) { visible.push({ u, locked: false }); } else if (!blockedShown && u.lockedHintKey) { visible.push({ u, locked: true }); blockedShown = true; } }
  visible.forEach(({ u, locked }) => {
    const lvl = u.getLevel(); const maxed = lvl >= u.maxLevel; const cost = getUpgradeCost(u); const canAfford = gameState.coins >= cost;
    const item = document.createElement('div'); item.className = 'shop-item' + (locked ? ' locked-item' : '');
    let btnClass = 'btn-buy'; let btnText = `💰 ${formatNumber(cost)}`; let disabled = false;
    if (locked) { btnClass += ' max'; btnText = '🔒'; disabled = true; } else if (maxed) { btnClass += ' max'; btnText = t('ui.max'); disabled = true; } else if (!canAfford) { disabled = true; }
    const lockHtml = locked && u.lockedHintKey ? `<div class="si-lock">🔒 ${t(u.lockedHintKey)}</div>` : '';
    item.innerHTML = `<div class="si-icon">${u.icon}</div><div class="si-info"><div class="si-name">${upgradeName(u)}</div><div class="si-desc">${upgradeDesc(u)}</div><div class="si-level">${t('ui.level')}: ${lvl} / ${u.maxLevel}</div>${lockHtml}${u.link ? `<a class="si-link" href="${u.link}" target="_blank">🔗 ${u.linkText}</a>` : ''}</div><button class="${btnClass}" ${disabled ? 'disabled' : ''}>${btnText}</button>`;
    const btn = item.querySelector('button'); if (!locked && !maxed && canAfford) btn.addEventListener('click', () => { if (gameState.coins >= cost) { gameState.coins -= cost; u.onBuy(); notify(t('notify.upgradeBought', { icon: u.icon, name: upgradeName(u) })); updateAllUI(); scheduleSave(); } });
    container.appendChild(item);
  });
}
function formatChancePercent(rawPercent) { if (rawPercent === 0) return '0%'; if (rawPercent < 0.001) return rawPercent.toFixed(5) + '%'; if (rawPercent < 0.01) return rawPercent.toFixed(4) + '%'; if (rawPercent < 0.1) return rawPercent.toFixed(3) + '%'; if (rawPercent < 1) return rawPercent.toFixed(2) + '%'; return rawPercent.toFixed(1) + '%'; }
function renderBook() {
  const container = $('bookList'); if (!container) return; container.innerHTML = ''; renderRaritySummary();
  const sorted = [...fishList].sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity)); const totalChance = fishList.reduce((s, f) => s + f.chance, 0); const currentChances = calcCurrentChances();
  sorted.forEach(fish => {
    const isCaught = !!gameState.caughtSpecies[fish.id]; const basePercent = fish.chance / totalChance * 100; const baseStr = formatChancePercent(basePercent); const baseOneIn = fish.chance > 0 ? Math.round(totalChance / fish.chance) : '∞';
    const cur = currentChances[fish.id]; const curStr = formatChancePercent(cur.percent); const curOneIn = isFinite(cur.oneIn) ? formatNumber(cur.oneIn) : '∞';
    const baseLabel = currentLang==='en' ? 'Base' : 'Базовый';
    const curLabel = currentLang==='en' ? 'Current' : 'Текущий';
    const card = document.createElement('div'); card.className = 'fish-card';
    const chanceHtml = `<div class="fc-meta">🎲 ${baseLabel}: <strong>${baseStr}</strong> · 1 ${currentLang==='en'?'in':'из'} ${formatNumber(baseOneIn)}</div><div class="fc-meta" style="color:#4ade80;">✨ ${curLabel}: <strong>${curStr}</strong> · 1 ${currentLang==='en'?'in':'из'} ${curOneIn}</div>`;
    if (isCaught) card.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · 💰 ${formatNumber(applyAquariumBoost(calcFishValue(fish)))}</div>${chanceHtml}</div>`;
    else card.innerHTML = `<div class="fc-emoji" style="filter: brightness(0.2);">❓</div><div class="fc-info"><div class="fc-name" style="color: rgba(150,220,255,0.4)">???</div><div class="fc-meta">${rarityName(fish.rarity)}</div>${chanceHtml}</div>`;
    container.appendChild(card);
  });
}
function renderRaritySummary() {
  const container = $('raritySummary'); if (!container) return; container.innerHTML = '';
  const totalChance = fishList.reduce((s, f) => s + f.chance, 0); const maxChance = Math.max(...rarityOrder.map(r => fishList.filter(f => f.rarity === r).reduce((s, f) => s + f.chance, 0)));
  rarityOrder.forEach(rarity => {
    const fishInRarity = fishList.filter(f => f.rarity === rarity); if (fishInRarity.length === 0) return;
    const sum = fishInRarity.reduce((s, f) => s + f.chance, 0); const percent = sum / totalChance * 100; const color = getRarityColor(rarity); const barWidth = maxChance > 0 ? (sum / maxChance) * 100 : 0;
    const row = document.createElement('div'); row.className = 'rs-row';
    row.innerHTML = `<div class="rs-dot" style="background:${color}; color:${color};"></div><div class="rs-label" style="color:${color};">${rarityName(rarity)}</div><div class="rs-bar-wrap"><div class="rs-bar" style="width:${barWidth}%; background:${color};"></div></div><div class="rs-chance">${formatChancePercent(percent)}</div>`;
    container.appendChild(row);
  });
}
function renderAquarium() {
  const slotsContainer = $('aquariumSlots'); if (!slotsContainer) return; slotsContainer.innerHTML = '';
  const maxSlots = 5; const activeSlots = getAqSlots();
  for (let i = 0; i < maxSlots; i++) {
    const aq = gameState.aquarium[i]; const locked = i >= activeSlots;
    const slot = document.createElement('div'); slot.className = 'aq-slot' + (aq ? ' filled' : '') + (locked && !aq ? ' locked-slot' : '');
    if (aq) {
      const fish = fishList.find(f => f.id === aq.fishId); const sellBonus = fish.rarity === 'exotic' ? '25' : '10'; const luckBonus = fish.rarity === 'exotic' ? '1.5' : '0.5';
      slot.innerHTML = `<div>${fish.emoji}</div><div class="aq-name">${fishName(fish.id)}</div><div class="aq-bonus">+${sellBonus}% 💰 · +${luckBonus}% 🍀</div>`;
      slot.addEventListener('click', () => removeFromAquarium(i)); slot.title = currentLang==='en'?'Click to remove':'Нажмите чтобы убрать';
    } else if (locked) { slot.innerHTML = `<div style="opacity:0.3">🔒</div>`; slot.title = currentLang==='en'?'Upgrade aquarium in shop':'Улучшите аквариум в магазине'; } else { slot.innerHTML = `<div style="opacity:0.3">➕</div>`; }
    slotsContainer.appendChild(slot);
  }
  const sellBonus = getAquariumSellBonus(); const luckBonus = getAquariumLuckBonus();
  $('boostValue').textContent = `+${Math.floor(sellBonus * 100)}% 💰 / +${(luckBonus * 100).toFixed(1)}% 🍀`;
  const avail = $('aquariumAvailable'); avail.innerHTML = '';
  const special = fishList.filter(f => f.rarity === 'ultimate' || f.rarity === 'exotic'); let hasAny = false;
  special.forEach(fish => {
    const count = gameState.inventory[fish.id] || 0; if (count < 1) return; hasAny = true;
    const card = document.createElement('div'); card.className = 'fish-card';
    card.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · x${count}</div></div><div class="fc-actions"><button class="btn-aquarium">${t('ui.place')}</button></div>`;
    card.querySelector('.btn-aquarium').addEventListener('click', () => addToAquarium(fish.id)); avail.appendChild(card);
  });
  if (!hasAny) avail.innerHTML = `<div class="empty-msg">${currentLang==='en'?'No available ultimate or exotic fish.<br>Catch more!':'Нет доступных ультимативных или экзотических рыб.<br>Ловите больше!'}</div>`;
}
const qtyState = {};
function renderInventoryModal() {
  const container = $('inventoryList'); if (!container) return; container.innerHTML = '';
  const keys = Object.keys(gameState.inventory); if (keys.length === 0) { container.innerHTML = `<div class="empty-msg">${currentLang==='en'?'Inventory is empty.<br>Catch fish!':'Инвентарь пуст.<br>Ловите рыб!'}</div>`; return; }
  const sorted = keys.sort((a, b) => { const fa = fishList.find(f => f.id === a); const fb = fishList.find(f => f.id === b); return rarityOrder.indexOf(fa.rarity) - rarityOrder.indexOf(fb.rarity); });
  let totalAll = 0;
  sorted.forEach(fishId => {
    const fish = fishList.find(f => f.id === fishId); const count = gameState.inventory[fishId]; const unitValue = applyAquariumBoost(calcFishValue(fish)); totalAll += unitValue * count;
    if (!qtyState[fishId] || qtyState[fishId] > count) qtyState[fishId] = count;
    const qty = qtyState[fishId];
    const card = document.createElement('div'); card.className = 'fish-card';
    card.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · x${count}</div><div class="fc-value">≈ 💰${formatNumber(unitValue)} ${currentLang==='en'?'each':'за шт.'}</div></div><div class="fc-actions"><div class="qty-control"><button class="qty-minus" data-fish="${fishId}" ${qty <= 1 ? 'disabled' : ''}>−</button><span class="qty-value" data-fish="${fishId}">${qty}</span><button class="qty-plus" data-fish="${fishId}" ${qty >= count ? 'disabled' : ''}>+</button></div><button class="btn-sell" data-fish="${fishId}">${t('ui.sell')}</button></div>`;
    container.appendChild(card);
  });
  const sellAllBtn = document.createElement('button'); sellAllBtn.className = 'btn-sell-all'; sellAllBtn.textContent = t('ui.sellAll', { total: formatNumber(totalAll) }); sellAllBtn.addEventListener('click', sellAll); container.appendChild(sellAllBtn);
  container.querySelectorAll('.qty-minus').forEach(btn => { btn.addEventListener('click', () => { const fishId = btn.dataset.fish; const max = gameState.inventory[fishId] || 0; qtyState[fishId] = Math.max(1, (qtyState[fishId] || max) - 1); updateQtyControls(fishId); }); });
  container.querySelectorAll('.qty-plus').forEach(btn => { btn.addEventListener('click', () => { const fishId = btn.dataset.fish; const max = gameState.inventory[fishId] || 0; qtyState[fishId] = Math.min(max, (qtyState[fishId] || max) + 1); updateQtyControls(fishId); }); });
  container.querySelectorAll('.btn-sell').forEach(btn => { btn.addEventListener('click', () => { const fishId = btn.dataset.fish; const qty = qtyState[fishId] || 1; sellFishQty(fishId, qty); delete qtyState[fishId]; renderInventoryModal(); }); });
}
function updateQtyControls(fishId) {
  const container = $('inventoryList'); if (!container) return;
  const valueEl = container.querySelector(`.qty-value[data-fish="${fishId}"]`); if (valueEl) valueEl.textContent = qtyState[fishId] || 1;
  const minusBtn = container.querySelector(`.qty-minus[data-fish="${fishId}"]`); const plusBtn = container.querySelector(`.qty-plus[data-fish="${fishId}"]`);
  const max = gameState.inventory[fishId] || 0; const qty = qtyState[fishId] || 1;
  if (minusBtn) minusBtn.disabled = qty <= 1; if (plusBtn) plusBtn.disabled = qty >= max;
}

let autorollInterval = null;
function startAutoroll() { if (autorollInterval) return; autorollInterval = setInterval(() => { if (!gameState.autorollActive || pendingCatch || isRolling) return; castRod(true); }, 100); }
function stopAutoroll() { if (autorollInterval) { clearInterval(autorollInterval); autorollInterval = null; } }
function renderAutorollSettings() {
  const rf = $('rarityFilters'); rf.innerHTML = '';
  rarityOrder.forEach(r => { const chip = document.createElement('div'); const active = gameState.autorollFilters.rarities.includes(r); chip.className = 'filter-chip' + (active ? ' active' : ''); chip.textContent = rarityName(r); chip.addEventListener('click', () => { const arr = gameState.autorollFilters.rarities; const idx = arr.indexOf(r); if (idx >= 0) arr.splice(idx, 1); else arr.push(r); renderAutorollSettings(); scheduleSave(); }); rf.appendChild(chip); });
  const sf = $('speciesFilters'); sf.innerHTML = '';
  const caughtList = fishList.filter(f => gameState.caughtSpecies[f.id]);
  if (caughtList.length === 0) sf.innerHTML = `<div class="empty-msg" style="padding: 10px;">${currentLang==='en'?'Catch fish to configure the filter':'Поймайте рыб чтобы настраивать фильтр'}</div>`;
  else caughtList.forEach(fish => { const active = gameState.autorollFilters.species.includes(fish.id); const chip = document.createElement('div'); chip.className = 'filter-chip' + (active ? ' active' : ''); chip.textContent = `${fish.emoji} ${fishName(fish.id)}`; chip.addEventListener('click', () => { const arr = gameState.autorollFilters.species; const idx = arr.indexOf(fish.id); if (idx >= 0) arr.splice(idx, 1); else arr.push(fish.id); renderAutorollSettings(); scheduleSave(); }); sf.appendChild(chip); });
  const slider = $('minPriceSlider'); slider.value = gameState.autorollFilters.minPrice; $('minPriceValue').textContent = formatNumber(gameState.autorollFilters.minPrice);
}

function canPlayMinigame() { return Date.now() - gameState.lastMinigameTime >= MINIGAME_COOLDOWN; }
function getMinigameCooldownLeft() { const left = MINIGAME_COOLDOWN - (Date.now() - gameState.lastMinigameTime); return left > 0 ? Math.ceil(left / 1000) : 0; }
setInterval(() => {
  const buyBtn = $('buyTokenBtn'); if (buyBtn) buyBtn.disabled = gameState.coins < 1000 || gameState.minigameTokens >= MINIGAME_TOKEN_MAX;
  const modal = $('minigameModal'); if (modal && modal.classList.contains('active')) {
    const cooldownBar = $('minigameCooldownBar'); const left = getMinigameCooldownLeft();
    if (left > 0) { cooldownBar.classList.remove('hidden'); $('minigameCooldownValue').textContent = left; } else cooldownBar.classList.add('hidden');
    const canPlay = canPlayMinigame(); const buttons = document.querySelectorAll('#minigameList .mg-card button');
    buttons.forEach((btn, i) => { const mg = minigamesList[i]; if (!mg) return; btn.disabled = gameState.minigameTokens < 1 || !canPlay; });
  }
}, 1000);
function renderMinigames() {
  const container = $('minigameList'); if (!container) return; container.innerHTML = ''; $('minigameTokens').textContent = gameState.minigameTokens;
  const buyBtn = $('buyTokenBtn'); buyBtn.disabled = gameState.coins < 1000 || gameState.minigameTokens >= MINIGAME_TOKEN_MAX;
  const cooldownBar = $('minigameCooldownBar'); const left = getMinigameCooldownLeft();
  if (left > 0) { cooldownBar.classList.remove('hidden'); $('minigameCooldownValue').textContent = left; } else cooldownBar.classList.add('hidden');
  const canPlay = canPlayMinigame();
  minigamesList.forEach(mg => {
    const isDisabled = gameState.minigameTokens < 1 || !canPlay;
    const card = document.createElement('div'); card.className = 'mg-card';
    card.innerHTML = `<div class="mg-icon">${mg.icon}</div><div class="mg-info"><div class="mg-name">${t('mg.' + mg.id + '.name')}</div><div class="mg-desc">${t('mg.' + mg.id + '.desc')}</div><div class="mg-desc" style="color: #fbbf24;">${t('ui.buff')}</div></div><button ${isDisabled ? 'disabled' : ''}>${t('ui.play')}</button>`;
    card.querySelector('button').addEventListener('click', () => {
      if (!canPlayMinigame()) { notify(t('notify.minigameWait', { sec: getMinigameCooldownLeft() }), 'error'); return; }
      if (gameState.minigameTokens < 1) { notify(t('notify.minigameNeedToken'), 'error'); return; }
      gameState.minigameTokens -= 1; gameState.lastMinigameTime = Date.now(); $('minigameModal').classList.remove('active');
      try { mg.run(); } catch (e) { console.error('Minigame error', e); gameState.minigameTokens += 1; notify(t('notify.minigameError'), 'error'); updateAllUI(); scheduleSave(); }
    });
    container.appendChild(card);
  });
}
function runClickGame() {
  const clicksNeeded = 10; const timeLimit = 3000; let clicks = 0; let finished = false;
  const overlay = document.createElement('div'); overlay.style.cssText = `position: fixed; inset: 0; background: rgba(0,0,0,0.95); display: flex; align-items: center; justify-content: center; z-index: 5000; flex-direction: column; gap: 20px; cursor: pointer; user-select: none; text-align: center; padding: 20px;`;
  const timer = document.createElement('div'); timer.style.cssText = 'font-size: 20px; color: #38bdf8; font-weight: 700;';
  const counter = document.createElement('div'); counter.style.cssText = 'font-size: 80px; color: #fff; font-weight: 700; text-shadow: 0 0 30px rgba(56,189,248,0.8);';
  const hint = document.createElement('div'); hint.style.cssText = 'font-size: 16px; color: rgba(255,255,255,0.7);'; hint.textContent = t('ui.clickFast');
  overlay.appendChild(timer); overlay.appendChild(counter); overlay.appendChild(hint); document.body.appendChild(overlay);
  counter.textContent = '0 / ' + clicksNeeded; const startTime = Date.now();
  function updateTimer() { if (finished) return; const left = Math.max(0, timeLimit - (Date.now() - startTime)); timer.textContent = '⏱ ' + (left/1000).toFixed(1) + ' ' + t('mg.sec'); if (left <= 0) endGame(false); else requestAnimationFrame(updateTimer); } updateTimer();
  overlay.addEventListener('click', () => { if (finished) return; clicks++; counter.textContent = clicks + ' / ' + clicksNeeded; if (clicks >= clicksNeeded) endGame(true); });
  function endGame(success) { if (finished) return; finished = true; overlay.remove(); if (success) { gameState.coins += MINIGAME_REWARD; applyMinigameBuff(); notify(t('notify.clickWin', { reward: MINIGAME_REWARD }), 'gold'); } else notify(t('notify.clickLose'), 'error'); updateAllUI(); scheduleSave(); }
}
function runGuessGame() {
  const target = Math.floor(Math.random() * 5) + 1;
  const overlay = document.createElement('div'); overlay.style.cssText = `position: fixed; inset: 0; background: rgba(0,0,0,0.95); display: flex; align-items: center; justify-content: center; z-index: 5000; flex-direction: column; gap: 20px; user-select: none; text-align: center; padding: 20px;`;
  const title = document.createElement('div'); title.style.cssText = 'font-size: 24px; color: #fff; font-weight: 700;'; title.textContent = t('ui.guessTitle');
  const grid = document.createElement('div'); grid.style.cssText = 'display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; max-width: 420px;'; let guessed = false;
  for (let i = 1; i <= 5; i++) {
    const btn = document.createElement('button'); btn.textContent = i; btn.style.cssText = `width: 70px; height: 70px; border-radius: 14px; background: rgba(56,189,248,0.15); border: 2px solid rgba(56,189,248,0.5); color: #fff; font-size: 26px; font-weight: 700; cursor: pointer; transition: all 0.2s;`;
    btn.addEventListener('click', () => {
      if (guessed) return; guessed = true;
      if (i === target) { btn.style.background = 'rgba(74,222,128,0.4)'; btn.style.borderColor = '#4ade80'; setTimeout(() => { overlay.remove(); gameState.coins += MINIGAME_REWARD; applyMinigameBuff(); notify(t('notify.guessWin', { reward: MINIGAME_REWARD }), 'gold'); updateAllUI(); scheduleSave(); }, 700); }
      else { btn.style.background = 'rgba(244,63,94,0.4)'; btn.style.borderColor = '#f43f5e'; setTimeout(() => { overlay.remove(); notify(t('notify.guessLose', { num: target }), 'error'); updateAllUI(); scheduleSave(); }, 700); }
    });
    grid.appendChild(btn);
  }
  overlay.appendChild(title); overlay.appendChild(grid); document.body.appendChild(overlay);
}
function runReactionGame() {
  const overlay = document.createElement('div'); overlay.style.cssText = `position: fixed; inset: 0; background: #7f1d1d; display: flex; align-items: center; justify-content: center; z-index: 5000; user-select: none; font-size: 24px; color: #fff; font-weight: 700; flex-direction: column; gap: 20px; text-align: center; padding: 20px; cursor: not-allowed;`;
  overlay.innerHTML = `<div style="font-size: 60px;">✋</div><div>${t('ui.waitGreen')}</div><div style="font-size: 14px; color: rgba(255,255,255,0.6);">${t('ui.dontClick')}</div>`;
  document.body.appendChild(overlay);
  let ready = false; let finished = false; const delay = 2000 + Math.random() * 3000; let reactionTimer = null; let delayTimer = null;
  delayTimer = setTimeout(() => {
    if (finished) return; ready = true; overlay.style.background = '#16a34a'; overlay.style.cursor = 'pointer';
    overlay.innerHTML = `<div style="font-size: 80px;">👆</div><div>${t('ui.press')}</div>`;
    reactionTimer = setTimeout(() => { if (finished) return; finished = true; overlay.remove(); notify(t('notify.reactionSlow'), 'error'); updateAllUI(); scheduleSave(); }, 1500);
  }, delay);
  overlay.addEventListener('click', () => {
    if (finished) return;
    if (!ready) { finished = true; if (delayTimer) clearTimeout(delayTimer); overlay.remove(); notify(t('notify.reactionEarly'), 'error'); updateAllUI(); scheduleSave(); return; }
    finished = true; if (reactionTimer) clearTimeout(reactionTimer); overlay.remove(); gameState.coins += MINIGAME_REWARD; applyMinigameBuff(); notify(t('notify.reactionWin', { reward: MINIGAME_REWARD }), 'gold'); updateAllUI(); scheduleSave();
  });
}

let casinoSelectedFishId = null;
function renderCasino() { casinoSelectedFishId = null; $('casinoStep1').classList.remove('hidden'); $('casinoStep2').classList.add('hidden'); renderCasinoFishList(); }
function renderCasinoFishList() {
  const container = $('casinoFishList'); container.innerHTML = '';
  const keys = Object.keys(gameState.inventory); if (keys.length === 0) { container.innerHTML = `<div class="empty-msg">${currentLang==='en'?'Inventory is empty.<br>Catch fish to play casino!':'Инвентарь пуст.<br>Ловите рыб для игры в казино!'}</div>`; return; }
  const sorted = keys.sort((a, b) => { const fa = fishList.find(f => f.id === a); const fb = fishList.find(f => f.id === b); return rarityOrder.indexOf(fa.rarity) - rarityOrder.indexOf(fb.rarity); });
  sorted.forEach(fishId => {
    const fish = fishList.find(f => f.id === fishId); const count = gameState.inventory[fishId]; const baseValue = calcFishValue(fish);
    const card = document.createElement('div'); card.className = 'fish-card casino-fish-pick';
    card.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · x${count}</div><div class="fc-value">${t('ui.base')} 💰${formatNumber(baseValue)}</div></div><div class="fc-actions"><button class="btn-aquarium">${t('ui.choose')}</button></div>`;
    card.addEventListener('click', () => { casinoSelectedFishId = fishId; renderCasinoMultipliers(); }); container.appendChild(card);
  });
}
function renderCasinoMultipliers() {
  const fishId = casinoSelectedFishId; if (!fishId) return; const fish = fishList.find(f => f.id === fishId); const count = gameState.inventory[fishId] || 0; if (count < 1) { renderCasino(); return; }
  const baseValue = calcFishValue(fish); const chances = casinoChances[fish.rarity];
  const sel = $('casinoSelected'); sel.innerHTML = `<div class="fc-emoji">${fish.emoji}</div><div class="fc-info"><div class="fc-name" style="color: ${getRarityColor(fish.rarity)}">${fishName(fish.id)}</div><div class="fc-meta">${rarityName(fish.rarity)} · x${count}</div><div class="fc-value">${t('ui.base')} 💰${formatNumber(baseValue)}</div></div>`;
  const container = $('casinoMultipliers'); container.innerHTML = '';
  const chanceLabel = currentLang==='en'?'chance':'шанс';
  const failLabel = currentLang==='en'?'on fail':'при провале';
  [2, 3, 4, 5].forEach(m => {
    const btn = document.createElement('button'); btn.className = 'casino-mult-btn';
    btn.innerHTML = `x${m}<span class="cm-chance">${chances[m]}% ${chanceLabel}</span><span class="cm-reward">💰${formatNumber(baseValue * m)}</span><span class="cm-penalty">-${formatNumber(baseValue)} ${failLabel}</span>`;
    btn.addEventListener('click', () => playCasino(fishId, m)); container.appendChild(btn);
  });
  $('casinoStep1').classList.add('hidden'); $('casinoStep2').classList.remove('hidden');
}
function playCasino(fishId, mult) {
  const have = gameState.inventory[fishId] || 0; if (have < 1) { notify(t('notify.casinoNoFish'), 'error'); renderCasino(); return; }
  const fish = fishList.find(f => f.id === fishId); const baseValue = calcFishValue(fish); const chance = casinoChances[fish.rarity][mult];
  gameState.inventory[fishId] -= 1; if (gameState.inventory[fishId] <= 0) delete gameState.inventory[fishId];
  const success = Math.random() * 100 < chance;
  if (success) { const reward = baseValue * mult; gameState.coins += reward; notify(t('notify.casinoWin', { name: fishName(fish.id), mult, reward: formatNumber(reward) }), 'gold'); }
  else { const lost = Math.min(baseValue, gameState.coins); gameState.coins -= lost; const forgiven = baseValue - lost; if (forgiven > 0) notify(t('notify.casinoLoseForgiven', { name: fishName(fish.id), lost: formatNumber(lost), forgiven: formatNumber(forgiven) }), 'error'); else notify(t('notify.casinoLose', { name: fishName(fish.id), lost: formatNumber(lost) }), 'error'); }
  updateAllUI(); scheduleSave();
  if ((gameState.inventory[fishId] || 0) > 0) { casinoSelectedFishId = fishId; renderCasinoMultipliers(); } else renderCasino();
}

let resetCode = null;
function generateResetCode() { let code = ''; for (let i = 0; i < 7; i++) { if (i === 0) code += Math.floor(Math.random() * 9) + 1; else code += Math.floor(Math.random() * 10); } return code; }
function openResetModal() {
  resetCode = generateResetCode(); $('resetCode1').textContent = resetCode;
  const input1 = $('resetInput1'); const input2 = $('resetInput2'); input1.value = ''; input2.value = ''; input1.classList.remove('error'); input2.classList.remove('error'); $('resetError1').textContent = ''; $('resetError2').textContent = ''; input1.placeholder = t('reset.placeholder'); input2.placeholder = t('reset.placeholder');
  $('resetStep1').classList.remove('hidden'); $('resetStep2').classList.add('hidden'); $('resetModal').classList.add('active'); setTimeout(() => input1.focus(), 100);
}
function confirmResetStep1() {
  const input = $('resetInput1'); const err = $('resetError1'); const value = input.value.trim();
  if (value.length !== 7) { input.classList.add('error'); err.textContent = t('notify.resetNeed7'); setTimeout(() => input.classList.remove('error'), 500); return; }
  if (value !== resetCode) { input.classList.add('error'); err.textContent = t('notify.resetWrong'); setTimeout(() => input.classList.remove('error'), 500); return; }
  err.textContent = ''; $('resetStep1').classList.add('hidden'); $('resetStep2').classList.remove('hidden'); setTimeout(() => $('resetInput2').focus(), 100);
}
function confirmResetStep2() {
  const input = $('resetInput2'); const err = $('resetError2'); const value = input.value.trim();
  if (value.length !== 7) { input.classList.add('error'); err.textContent = t('notify.resetNeed7'); setTimeout(() => input.classList.remove('error'), 500); return; }
  if (value !== resetCode) { input.classList.add('error'); err.textContent = t('notify.resetWrong'); setTimeout(() => input.classList.remove('error'), 500); return; }
  performFullReset();
}
function performFullReset() {
  localStorage.removeItem(SAVE_KEY); gameState.totalCaught = 0; gameState.coins = 0; gameState.inventory = {}; gameState.caughtSpecies = {}; gameState.aquarium = []; gameState.bestValue = 0; gameState.minigameTokens = 0; gameState.rod2Enabled = true; gameState.lastMinigameTime = 0;
  gameState.buff = { luckBoost: 0, speedBoost: 0, sellBoost: 0, expiresAt: 0 }; gameState.rat = { state: 'hungry', visible: true, fedUntil: 0 };
  gameState.upgrades = { luck: 0, autoroll: false, customAutoroll: false, aqLevel: 0, fastRod: 0, minigames: false, extraRod: 0, casino: false, rat: false }; gameState.autorollFilters = { rarities: [], species: [], minPrice: 0 }; gameState.autorollActive = false;
  gameState.bank = { level: 0, balance: 0, lastTick: Date.now(), credit: { active: false, amount: 0, owed: 0, dueAt: 0 }, debt: 0, penaltyLevel: 0 };
  manualRollsCount = 0; pendingCatch = null; for (const k in qtyState) delete qtyState[k]; stopAutoroll(); decisionRow.classList.remove('active'); $('resetModal').classList.remove('active'); saveGame(); updateAllUI(); notify(t('notify.resetDone'), 'error');
}

rollBtn.addEventListener('click', () => castRod(false)); keepBtn.addEventListener('click', decideKeep); sellBtn.addEventListener('click', decideSell);
rod2Toggle.addEventListener('click', () => { gameState.rod2Enabled = !gameState.rod2Enabled; notify(gameState.rod2Enabled ? t('notify.rod2On') : t('notify.rod2Off')); updateAllUI(); scheduleSave(); });
autorollToggle.addEventListener('click', () => { if (!gameState.upgrades.autoroll) { notify(t('notify.autorollBuy'), 'error'); return; } if (!gameState.autorollActive) { gameState.autorollActive = true; notify(t('notify.autorollOn')); startAutoroll(); } else { gameState.autorollActive = false; notify(t('notify.autorollOff')); stopAutoroll(); } updateAutorollVisual(); });
autorollSettingsBtn.addEventListener('click', () => { if (!gameState.upgrades.customAutoroll) { notify(t('notify.customAutorollBuy'), 'error'); return; } renderAutorollSettings(); $('autorollModal').classList.add('active'); });
$('shopBtn').addEventListener('click', () => { renderShop(); $('shopModal').classList.add('active'); });
$('bookBtn').addEventListener('click', () => { const total = fishList.length; const caught = Object.keys(gameState.caughtSpecies).length; $('bookProgress').textContent = `${caught} / ${total}`; $('bookTotalCaught').textContent = gameState.totalCaught; $('bookBestValue').textContent = formatNumber(gameState.bestValue); renderBook(); $('bookModal').classList.add('active'); });
$('inventoryBtn').addEventListener('click', () => { renderInventoryModal(); $('inventoryModal').classList.add('active'); });
$('aquariumBtn').addEventListener('click', () => { renderAquarium(); $('aquariumModal').classList.add('active'); });
$('minigameBtn').addEventListener('click', () => { renderMinigames(); $('minigameModal').classList.add('active'); });
$('casinoBtn').addEventListener('click', () => { renderCasino(); $('casinoModal').classList.add('active'); });

const bankBtn = $('bankBtn'); if (bankBtn) bankBtn.addEventListener('click', openBankModal);
const bankMainBar = $('bankMainBar'); if (bankMainBar) bankMainBar.addEventListener('click', openBankModal);
const depositBtn = $('depositBtn'); if (depositBtn) depositBtn.addEventListener('click', () => { const val = parseInt($('depositInput').value) || 0; depositToBank(val); });
const withdrawBtn = $('withdrawBtn'); if (withdrawBtn) withdrawBtn.addEventListener('click', () => { const val = parseInt($('withdrawInput').value) || 0; withdrawFromBank(val); });
const depositAllBtn = $('depositAllBtn'); if (depositAllBtn) depositAllBtn.addEventListener('click', () => { depositToBank(gameState.coins); });
const withdrawAllBtn = $('withdrawAllBtn'); if (withdrawAllBtn) withdrawAllBtn.addEventListener('click', () => { withdrawFromBank(gameState.bank.balance); });
const cvmOkBtn = $('cvmOkBtn'); if (cvmOkBtn) cvmOkBtn.addEventListener('click', () => { $('creditViolationModal').classList.remove('active'); });

$('buyTokenBtn').addEventListener('click', () => { if (gameState.coins < 1000) { notify(t('notify.tokenNoMoney'), 'error'); return; } if (gameState.minigameTokens >= MINIGAME_TOKEN_MAX) { notify(t('notify.tokenLimit'), 'error'); return; } gameState.coins -= 1000; gameState.minigameTokens += 1; notify(t('notify.tokenBought'), 'gold'); updateAllUI(); scheduleSave(); renderMinigames(); });
$('minPriceSlider').addEventListener('input', e => { gameState.autorollFilters.minPrice = parseInt(e.target.value) || 0; $('minPriceValue').textContent = formatNumber(gameState.autorollFilters.minPrice); scheduleSave(); });
$('casinoBackBtn').addEventListener('click', () => { casinoSelectedFishId = null; $('casinoStep1').classList.remove('hidden'); $('casinoStep2').classList.add('hidden'); renderCasinoFishList(); });
$('ratFeedBtn').addEventListener('click', openRatFeedModal);
$('ratMiniBtn').addEventListener('click', () => { gameState.rat.visible = true; updateRatUI(); scheduleSave(); });
$('ratToggleBtn').addEventListener('click', () => { gameState.rat.visible = false; updateRatUI(); scheduleSave(); });
$('resetBtn').addEventListener('click', openResetModal);
$('resetConfirm1').addEventListener('click', confirmResetStep1); $('resetConfirm2').addEventListener('click', confirmResetStep2);
$('resetInput1').addEventListener('keydown', e => { if (e.key === 'Enter') confirmResetStep1(); }); $('resetInput2').addEventListener('keydown', e => { if (e.key === 'Enter') confirmResetStep2(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active')); } });
document.querySelectorAll('[data-close]').forEach(btn => { btn.addEventListener('click', () => { const id = btn.getAttribute('data-close'); $(id).classList.remove('active'); }); });
document.querySelectorAll('.modal-overlay').forEach(overlay => { overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('active'); }); });

setInterval(() => {
  if ($('bankModal').classList.contains('active')) {
    const credit = gameState.bank.credit;
    if (credit.active) { const creditTimerEl = document.querySelector('.credit-timer'); if (creditTimerEl) { const leftMs = Math.max(0, credit.dueAt - Date.now()); const leftSec = Math.ceil(leftMs / 1000); const m = Math.floor(leftSec / 60); const s = leftSec % 60; creditTimerEl.innerHTML = `${t('ui.creditReturn')} <strong>${m}:${s.toString().padStart(2, '0')}</strong>`; } }
  }
  const creditMainBar = $('creditMainBar');
  if (creditMainBar && !creditMainBar.classList.contains('hidden')) {
    if (gameState.bank.credit.active) { const left = Math.max(0, gameState.bank.credit.dueAt - Date.now()); const sec = Math.ceil(left / 1000); const m = Math.floor(sec / 60); const s = sec % 60; $('creditMainTimer').textContent = `${m}:${s.toString().padStart(2, '0')}`; }
  }
  checkCreditOverdue();
}, 1000);

function createBubbles() { for (let i = 0; i < 25; i++) { const bubble = document.createElement('div'); bubble.classList.add('bubble'); const size = Math.random() * 30 + 8; bubble.style.width = size + 'px'; bubble.style.height = size + 'px'; bubble.style.left = Math.random() * 100 + 'vw'; bubble.style.animationDuration = (Math.random() * 12 + 10) + 's'; bubble.style.animationDelay = Math.random() * 12 + 's'; document.body.appendChild(bubble); } }
createBubbles();

// === Инициализация кнопки языка ===
const langBtn = document.getElementById('langBtn');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    setLanguage(currentLang === 'ru' ? 'en' : 'ru');
    notify(currentLang === 'en' ? 'Language: English' : 'Язык: Русский', 'gold');
  });
}
applyStaticTranslations();

const ok = checkMultitab();
if (ok) {
  startHeartbeat();
  loadGame();
  updateAllUI();
  setTimeout(updateAllUI, 100);
  setTimeout(showUpdateLog, 400);
  startBankTick();
}
