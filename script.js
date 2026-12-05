/* Criminal Games — интерактивность: прогресс, уроки, тесты, мини-игры, жизни, монеты, сойка */
{
  "use strict";

  /* ================== НАСТРОЙКИ ================== */
  const KEY = "cg-progress-v2";        // ключ localStorage (без персональных данных)
  const MAX_LIVES = 5;
  const REGEN_MS = 30 * 60 * 1000;      // жизнь возвращается через 30 минут после потери
  const GAME_SEC = 120;                 // таймер испытания — 2 минуты
  const FAST_SEC = 60;                  // до 1 минуты — повышенная награда
  const COIN_QUIZ = 10, COIN_FAST = 20, COIN_SLOW = 10, PRICE_LIFE = 30, PRICE_HINT = 60;

  /* ================== ТЕКСТЫ ИНТЕРФЕЙСА ================== */
  const T = {
    ru: {
      vBack: "Назад на 10 секунд", vFwd: "Вперёд на 10 секунд", vPlay: "Пуск / пауза", vSeek: "Перемотка", vRate: "Скорость", vCC: "Субтитры", vNoSubs: "Субтитры скоро появятся.",
      vidWatch: "Смотреть видео", vidFail: "Это окно не даёт воспроизвести видео. Откройте сайт в браузере или", vidOpen: "откройте видео отдельно",
      vidT: "Перед стартом: Уголовное право — просто", vidSay: "Привет, трибут! Я твой ментор. Сегодня тебя ждёт много испытаний, после которых ты приобретёшь знания в уголовном праве. А перед уроками советую ознакомиться с видеороликом — он подготовит тебя к урокам.", vidCredit: "Видео озвучено с помощью ElevenLabs.",
      super: "Супер! Спонсоры будут тобой довольны!",
      mQuiz: "Не спеши! «{x}» — неверный ответ. Правильный ответ: «{a}».",
      mSort: "Стоп! «{c}» относится к «{b}», а не к «{x}».",
      mSwipeYes: "Это было верно! «{c}» действительно относится к «{b}».",
      mSwipeNo: "Нет-нет! «{c}» относится к «{b}», а не к «{x}».",
      mLines: "Не та пара! «{l}» — это: «{cl}». А «{r}» описывает «{lr}».",
      modeL: "Режим испытания", swipeQ: "Относится к", yes: "Да", no: "Нет", pickL: "Сначала выбери понятие слева",
      modes: { sort: ["Перетаскивание", "Перетащи каждую карточку в нужную колонку (или нажми карточку, затем колонку). Ошибка отнимает жизнь."],
        swipe: ["Свайп", "Смахни карточку вправо — «да», влево — «нет». Можно стрелками ← → или кнопками. Ошибка отнимает жизнь."],
        keys: ["Горячие клавиши", "Жми цифру 1, 2, 3… нужной колонки как можно быстрее (или нажимай кнопки). Ошибка отнимает жизнь."],
        memory: ["Мемори", "Переворачивай карточки и находи пары «понятие — описание». Промахи жизни не отнимают, но время идёт."],
        lines: ["Соедини линиями", "Выбери понятие слева, затем его описание справа — появится линия. Ошибка отнимает жизнь."] },
      shop: "Магазин", shopT: "Магазин арены", wallet: "Твои монеты:", hintsHave: "подсказок в запасе:", buyLife: "+1 жизнь", buyLifeD: "Сразу возвращает одну потерянную жизнь.", buyHint: "Подсказка", buyHintD: "В тесте убирает два неверных ответа, в испытании сама ставит одну карточку на место.", coinsW: "монет", buyB: "Купить", fullL: "Жизни уже полные", noMoney: "Не хватает монет — заработай их в тестах и испытаниях.", bought: "Куплено!", useHint: "Подсказка", buyLifeM: "Купить жизнь за 30 монет",
      celLT: "Поздравляю! Урок пройден!", celLP: "Перейдите к испытаниям!", celGT: "Поздравляю! Испытание пройдено!", celInv: "Приглашаем на урок", celStart: "Начать урок", celEnd: "Все пять арен пройдены! Курс Общей части уголовного права закрыт.", stay: "Остаться здесь",
      heroQ: "Готов пройти все пять арен?",
      heroP: "Прими вызов и проверь свои знания Общей части уголовного права! На каждой арене тебя ждёт новый урок, тест на знания и испытание на время.",
      heroSteps: ["Изучи материал.", "Ответь на вопросы.", "Уложись в отведённое время."],
      heroEnd: "Открывай арены одну за другой и докажи, что готов пройти весь путь до конца!",
      howT: "Как заработать монеты и пройти арену?",
      earn: [["+10 монет", "За каждый правильный ответ в тесте"], ["+20 монет", "За испытание, пройденное за 1 минуту или быстрее"], ["+10 монет", "За испытание, пройденное за 2 минуты или быстрее"]],
      livesT: "Береги жизни!", livesP: "Каждая ошибка отнимает одну жизнь. Потраченная жизнь восстанавливается через 30 минут.", livesMax: "Максимум — 5 жизней", livesEnd: "Следи за запасом жизней и продумывай каждый ответ!",
      artsT: "Статьи урока:", srcT: "Источник: Уголовный кодекс Республики Казахстан от 3 июля 2014 года № 226-V",
      prev: "← Назад", nextP: "Далее →", toQuiz: "К тесту →", nextQ: "Следующий вопрос →", exT: "Пример", pageT: "Теория", qOf: "Вопрос", of: "из", ringT: "Курс уголовного права", ringS: "этапов закрыто", ringL: "Уроки", ringG: "Испытания",
      coins: "Монеты", lives: "Жизни", theme: "Сменить тему",
      sub: "Пять арен Общей части уголовного права. Пройди урок, ответь на тест и выдержи испытание на время — следующая арена откроется только после этого.",
      rules: ["+10 монет за каждый верный ответ в тесте", "+20 монет за испытание до 1:00, +10 — до 2:00", "Ошибка отнимает жизнь. Каждая жизнь возвращается через 30 минут", "Максимум — 5 жизней"],
      progress: "Пройдено этапов", arena: "Арена", lesson: "Урок", task: "Испытание",
      open: "Урок", start: "Испытание", locked: "Закрыто", lockedTxt: "Сначала пройди предыдущий этап",
      stLesson: "Урок и тест", stTask: "Испытание", stDone: "пройдено", stOpen: "открыто", stLock: "закрыто",
      back: "← К карте арен", hintL: "Подсказка: ",
      quizT: "Тест: 3 вопроса", qOk: "Верно! +10 монет", qOkNo: "Верно (монеты за этот вопрос уже получены)", qBad: "Неверно: −1 жизнь. Попробуй ещё раз.",
      toTask: "К испытанию →", quizLeft: "Ответь верно на все вопросы, чтобы открыть испытание.",
      instr: "Выбери карточку, затем нажми на колонку, к которой она относится. Ошибка отнимает жизнь.",
      pick: "Сначала выбери карточку",
      winT: "Испытание пройдено!", inTime: "Время: ", fast: "Быстро! +20 монет", slow: "Справился: +10 монет", replay: "Повторное прохождение — без монет",
      timeUp: "Время вышло: −1 жизнь", again: "Ещё раз", next: "Следующая арена →", toMap: "К карте",
      final: "Все арены пройдены! Монет собрано: ",
      noLives: "Жизни закончились", nextIn: "Следующая жизнь вернётся через:", reread: "Пока можно перечитывать уроки — теория доступна без жизней.", ok: "Понятно",
      regen: "+1 через ",
      ask: "Чем помочь?", m: { hint: "Подсказка к разделу", quiz: "Мини-вопрос", term: "Объяснить термин", sing: "Спеть", nest: "В гнездо", close: "Закрыть" },
      sing: "Сойка насвистывает свою песню…",
      miniNote: "Тренировка: без монет и без потери жизней.", right: "Верно!", wrongA: "Неверно. Правильный ответ: ",
      pickTerm: "Выбери термин:",
      hintMap: "Иди по аренам по порядку: урок → тест → испытание. Нажми на горящие ворота арены.",
      tip: "Наведи курсор на сойку в гнезде — она вылетит. Двойной клик — диалог. Зажми её мышкой — полетит за курсором. Клик по гнезду — вернуть домой.",
      foot: "Учебный материал по Общей части уголовного права Республики Казахстан. Формулировки норм сверяйте с действующей редакцией УК РК. Сайт не даёт правовых выводов по конкретным ситуациям и не собирает персональные данные: прогресс хранится только в вашем браузере.",
      reset: "Сбросить прогресс", resetSure: "Точно сбросить? Нажми ещё раз", bird: "Сойка",
      mentor: "Ваш ментор", cheer: "Ты хорошо справляешься, спонсоры будут тобой довольны!", stop: "Остановить песню", noSong: "Звук не загрузился: проверьте, что файл song.mp3 лежит рядом с index.html, и что звук на устройстве включён."
    },
    en: {
      vBack: "Back 10 seconds", vFwd: "Forward 10 seconds", vPlay: "Play / pause", vSeek: "Seek", vRate: "Speed", vCC: "Subtitles", vNoSubs: "Subtitles are coming soon.",
      vidWatch: "Watch the video", vidFail: "This window does not allow the video to play. Open the site in a browser or", vidOpen: "open the video separately",
      vidT: "Before you start: Criminal law made simple", vidSay: "Hello, tribute! I am your mentor. Many trials await you today, and after them you will gain knowledge of criminal law. Before the lessons, I recommend watching this video — it will prepare you for them.", vidCredit: "The video is voiced with ElevenLabs.",
      super: "Super! The sponsors will be pleased with you!",
      mQuiz: "Easy! '{x}' is wrong. The correct answer is '{a}'.",
      mSort: "Stop! '{c}' belongs to '{b}', not to '{x}'.",
      mSwipeYes: "That was true! '{c}' really belongs to '{b}'.",
      mSwipeNo: "No, no! '{c}' belongs to '{b}', not to '{x}'.",
      mLines: "Wrong pair! '{l}' is: '{cl}'. And '{r}' describes '{lr}'.",
      modeL: "Trial mode", swipeQ: "Does it belong to", yes: "Yes", no: "No", pickL: "Pick a concept on the left first",
      modes: { sort: ["Drag & drop", "Drag each card into the right column (or tap a card, then a column). A mistake costs a life."],
        swipe: ["Swipe", "Swipe the card right for 'yes', left for 'no'. Arrow keys ← → or buttons work too. A mistake costs a life."],
        keys: ["Hotkeys", "Press the number 1, 2, 3… of the right column as fast as you can (or tap the buttons). A mistake costs a life."],
        memory: ["Memory", "Flip cards and find 'concept — description' pairs. Misses cost no lives, but the clock is ticking."],
        lines: ["Connect the lines", "Pick a concept on the left, then its description on the right — a line appears. A mistake costs a life."] },
      shop: "Shop", shopT: "Arena shop", wallet: "Your coins:", hintsHave: "hints in stock:", buyLife: "+1 life", buyLifeD: "Instantly restores one lost life.", buyHint: "Hint", buyHintD: "In a quiz it removes two wrong answers; in a trial it places one card for you.", coinsW: "coins", buyB: "Buy", fullL: "Lives are already full", noMoney: "Not enough coins — earn them in quizzes and trials.", bought: "Bought!", useHint: "Hint", buyLifeM: "Buy a life for 30 coins",
      celLT: "Congratulations! Lesson complete!", celLP: "Move on to the trial!", celGT: "Congratulations! Trial complete!", celInv: "You are invited to lesson", celStart: "Start lesson", celEnd: "All five arenas complete! The General Part course is closed.", stay: "Stay here",
      heroQ: "Ready to conquer all five arenas?",
      heroP: "Take the challenge and test your knowledge of the General Part of criminal law! Each arena brings a new lesson, a knowledge quiz and a timed trial.",
      heroSteps: ["Study the material.", "Answer the questions.", "Beat the clock."],
      heroEnd: "Unlock the arenas one by one and prove you can go all the way!",
      howT: "How do you earn coins and clear an arena?",
      earn: [["+10 coins", "For each correct quiz answer"], ["+20 coins", "For a trial finished in 1 minute or faster"], ["+10 coins", "For a trial finished in 2 minutes or faster"]],
      livesT: "Guard your lives!", livesP: "Every mistake costs one life. A lost life comes back after 30 minutes.", livesMax: "5 lives at most", livesEnd: "Watch your lives and think through every answer!",
      artsT: "Articles in this lesson:", srcT: "Source: Criminal Code of the Republic of Kazakhstan of 3 July 2014 No. 226-V",
      prev: "← Back", nextP: "Next →", toQuiz: "To the quiz →", nextQ: "Next question →", exT: "Example", pageT: "Theory", qOf: "Question", of: "of", ringT: "Criminal law course", ringS: "stages closed", ringL: "Lessons", ringG: "Trials",
      coins: "Coins", lives: "Lives", theme: "Switch theme",
      sub: "Five arenas of the General Part of criminal law. Study the lesson, pass the quiz and survive the timed trial — the next arena opens only after that.",
      rules: ["+10 coins for each correct quiz answer", "+20 coins for a trial done within 1:00, +10 within 2:00", "A mistake costs a life. Each life comes back after 30 minutes", "5 lives at most"],
      progress: "Stages completed", arena: "Arena", lesson: "Lesson", task: "Trial",
      open: "Lesson", start: "Trial", locked: "Locked", lockedTxt: "Finish the previous stage first",
      stLesson: "Lesson and quiz", stTask: "Trial", stDone: "done", stOpen: "open", stLock: "locked",
      back: "← Back to the arena map", hintL: "Hint: ",
      quizT: "Quiz: 3 questions", qOk: "Correct! +10 coins", qOkNo: "Correct (coins for this question already received)", qBad: "Wrong: −1 life. Try again.",
      toTask: "To the trial →", quizLeft: "Answer every question correctly to unlock the trial.",
      instr: "Pick a card, then tap the column it belongs to. A mistake costs a life.",
      pick: "Pick a card first",
      winT: "Trial complete!", inTime: "Time: ", fast: "Fast! +20 coins", slow: "Done: +10 coins", replay: "Replays earn no coins",
      timeUp: "Time is up: −1 life", again: "Try again", next: "Next arena →", toMap: "To the map",
      final: "All arenas complete! Coins collected: ",
      noLives: "Out of lives", nextIn: "Next life returns in:", reread: "Meanwhile you can reread the lessons — theory needs no lives.", ok: "Got it",
      regen: "+1 in ",
      ask: "How can I help?", m: { hint: "Section hint", quiz: "Mini question", term: "Explain a term", sing: "Sing", nest: "To the nest", close: "Close" },
      sing: "The jay whistles its song…",
      miniNote: "Practice: no coins and no lives lost.", right: "Correct!", wrongA: "Not quite. The correct answer: ",
      pickTerm: "Choose a term:",
      hintMap: "Go through the arenas in order: lesson → quiz → trial. Click a burning gate of the arena.",
      tip: "Hover over the jay in the nest — it flies out. Double-click — dialog. Hold it with the mouse — it follows the cursor. Click the nest to send it home.",
      foot: "Study material on the General Part of the criminal law of the Republic of Kazakhstan. Check the wording of provisions against the current version of the Criminal Code. The site gives no legal conclusions on specific situations and collects no personal data: progress is stored only in your browser.",
      reset: "Reset progress", resetSure: "Sure? Click again to reset", bird: "Jay",
      mentor: "Your mentor", cheer: "You're doing well — the sponsors will be pleased with you!", stop: "Stop the song", noSong: "The sound did not load: check that song.mp3 sits next to index.html and that sound is on."
    },
    kk: {
      vBack: "10 секунд артқа", vFwd: "10 секунд алға", vPlay: "Ойнату / кідірту", vSeek: "Айналдыру", vRate: "Жылдамдық", vCC: "Субтитрлер", vNoSubs: "Субтитрлер жақында қосылады.",
      vidWatch: "Бейнені көру", vidFail: "Бұл терезе бейнені ойнатуға рұқсат бермейді. Сайтты браузерде ашыңыз немесе", vidOpen: "бейнені бөлек ашыңыз",
      vidT: "Бастамас бұрын: Қылмыстық құқық — оңай", vidSay: "Сәлем, трибут! Мен сенің тәлімгеріңмін. Бүгін сені көптеген сынақтар күтеді, олардан кейін сен қылмыстық құқық бойынша білім аласың. Ал сабақтар алдында бейнероликті көруге кеңес беремін — ол сені сабақтарға дайындайды.", vidCredit: "Бейне ElevenLabs арқылы дыбысталған.",
      super: "Керемет! Демеушілер саған риза болады!",
      mQuiz: "Асықпа! «{x}» — қате жауап. Дұрыс жауап: «{a}».",
      mSort: "Тоқта! «{c}» «{b}» бағанына жатады, «{x}» бағанына емес.",
      mSwipeYes: "Бұл дұрыс еді! «{c}» шынымен «{b}» бағанына жатады.",
      mSwipeNo: "Жоқ-жоқ! «{c}» «{b}» бағанына жатады, «{x}» бағанына емес.",
      mLines: "Жұп дұрыс емес! «{l}» — бұл: «{cl}». Ал «{r}» «{lr}» ұғымын сипаттайды.",
      modeL: "Сынақ режимі", swipeQ: "Мынаған жата ма:", yes: "Иә", no: "Жоқ", pickL: "Алдымен сол жақтан ұғымды таңда",
      modes: { sort: ["Сүйреп апару", "Әр карточканы тиісті бағанға сүйреп апар (немесе карточканы, содан кейін бағанды бас). Қате бір өмірді алады."],
        swipe: ["Свайп", "Карточканы оңға сырғыт — «иә», солға — «жоқ». ← → пернелері немесе батырмалар да жұмыс істейді. Қате бір өмірді алады."],
        keys: ["Жылдам пернелер", "Тиісті бағанның 1, 2, 3… санын барынша жылдам бас (немесе батырмаларды бас). Қате бір өмірді алады."],
        memory: ["Мемори", "Карточкаларды аударып, «ұғым — сипаттама» жұптарын тап. Қателік өмірді алмайды, бірақ уақыт жүріп жатыр."],
        lines: ["Сызықпен қос", "Сол жақтан ұғымды, содан кейін оң жақтан оның сипаттамасын таңда — сызық пайда болады. Қате бір өмірді алады."] },
      shop: "Дүкен", shopT: "Арена дүкені", wallet: "Сенің монеталарың:", hintsHave: "қордағы кеңестер:", buyLife: "+1 өмір", buyLifeD: "Жоғалған бір өмірді бірден қайтарады.", buyHint: "Кеңес", buyHintD: "Тестте екі қате жауапты алып тастайды, сынақта бір карточканы өзі орнына қояды.", coinsW: "монета", buyB: "Сатып алу", fullL: "Өмірлер толық", noMoney: "Монета жетпейді — оларды тесттер мен сынақтарда тап.", bought: "Сатып алынды!", useHint: "Кеңес", buyLifeM: "30 монетаға өмір сатып алу",
      celLT: "Құттықтаймын! Сабақ өтілді!", celLP: "Сынақтарға өтіңіз!", celGT: "Құттықтаймын! Сынақ өтілді!", celInv: "Сабаққа шақырамыз:", celStart: "Сабақты бастау", celEnd: "Бес аренаның бәрі өтілді! Жалпы бөлім курсы жабылды.", stay: "Осында қалу",
      heroQ: "Бес аренаның бәрінен өтуге дайынсың ба?",
      heroP: "Сынға түс және Қылмыстық құқықтың Жалпы бөлімі бойынша біліміңді тексер! Әр аренада сені жаңа сабақ, білім тесті және уақытқа шектелген сынақ күтеді.",
      heroSteps: ["Материалды оқы.", "Сұрақтарға жауап бер.", "Берілген уақытқа үлгер."],
      heroEnd: "Ареналарды бірінен соң бірін аш және жолдың соңына дейін жетуге дайын екеніңді дәлелде!",
      howT: "Монетаны қалай табуға және аренадан қалай өтуге болады?",
      earn: [["+10 монета", "Тесттегі әр дұрыс жауап үшін"], ["+20 монета", "1 минутта немесе одан жылдам өткен сынақ үшін"], ["+10 монета", "2 минутта немесе одан жылдам өткен сынақ үшін"]],
      livesT: "Өміріңді сақта!", livesP: "Әр қате бір өмірді алады. Жұмсалған өмір 30 минуттан кейін қалпына келеді.", livesMax: "Ең көбі — 5 өмір", livesEnd: "Өмір қорын қадағала және әр жауапты ойлан!",
      artsT: "Сабақтың баптары:", srcT: "Дереккөз: Қазақстан Республикасының 2014 жылғы 3 шілдедегі № 226-V Қылмыстық кодексі",
      prev: "← Артқа", nextP: "Әрі қарай →", toQuiz: "Тестке →", nextQ: "Келесі сұрақ →", exT: "Мысал", pageT: "Теория", qOf: "Сұрақ", of: "/", ringT: "Қылмыстық құқық курсы", ringS: "кезең жабылды", ringL: "Сабақтар", ringG: "Сынақтар",
      coins: "Монеталар", lives: "Өмірлер", theme: "Тақырыпты ауыстыру",
      sub: "Қылмыстық құқықтың Жалпы бөлімі бойынша бес арена. Сабақты оқы, тестке жауап бер және уақытқа шектелген сынақтан өт — келесі арена тек осыдан кейін ашылады.",
      rules: ["Тесттегі әр дұрыс жауап үшін +10 монета", "Сынақты 1:00 ішінде өтсең +20, 2:00 ішінде +10", "Қате жауап бір өмірді алады. Әр өмір 30 минуттан кейін қайтады", "Ең көбі — 5 өмір"],
      progress: "Өтілген кезеңдер", arena: "Арена", lesson: "Сабақ", task: "Сынақ",
      open: "Сабақ", start: "Сынақ", locked: "Жабық", lockedTxt: "Алдымен алдыңғы кезеңді өт",
      stLesson: "Сабақ және тест", stTask: "Сынақ", stDone: "өтілді", stOpen: "ашық", stLock: "жабық",
      back: "← Арена картасына", hintL: "Кеңес: ",
      quizT: "Тест: 3 сұрақ", qOk: "Дұрыс! +10 монета", qOkNo: "Дұрыс (бұл сұрақ үшін монета бұрын берілген)", qBad: "Қате: −1 өмір. Тағы байқап көр.",
      toTask: "Сынаққа →", quizLeft: "Сынақты ашу үшін барлық сұраққа дұрыс жауап бер.",
      instr: "Карточканы таңда, содан кейін ол жататын бағанды бас. Қате бір өмірді алады.",
      pick: "Алдымен карточканы таңда",
      winT: "Сынақ өтілді!", inTime: "Уақыт: ", fast: "Жылдам! +20 монета", slow: "Өттің: +10 монета", replay: "Қайта өткенде монета берілмейді",
      timeUp: "Уақыт бітті: −1 өмір", again: "Қайта өту", next: "Келесі арена →", toMap: "Картаға",
      final: "Барлық арена өтілді! Жиналған монета: ",
      noLives: "Өмір таусылды", nextIn: "Келесі өмір қайтады:", reread: "Әзірге сабақтарды қайта оқуға болады — теорияға өмір қажет емес.", ok: "Түсінікті",
      regen: "+1: ",
      ask: "Саған қалай көмектесейін?", m: { hint: "Бөлімге кеңес", quiz: "Шағын сұрақ", term: "Терминді түсіндіру", sing: "Ән салу", nest: "Ұяға", close: "Жабу" },
      sing: "Сойка өз әнін ысқырып тұр…",
      miniNote: "Жаттығу: монетасыз және өмір жоғалтпай.", right: "Дұрыс!", wrongA: "Қате. Дұрыс жауап: ",
      pickTerm: "Терминді таңда:",
      hintMap: "Ареналарды ретімен өт: сабақ → тест → сынақ. Аренаның жанып тұрған қақпасын бас.",
      tip: "Ұядағы сойканың үстіне меңзерді апар — ол ұшып шығады. Екі рет бас — сұхбат. Тышқанмен басып ұста — меңзердің соңынан ұшады. Ұяны бассаң — үйіне қайтады.",
      foot: "Қазақстан Республикасы қылмыстық құқығының Жалпы бөлімі бойынша оқу материалы. Норма тұжырымдарын ҚР ҚК-нің қолданыстағы редакциясымен салыстырыңыз. Сайт нақты жағдайлар бойынша құқықтық қорытынды бермейді және дербес деректерді жинамайды: прогресс тек сіздің браузеріңізде сақталады.",
      reset: "Прогресті тастау", resetSure: "Шынымен бе? Тағы бір рет бас", bird: "Сойка",
      mentor: "Сенің тәлімгерің", cheer: "Жақсы келе жатырсың, демеушілер саған риза болады!", stop: "Әнді тоқтату", noSong: "Дыбыс жүктелмеді: song.mp3 файлы index.html жанында тұрғанын және дыбыс қосулы екенін тексеріңіз."
    }
  };

  /* ================== УРОКИ ==================
     Источник: Уголовный кодекс РК от 3 июля 2014 года № 226-V (ред. по состоянию на 20.08.2026).
     [[N]] — ссылка на статью N в источнике (prg.kz), [[N|текст]] — та же ссылка со своим текстом.
     qa — индексы верных ответов теста; gb — к какой колонке относится каждая карточка игры. */
  const L = [
    {
      qa: [0, 1, 0], gb: [0, 0, 1, 1, 2, 2, 3, 3],
      ru: {
        t: "Что такое преступление и кто за него отвечает",
        p: [
          "Задачи Уголовного кодекса ([[2]]): охрана прав, свобод и законных интересов человека и гражданина, собственности, прав организаций, общественного порядка и безопасности, окружающей среды, конституционного строя и территориальной целостности, интересов общества и государства, мира и безопасности человечества, а также предупреждение уголовных правонарушений. Для этого кодекс устанавливает основание уголовной ответственности, определяет, какие опасные деяния являются преступлениями и уголовными проступками, и какие наказания за них предусмотрены.",
          "[[3]] — это «словарь» кодекса: разъяснение понятий, которые используются в его статьях. Например, там раскрыты «тяжкие последствия», «банда» и «хищение».",
          "Уголовные правонарушения делятся на преступления и уголовные проступки ([[10]]). Преступление — виновно совершённое общественно опасное деяние (действие или бездействие), запрещённое кодексом под угрозой штрафа, исправительных работ, общественных работ, ограничения свободы или лишения свободы. Уголовный проступок — виновно совершённое деяние, не представляющее большой общественной опасности, причинившее незначительный вред или создавшее угрозу вреда; за него грозят штраф, исправительные работы, общественные работы, арест или выдворение иностранца. Малозначительное деяние, не представляющее общественной опасности, уголовным правонарушением не является.",
          "Преступления делятся на четыре категории ([[11]]). Небольшой тяжести — умышленные деяния с максимумом до 2 лет лишения свободы и неосторожные — до 5 лет. Средней тяжести — умышленные до 5 лет и неосторожные свыше 5 лет. Тяжкие — умышленные до 12 лет. Особо тяжкие — умышленные свыше 12 лет или с пожизненным лишением свободы.",
          "Уголовной ответственности подлежит вменяемое физическое лицо, достигшее ко времени совершения уголовного правонарушения 16 лет (ч. 1 [[15]]). За преступления из перечня ч. 2 этой статьи — например, убийство ([[99]]) и разбой ([[192]]) — ответственность наступает с 14 лет. Если подросток достиг нужного возраста, но из-за отставания в психическом развитии, не связанного с психическим расстройством, не мог в полной мере осознавать свои действия или руководить ими, он не подлежит ответственности (ч. 3 [[15]]).",
          "Вина ([[19]]) бывает в двух формах — умысел и неосторожность. Лицо отвечает только за те деяния и последствия, в отношении которых установлена его вина; ответственность за невиновное причинение вреда не допускается. Умысел ([[20]]) бывает прямым — лицо осознаёт опасность деяния, предвидит последствия и желает их — и косвенным — не желает, но сознательно допускает последствия или относится к ним безразлично.",
          "Неосторожность ([[21]]) бывает двух видов. Самонадеянность: лицо предвидит возможность последствий, но без достаточных оснований самонадеянно рассчитывает их предотвратить. Небрежность: лицо не предвидит последствий, хотя при необходимой внимательности и предусмотрительности должно было и могло их предвидеть. Неосторожное деяние является уголовным правонарушением только тогда, когда это специально предусмотрено статьёй Особенной части ([[19]])."
        ],
        x: [
          "Кодекс устроен как правила арены: сначала — что охраняется (люди, имущество, порядок), затем — что запрещено, и только потом — какие последствия наступают.",
          "Встретил в задаче слово «хищение» — загляни в [[3]]: это корыстное безвозмездное изъятие или обращение чужого имущества в пользу виновного или других лиц, причинившее ущерб собственнику или иному владельцу.",
          "Подсказка по санкции: ограничение и лишение свободы бывают только за преступления, а арест и выдворение — только за уголовные проступки. Видишь в санкции арест — перед тобой уголовный проступок.",
          "Проверим по двум статьям: ч. 1 [[106]] — от 3 до 8 лет лишения свободы, умышленное → тяжкое. Ч. 1 [[99]] — от 8 до 15 лет → больше 12 лет → особо тяжкое.",
          "Пример с календарём: возраст считают на момент совершения деяния, а не на момент суда. Если человеку исполнилось 16 через неделю после события, на момент события ему было 15.",
          "Ерлан хочет разбить окно и бросает камень прямо в стекло — он желает результата (прямой умысел). Ерлан бросает камень в птицу у окна, понимает, что может попасть в стекло, и ему всё равно — он допускает результат (косвенный умысел).",
          "Аружан видит гололёд, но едет быстро: «я опытная, справлюсь» — она предвидит опасность и надеется её избежать (самонадеянность). Другой человек ушёл, оставив включённый утюг, и даже не подумал о последствиях, хотя мог и должен был (небрежность)."
        ],
        h: "Арест — только за проступки; 2 / 5 / 12 лет — границы категорий; 16 лет — общий возраст.",
        q: [
          ["Какое наказание предусмотрено только за уголовные проступки ([[10]])?", ["Арест", "Штраф", "Исправительные работы", "Общественные работы"]],
          ["Умышленное преступление с максимумом 5 лет лишения свободы по [[11]] относится к…", ["преступлениям небольшой тяжести", "преступлениям средней тяжести", "тяжким преступлениям", "особо тяжким преступлениям"]],
          ["Лицо предвидело возможность последствий, но без достаточных оснований рассчитывало их предотвратить ([[21]]). Это…", ["самонадеянность", "небрежность", "прямой умысел", "косвенный умысел"]]
        ],
        g: {
          t: "Разложи преступления по категориям ст. 11", h: "Смотри на форму вины и максимальный срок лишения свободы.",
          B: ["Небольшой тяжести", "Средней тяжести", "Тяжкое", "Особо тяжкое"],
          C: ["Умышленное, максимум 2 года", "Неосторожное, максимум 5 лет", "Умышленное, максимум 5 лет", "Неосторожное, свыше 5 лет", "Умышленное, максимум 12 лет", "Ч. 1 ст. 106: от 3 до 8 лет", "Умышленное, свыше 12 лет", "Умышленное, пожизненное лишение свободы"]
        }
      },
      en: {
        t: "What a crime is and who is liable",
        p: [
          "Tasks of the Criminal Code ([[2]]): protecting the rights, freedoms and lawful interests of people and citizens, property, the rights of organisations, public order and safety, the environment, the constitutional order and territorial integrity, the interests of society and the state, peace and the security of mankind, and preventing criminal offences. To do this, the Code sets the grounds of criminal liability, defines which dangerous acts are crimes and criminal misdemeanours, and provides the punishments for them.",
          "[[3]] is the Code's 'dictionary': it explains the terms used in its articles. For example, it defines 'grave consequences', 'gang' and 'theft (хищение)'.",
          "Criminal offences are divided into crimes and criminal misdemeanours ([[10]]). A crime is a culpably committed socially dangerous act (action or omission) prohibited by the Code under threat of a fine, corrective labour, community works, restriction of freedom or deprivation of liberty. A criminal misdemeanour is a culpable act of no great public danger that caused minor harm or created a threat of harm; it is punishable by a fine, corrective labour, community works, arrest or expulsion of a foreigner. An insignificant act that poses no public danger is not a criminal offence.",
          "Crimes fall into four categories ([[11]]). Minor gravity: intentional acts with a maximum of up to 2 years of imprisonment and careless acts up to 5 years. Medium gravity: intentional up to 5 years and careless over 5 years. Grave: intentional up to 12 years. Especially grave: intentional over 12 years or life imprisonment.",
          "Criminal liability applies to a sane natural person who had reached 16 by the time of the offence (Art. 15(1), [[15]]). For crimes on the list in part 2 of that article — for example murder ([[99]]) and armed robbery ([[192]]) — liability starts at 14. If a minor has reached the required age but, because of delayed mental development not linked to a mental disorder, could not fully understand or control their actions, they are not liable (Art. 15(3)).",
          "Guilt ([[19]]) takes two forms — intent and carelessness. A person is liable only for acts and consequences for which their guilt has been established; liability for causing harm without fault is not allowed. Intent ([[20]]) is direct — the person is aware of the danger, foresees the consequences and wants them — or indirect — does not want them but consciously allows them or is indifferent to them.",
          "Carelessness ([[21]]) is of two kinds. Overconfidence: the person foresees possible consequences but, without sufficient grounds, presumptuously counts on preventing them. Negligence: the person does not foresee the consequences although, with due care and foresight, they should and could have. A careless act is a criminal offence only where a Special Part article specifically provides for it ([[19]])."
        ],
        x: [
          "The Code works like arena rules: first what is protected (people, property, order), then what is prohibited, and only then what the consequences are.",
          "Met the word 'theft (хищение)' in a problem? Check [[3]]: it is the self-interested taking or appropriation of someone else's property without compensation, for the offender or others, causing loss to the owner or other holder.",
          "Sanction tip: restriction of freedom and deprivation of liberty exist only for crimes, while arrest and expulsion exist only for criminal misdemeanours. See arrest in a sanction — it is a criminal misdemeanour.",
          "Check two articles: [[106]] part 1 — 3 to 8 years, intentional → grave. [[99]] part 1 — 8 to 15 years → over 12 years → especially grave.",
          "A calendar example: age is counted at the time of the act, not the trial. If a person turned 16 a week after the event, they were 15 at the time of the event.",
          "Yerlan wants to break a window and throws a stone straight at the glass — he wants the result (direct intent). Yerlan throws a stone at a bird by the window, realises he may hit the glass and does not care — he allows the result (indirect intent).",
          "Aruzhan sees black ice but drives fast: 'I'm experienced, I'll manage' — she foresees the danger and hopes to avoid it (overconfidence). Another person leaves with the iron on and never thinks about it, though they could and should have (negligence)."
        ],
        h: "Arrest — misdemeanours only; 2 / 5 / 12 years — category limits; 16 — the general age.",
        q: [
          ["Which punishment exists only for criminal misdemeanours ([[10]])?", ["Arrest", "Fine", "Corrective labour", "Community works"]],
          ["Under [[11]], an intentional crime with a maximum of 5 years of imprisonment is…", ["a crime of minor gravity", "a crime of medium gravity", "a grave crime", "an especially grave crime"]],
          ["The person foresaw possible consequences but, without sufficient grounds, counted on preventing them ([[21]]). This is…", ["overconfidence", "negligence", "direct intent", "indirect intent"]]
        ],
        g: {
          t: "Sort crimes into the categories of Art. 11", h: "Look at the form of guilt and the maximum term of imprisonment.",
          B: ["Minor gravity", "Medium gravity", "Grave", "Especially grave"],
          C: ["Intentional, maximum 2 years", "Careless, maximum 5 years", "Intentional, maximum 5 years", "Careless, over 5 years", "Intentional, maximum 12 years", "Art. 106(1): 3 to 8 years", "Intentional, over 12 years", "Intentional, life imprisonment"]
        }
      },
      kk: {
        t: "Қылмыс деген не және кім жауап береді",
        p: [
          "Қылмыстық кодекстің міндеттері ([[2|2-бап]]): адам мен азаматтың құқықтарын, бостандықтары мен заңды мүдделерін, меншікті, ұйымдардың құқықтарын, қоғамдық тәртіп пен қауіпсіздікті, қоршаған ортаны, конституциялық құрылыс пен аумақтық тұтастықты, қоғам мен мемлекеттің мүдделерін, бейбітшілік пен адамзат қауіпсіздігін қорғау, сондай-ақ қылмыстық құқық бұзушылықтардың алдын алу. Ол үшін кодекс қылмыстық жауаптылықтың негізін белгілейді, қандай қауіпті іс-әрекеттер қылмыс және қылмыстық теріс қылық болып табылатынын және олар үшін қандай жазалар көзделетінін айқындайды.",
          "[[3|3-бап]] — кодекстің «сөздігі»: оның баптарында қолданылатын ұғымдарды түсіндіреді. Мысалы, онда «ауыр зардаптар», «банда» және «ұрлап алу (хищение)» ұғымдары ашылады.",
          "Қылмыстық құқық бұзушылықтар қылмыстар мен қылмыстық теріс қылықтарға бөлінеді ([[10|10-бап]]). Қылмыс — айыппұл, түзеу жұмыстары, қоғамдық жұмыстар, бас бостандығын шектеу немесе бас бостандығынан айыру түріндегі жаза қатерімен кодекспен тыйым салынған, кінәлі түрде жасалған қоғамдық қауіпті іс-әрекет (әрекет немесе әрекетсіздік). Қылмыстық теріс қылық — үлкен қоғамдық қауіп төндірмейтін, болмашы зиян келтірген не зиян келтіру қатерін туғызған кінәлі іс-әрекет; ол үшін айыппұл, түзеу жұмыстары, қоғамдық жұмыстар, қамаққа алу немесе шетелдікті шығарып жіберу көзделген. Қоғамдық қауіпті емес болмашы іс-әрекет қылмыстық құқық бұзушылық болып табылмайды.",
          "Қылмыстар төрт санатқа бөлінеді ([[11|11-бап]]). Онша ауыр емес — ең жоғары жазасы 2 жылға дейін бас бостандығынан айыру болатын қасақана іс-әрекеттер және 5 жылға дейінгі абайсыз іс-әрекеттер. Ауырлығы орташа — 5 жылға дейінгі қасақана және 5 жылдан асатын абайсыз іс-әрекеттер. Ауыр — 12 жылға дейінгі қасақана іс-әрекеттер. Аса ауыр — 12 жылдан асатын немесе өмір бойы бас бостандығынан айыру көзделген қасақана іс-әрекеттер.",
          "Қылмыстық құқық бұзушылық жасаған кезге қарай 16 жасқа толған есі дұрыс жеке тұлға қылмыстық жауаптылыққа жатады ([[15|15-баптың]] 1-бөлігі). Осы баптың 2-бөлігіндегі тізбедегі қылмыстар үшін — мысалы, кісі өлтіру ([[99|99-бап]]) және қарақшылық ([[192|192-бап]]) — жауаптылық 14 жастан басталады. Жасөспірім қажетті жасқа толса да, психикалық бұзылушылыққа байланысты емес психикалық дамуының артта қалуы салдарынан өз әрекеттерін толық ұғына немесе басқара алмаса, ол жауаптылыққа жатпайды (15-баптың 3-бөлігі).",
          "Кінә ([[19|19-бап]]) екі нысанда болады — қасақаналық және абайсыздық. Адам тек кінәсі анықталған іс-әрекеттер мен зардаптар үшін жауап береді; кінәсіз зиян келтіргені үшін жауаптылыққа жол берілмейді. Қасақаналық ([[20|20-бап]]) тікелей — адам қауіпті ұғынады, зардаптарды алдын ала біледі және оларды тілейді — және жанама — тілемейді, бірақ зардаптарға саналы түрде жол береді немесе оларға немқұрайлы қарайды.",
          "Абайсыздық ([[21|21-бап]]) екі түрлі. Менмендік: адам зардаптардың болу мүмкіндігін алдын ала біледі, бірақ жеткілікті негізсіз оларды болдырмауға менмендікпен үміттенеді. Немқұрайлылық: адам зардаптарды алдын ала білмейді, бірақ қажетті зейінділік пен көрегендік болғанда оларды алдын ала білуге тиіс және біле алатын еді. Абайсыз іс-әрекет Ерекше бөлімнің бабында арнайы көзделген жағдайда ғана қылмыстық құқық бұзушылық болып табылады ([[19|19-бап]])."
        ],
        x: [
          "Кодекс арена ережелері сияқты құрылған: алдымен — не қорғалады (адамдар, мүлік, тәртіп), содан кейін — неге тыйым салынады, тек содан кейін — қандай салдар болады.",
          "Есепте «ұрлап алу (хищение)» сөзі кездессе — [[3|3-бапқа]] қара: бұл бөтен мүлікті пайдакүнемдікпен өтеусіз алу немесе айналдыру, меншік иесіне немесе өзге иеленушіге залал келтірген.",
          "Санкция бойынша кеңес: бас бостандығын шектеу және одан айыру тек қылмыстар үшін, ал қамаққа алу мен шығарып жіберу тек қылмыстық теріс қылықтар үшін болады. Санкцияда қамаққа алуды көрсең — бұл қылмыстық теріс қылық.",
          "Екі бап бойынша тексерейік: [[106|106-баптың]] 1-бөлігі — 3 жылдан 8 жылға дейін, қасақана → ауыр. [[99|99-баптың]] 1-бөлігі — 8 жылдан 15 жылға дейін → 12 жылдан асады → аса ауыр.",
          "Күнтізбе мысалы: жас сот кезіне емес, іс-әрекет жасалған кезге қарай есептеледі. Адам оқиғадан бір апта кейін 16-ға толса, оқиға кезінде оған 15 жас болған.",
          "Ерлан терезені сындырғысы келеді және тасты тура шыныға лақтырады — ол нәтижені тілейді (тікелей қасақаналық). Ерлан терезе жанындағы құсқа тас лақтырады, шыныға тиюі мүмкін екенін түсінеді, бірақ оған бәрібір — ол нәтижеге жол береді (жанама қасақаналық).",
          "Аружан көктайғақты көреді, бірақ жылдам жүреді: «мен тәжірибелімін» — ол қауіпті біледі және одан аулақ болуға үміттенеді (менмендік). Басқа адам үтікті қосулы қалдырып кетті және ойламады да, бірақ ойлай алатын және ойлауға тиіс еді (немқұрайлылық)."
        ],
        h: "Қамаққа алу — тек теріс қылықтар үшін; 2 / 5 / 12 жыл — санаттар шегі; 16 жас — жалпы жас.",
        q: [
          ["Қай жаза тек қылмыстық теріс қылықтар үшін көзделген ([[10|10-бап]])?", ["Қамаққа алу", "Айыппұл", "Түзеу жұмыстары", "Қоғамдық жұмыстар"]],
          ["[[11|11-бап]] бойынша ең жоғары жазасы 5 жыл бас бостандығынан айыру болатын қасақана қылмыс…", ["онша ауыр емес қылмыс", "ауырлығы орташа қылмыс", "ауыр қылмыс", "аса ауыр қылмыс"]],
          ["Адам зардаптардың болу мүмкіндігін алдын ала білді, бірақ жеткілікті негізсіз оларды болдырмауға үміттенді ([[21|21-бап]]). Бұл…", ["менмендік", "немқұрайлылық", "тікелей қасақаналық", "жанама қасақаналық"]]
        ],
        g: {
          t: "Қылмыстарды 11-баптың санаттарына бөл", h: "Кінә нысанына және бас бостандығынан айырудың ең жоғары мерзіміне қара.",
          B: ["Онша ауыр емес", "Ауырлығы орташа", "Ауыр", "Аса ауыр"],
          C: ["Қасақана, ең көбі 2 жыл", "Абайсыз, ең көбі 5 жыл", "Қасақана, ең көбі 5 жыл", "Абайсыз, 5 жылдан асады", "Қасақана, ең көбі 12 жыл", "106-баптың 1-бөлігі: 3 жылдан 8 жылға дейін", "Қасақана, 12 жылдан асады", "Қасақана, өмір бойы бас бостандығынан айыру"]
        }
      }
    },
    {
      qa: [0, 1, 1], gb: [0, 0, 0, 1, 1, 1, 2, 2, 3, 3],
      ru: {
        t: "Когда причинение вреда не считается преступлением",
        p: [
          "Необходимая оборона ([[32]]): не является уголовным правонарушением причинение вреда посягающему при защите личности, жилища, собственности, земельного участка и других прав обороняющегося или другого лица, охраняемых законом интересов общества или государства от общественно опасного посягательства, если не было превышения пределов необходимой обороны. Это право в равной мере есть у всех, независимо от профессиональной или иной специальной подготовки и служебного положения, и независимо от возможности избежать посягательства или обратиться за помощью к другим лицам или органам власти.",
          "Превышение пределов необходимой обороны — явное несоответствие защиты характеру и степени общественной опасности посягательства, в результате которого посягающему причинён явно чрезмерный, не вызываемый обстановкой вред. Ответственность наступает только при умышленном причинении такого вреда. Превышением не считается: защита от посягательства на жизнь; отражение вооружённого нападения или насилия, опасного для жизни, непосредственной угрозы такого насилия, насильственного вторжения в жилище или помещение, поджога; случаи, когда из-за внезапности посягательства обороняющийся не мог объективно оценить его степень и характер ([[32]]).",
          "Причинение вреда при задержании ([[33]]): не является уголовным правонарушением причинение вреда лицу, совершившему уголовное правонарушение, при его задержании для доставления органам власти и пресечения новых правонарушений, если иными средствами задержать его было невозможно и не было превышения необходимых мер. Задерживать вправе специально уполномоченные лица, а также потерпевшие и другие граждане. Превышение мер — явное несоответствие характеру и степени опасности правонарушения и обстановке задержания, когда причинён явно чрезмерный вред; ответственность — только при умышленном причинении.",
          "Крайняя необходимость ([[34]]): причинение вреда охраняемым законом интересам для устранения опасности, непосредственно угрожающей жизни, здоровью, правам и законным интересам этого лица или других лиц, интересам общества или государства, если эту опасность нельзя было устранить иными средствами и не было превышения пределов. Пределы превышены, если причинённый вред явно не соответствует характеру и степени угрожавшей опасности и обстановке и равен вреду предотвращённому или больше него; ответственность — только при умышленном причинении.",
          "Разбор ситуаций: где самооборона законна, а где уже нет. Сравни учебные сюжеты с текстом [[32]]. Насильственное вторжение в жилище кодекс прямо называет среди случаев, когда защита не считается превышением. Когда нападающий уже убежал и опасности нет, «защищаться» больше не от чего — в учебниках это уже не оборона. Когда на толчок в очереди отвечают ударом ножом — это пример явного несоответствия защиты характеру посягательства. Реальные дела оценивает суд с учётом всех обстоятельств."
        ],
        x: [
          "Дана могла убежать от нападающего, но стала защищаться. [[32]] прямо говорит: возможность избежать посягательства или позвать на помощь не лишает права на оборону.",
          "Ночью в квартиру насильно вламывается человек. Насильственное вторжение в жилище — один из случаев, которые [[32]] прямо называет: защита от него не считается превышением пределов.",
          "Прохожие догнали человека, который только что вырвал сумку, и удержали его до приезда полиции. Учебные вопросы к [[33]]: можно ли было задержать его иначе и не причинён ли явно чрезмерный вред.",
          "Чтобы вынести ребёнка из горящего дома, сосед выбивает чужую дверь. Сломанная дверь — вред меньше предотвращённого (жизнь ребёнка): классический учебный пример [[34]].",
          "Мини-чек-лист для задач по [[32]]: 1) было ли общественно опасное посягательство; 2) продолжалось ли оно в момент защиты; 3) соответствовала ли защита его характеру и опасности; 4) не относится ли случай к тем, где превышения нет по закону."
        ],
        h: "Оборона — от посягательства, задержание — после него, крайняя необходимость — от опасности.",
        q: [
          ["Зависит ли право на необходимую оборону от возможности убежать или позвать на помощь ([[32]])?", ["Нет, не зависит", "Да, сначала нужно попытаться убежать", "Это право есть только у полицейских", "Это право есть только у взрослых"]],
          ["Кто вправе задерживать лицо, совершившее уголовное правонарушение ([[33]])?", ["Только полиция", "Специально уполномоченные лица, а также потерпевшие и другие граждане", "Только потерпевший", "Только суд"]],
          ["При крайней необходимости ([[34]]) пределы превышены, если причинённый вред…", ["меньше предотвращённого", "явно не соответствует опасности и равен предотвращённому или больше него", "любой по размеру", "причинён по неосторожности"]]
        ],
        g: {
          t: "Разложи признаки по нормам ст. 32–34", h: "Оборона — от посягательства, задержание — после него, крайняя необходимость — от опасности.",
          B: ["Необходимая оборона (ст. 32)", "Задержание (ст. 33)", "Крайняя необходимость (ст. 34)", "Превышение пределов или мер"],
          C: ["Защита от общественно опасного посягательства", "Право есть у всех, независимо от служебного положения", "Не зависит от возможности убежать или позвать на помощь", "Цель — доставить лицо органам власти", "Иными средствами задержать было невозможно", "Задерживать могут и потерпевшие, и другие граждане", "Опасность нельзя было устранить иными средствами", "Вред должен быть меньше предотвращённого", "Явно чрезмерный вред, не вызванный обстановкой", "Ответственность только при умышленном причинении вреда"]
        }
      },
      en: {
        t: "When causing harm is not a crime",
        p: [
          "Necessary defence ([[32]]): causing harm to an attacker is not a criminal offence when defending the person, dwelling, property, land and other rights of the defender or another person, or the lawful interests of society or the state, against a socially dangerous attack, provided the limits of necessary defence were not exceeded. Everyone has this right equally, regardless of professional or special training and official position, and regardless of whether the attack could have been avoided or help sought from others or the authorities.",
          "Exceeding the limits of necessary defence is an obvious mismatch between the defence and the character and degree of danger of the attack, causing the attacker obviously excessive harm not warranted by the situation. Liability arises only if such harm was caused intentionally. It is not an excess to defend against an attack on life; to repel an armed attack or violence dangerous to life, a direct threat of such violence, a forcible entry into a dwelling or premises, or arson; or to act when, due to the suddenness of the attack, the defender could not objectively assess its degree and nature ([[32]]).",
          "Harm during detention ([[33]]): it is not a criminal offence to cause harm to a person who committed a criminal offence while detaining them to hand them over to the authorities and prevent new offences, if there was no other way to detain them and the necessary measures were not exceeded. Specially authorised persons, as well as victims and other citizens, may detain. Exceeding the measures is an obvious mismatch with the danger of the offence and the circumstances, causing obviously excessive harm; liability arises only if the harm was intentional.",
          "Extreme necessity ([[34]]): causing harm to legally protected interests to eliminate a danger directly threatening the life, health, rights and lawful interests of that person or others, or the interests of society or the state, if the danger could not be eliminated by other means and the limits were not exceeded. The limits are exceeded when the harm obviously does not match the nature and degree of the danger and the circumstances and is equal to or greater than the harm prevented; liability arises only if the harm was intentional.",
          "Case analysis: where self-defence is lawful and where it is not. Compare textbook plots with the text of [[32]]. The Code expressly lists forcible entry into a dwelling among cases where defence is not an excess. Once the attacker has run away and there is no danger, there is nothing left to defend against — textbooks no longer treat this as defence. Answering a push in a queue with a knife is an example of an obvious mismatch between defence and attack. Real cases are assessed by a court taking all circumstances into account."
        ],
        x: [
          "Dana could have run from the attacker but defended herself. [[32]] states plainly: the possibility of avoiding the attack or calling for help does not take away the right of defence.",
          "At night someone forcibly breaks into a flat. Forcible entry into a dwelling is one of the cases [[32]] names expressly: defending against it is not an excess.",
          "Passers-by caught someone who had just snatched a bag and held him until the police arrived. Textbook questions under [[33]]: could he have been detained another way, and was obviously excessive harm caused?",
          "To carry a child out of a burning house, a neighbour breaks someone else's door. A broken door is less harm than the harm prevented (a child's life): a classic textbook example of [[34]].",
          "Mini-checklist for problems under [[32]]: 1) was there a socially dangerous attack; 2) was it still ongoing at the moment of defence; 3) did the defence match its character and danger; 4) is it one of the cases where the law says there is no excess."
        ],
        h: "Defence — against an attack, detention — after it, extreme necessity — against a danger.",
        q: [
          ["Does the right of necessary defence depend on being able to run or call for help ([[32]])?", ["No, it does not", "Yes, you must first try to run", "Only police officers have this right", "Only adults have this right"]],
          ["Who may detain a person who committed a criminal offence ([[33]])?", ["Only the police", "Specially authorised persons, as well as victims and other citizens", "Only the victim", "Only a court"]],
          ["In extreme necessity ([[34]]) the limits are exceeded if the harm caused…", ["is less than the harm prevented", "obviously does not match the danger and equals or exceeds the harm prevented", "is of any size", "was caused through carelessness"]]
        ],
        g: {
          t: "Sort the features under Arts. 32–34", h: "Defence — against an attack, detention — after it, extreme necessity — against a danger.",
          B: ["Necessary defence (Art. 32)", "Detention (Art. 33)", "Extreme necessity (Art. 34)", "Exceeding limits or measures"],
          C: ["Defence against a socially dangerous attack", "Everyone has the right, regardless of official position", "Does not depend on being able to run or call for help", "The aim is to hand the person over to the authorities", "There was no other way to detain", "Victims and other citizens may also detain", "The danger could not be eliminated by other means", "The harm must be less than the harm prevented", "Obviously excessive harm not warranted by the situation", "Liability only if the harm was intentional"]
        }
      },
      kk: {
        t: "Зиян келтіру қашан қылмыс болып саналмайды",
        p: [
          "Қажетті қорғаныс ([[32|32-бап]]): қорғанушының немесе басқа адамның жеке басын, тұрғын үйін, меншігін, жер учаскесін және басқа да құқықтарын, қоғамның немесе мемлекеттің заңмен қорғалатын мүдделерін қоғамдық қауіпті қол сұғушылықтан қорғау кезінде қол сұғушыға зиян келтіру, егер қажетті қорғаныс шегінен асып кетуге жол берілмесе, қылмыстық құқық бұзушылық болып табылмайды. Бұл құқық кәсіптік немесе өзге де арнайы даярлығына және қызметтік жағдайына қарамастан, сондай-ақ қол сұғушылықтан құтылу не басқа адамдарға немесе билік органдарына көмек сұрап жүгіну мүмкіндігіне қарамастан барлығына бірдей тиесілі.",
          "Қажетті қорғаныс шегінен асып кету — қорғаныстың қол сұғушылықтың сипаты мен қоғамдық қауіптілік дәрежесіне көрінеу сәйкес келмеуі, соның салдарынан қол сұғушыға жағдай талап етпеген көрінеу шамадан тыс зиян келтіріледі. Жауаптылық мұндай зиян қасақана келтірілген жағдайда ғана туындайды. Шектен асу болып табылмайды: өмірге қол сұғушылықтан қорғану; қарулы шабуылды немесе өмірге қауіпті зорлық-зомбылықты, мұндай зорлық-зомбылықтың тікелей қатерін, тұрғын үйге немесе үй-жайға күшпен басып кіруді, өртеуді тойтару; қол сұғушылықтың кенеттен болуына байланысты қорғанушы оның дәрежесі мен сипатын объективті бағалай алмаған жағдайлар ([[32|32-бап]]).",
          "Ұстау кезінде зиян келтіру ([[33|33-бап]]): қылмыстық құқық бұзушылық жасаған адамды билік органдарына жеткізу және жаңа құқық бұзушылықтардың жолын кесу үшін ұстау кезінде оған зиян келтіру, егер оны өзге құралдармен ұстау мүмкін болмаса және қажетті шаралардан асып кетуге жол берілмесе, қылмыстық құқық бұзушылық болып табылмайды. Арнайы уәкілетті адамдар, сондай-ақ жәбірленушілер мен басқа да азаматтар ұстауға құқылы. Шаралардан асып кету — құқық бұзушылықтың қауіптілігіне және ұстау жағдайына көрінеу сәйкес келмеу, көрінеу шамадан тыс зиян келтіру; жауаптылық — тек қасақана келтірілген кезде.",
          "Аса қажеттілік ([[34|34-бап]]): осы адамның немесе басқа адамдардың өміріне, денсаулығына, құқықтары мен заңды мүдделеріне, қоғамның немесе мемлекеттің мүдделеріне тікелей төнген қауіпті жою үшін заңмен қорғалатын мүдделерге зиян келтіру, егер бұл қауіпті өзге құралдармен жою мүмкін болмаса және шектен асуға жол берілмесе. Келтірілген зиян төнген қауіптің сипаты мен дәрежесіне және жағдайға көрінеу сәйкес келмесе және болдырылмаған зиянға тең немесе одан көп болса, шектен асқан болып саналады; жауаптылық — тек қасақана келтірілген кезде.",
          "Жағдайларды талдау: өзін-өзі қорғау қай жерде заңды, қай жерде енді заңды емес. Оқу сюжеттерін [[32|32-баптың]] мәтінімен салыстыр. Тұрғын үйге күшпен басып кіруді кодекс қорғаныс шектен асу болып саналмайтын жағдайлардың қатарында тікелей атайды. Шабуылдаушы қашып кетіп, қауіп жойылғанда, «қорғанатын» ештеңе қалмайды — оқулықтарда бұл енді қорғаныс емес. Кезектегі итеріп жіберуге пышақпен жауап беру — қорғаныстың қол сұғушылық сипатына көрінеу сәйкес келмеуінің мысалы. Нақты істерді сот барлық мән-жайды ескере отырып бағалайды."
        ],
        x: [
          "Дана шабуылдаушыдан қашып кете алатын еді, бірақ қорғана бастады. [[32|32-бап]] тікелей айтады: қол сұғушылықтан құтылу немесе көмекке шақыру мүмкіндігі қорғаныс құқығынан айырмайды.",
          "Түнде пәтерге біреу күшпен басып кіреді. Тұрғын үйге күшпен басып кіру — [[32|32-бап]] тікелей атайтын жағдайлардың бірі: одан қорғану шектен асу болып саналмайды.",
          "Жолаушылар жаңа ғана сөмкені жұлып алған адамды қуып жетіп, полиция келгенше ұстап тұрды. [[33|33-бап]] бойынша оқу сұрақтары: оны басқаша ұстауға болар ма еді және көрінеу шамадан тыс зиян келтірілген жоқ па.",
          "Жанып жатқан үйден баланы алып шығу үшін көрші бөтен есікті сындырады. Сынған есік — болдырылмаған зияннан (баланың өмірі) аз зиян: [[34|34-баптың]] классикалық оқу мысалы.",
          "[[32|32-бап]] бойынша есептерге шағын тексеру тізімі: 1) қоғамдық қауіпті қол сұғушылық болды ма; 2) ол қорғану сәтінде жалғасып жатты ма; 3) қорғаныс оның сипаты мен қауіптілігіне сәйкес келді ме; 4) бұл заң бойынша шектен асу болмайтын жағдайларға жата ма."
        ],
        h: "Қорғаныс — қол сұғушылықтан, ұстау — одан кейін, аса қажеттілік — қауіптен.",
        q: [
          ["Қажетті қорғаныс құқығы қашып кету немесе көмекке шақыру мүмкіндігіне байланысты ма ([[32|32-бап]])?", ["Жоқ, байланысты емес", "Иә, алдымен қашуға тырысу керек", "Бұл құқық тек полицейлерде бар", "Бұл құқық тек ересектерде бар"]],
          ["Қылмыстық құқық бұзушылық жасаған адамды кім ұстауға құқылы ([[33|33-бап]])?", ["Тек полиция", "Арнайы уәкілетті адамдар, сондай-ақ жәбірленушілер мен басқа азаматтар", "Тек жәбірленуші", "Тек сот"]],
          ["Аса қажеттілік кезінде ([[34|34-бап]]) келтірілген зиян … болса, шектен асқан болып саналады", ["болдырылмаған зияннан аз", "қауіпке көрінеу сәйкес келмесе және болдырылмаған зиянға тең немесе одан көп", "кез келген көлемде", "абайсызда келтірілген"]]
        ],
        g: {
          t: "Белгілерді 32–34-баптар бойынша бөл", h: "Қорғаныс — қол сұғушылықтан, ұстау — одан кейін, аса қажеттілік — қауіптен.",
          B: ["Қажетті қорғаныс (32-бап)", "Ұстау (33-бап)", "Аса қажеттілік (34-бап)", "Шектен немесе шаралардан асу"],
          C: ["Қоғамдық қауіпті қол сұғушылықтан қорғау", "Құқық қызметтік жағдайына қарамастан барлығында бар", "Қашу немесе көмекке шақыру мүмкіндігіне байланысты емес", "Мақсат — адамды билік органдарына жеткізу", "Өзге құралдармен ұстау мүмкін болмады", "Жәбірленушілер де, басқа азаматтар да ұстай алады", "Қауіпті өзге құралдармен жою мүмкін болмады", "Зиян болдырылмаған зияннан аз болуы керек", "Жағдай талап етпеген көрінеу шамадан тыс зиян", "Жауаптылық тек зиян қасақана келтірілгенде"]
        }
      }
    },
    {
      qa: [0, 2, 0], gb: [0, 0, 0, 1, 1, 1, 2, 2, 2],
      ru: {
        t: "Наказание и освобождение от ответственности",
        p: [
          "Наказание ([[39]]) — мера государственного принуждения, назначаемая по приговору суда лицу, признанному виновным в совершении уголовного правонарушения; оно лишает или ограничивает его права и свободы. Цели наказания: восстановление социальной справедливости, исправление осуждённого и предупреждение совершения новых уголовных правонарушений как осуждённым, так и другими лицами. Наказание не имеет целью причинение физических страданий или унижение человеческого достоинства.",
          "Виды наказаний ([[40]]). За уголовные проступки основные наказания: штраф, исправительные работы, общественные работы, арест, выдворение иностранца или лица без гражданства. За преступления основные: штраф, исправительные работы, общественные работы, ограничение свободы, лишение свободы. Дополнительные наказания: конфискация имущества; лишение специального, воинского или почётного звания, классного чина, дипломатического ранга, квалификационного класса и государственных наград; лишение права занимать определённую должность или заниматься определённой деятельностью; лишение гражданства РК; выдворение иностранца.",
          "Штраф ([[41]]) назначается в месячных расчётных показателях (МРП) или в размере, кратном, например, сумме взятки: за проступки — от 20 до 200 МРП, за преступления — от 200 до 10 000 МРП. Исправительные работы ([[42]]): из заработка удерживается от 10 до 50 % в фонд компенсации потерпевшим. Общественные работы ([[43]]): за проступки — от 20 до 200 часов, за преступления небольшой и средней тяжести — от 200 до 1 200 часов, не более 4 часов в день.",
          "Ограничение свободы ([[44]]) — от 6 месяцев до 7 лет: пробационный контроль и принудительный труд по 100 часов в год, по месту жительства, без изоляции от общества. Лишение свободы ([[46]]) — от 6 месяцев до 15 лет; за особо тяжкие преступления — до 20 лет или пожизненно; за преступления, совершённые по неосторожности, — не более 10 лет.",
          "Смягчающие обстоятельства ([[53]]) — например: совершение впервые преступления небольшой или средней тяжести вследствие случайного стечения обстоятельств, несовершеннолетие, беременность, наличие малолетних детей, помощь потерпевшему сразу после правонарушения, добровольное возмещение ущерба, чистосердечное раскаяние, явка с повинной, активное способствование раскрытию. Отягчающие ([[54]]) — например: неоднократность и рецидив, тяжкие последствия, совершение группой, особо активная роль, привлечение лиц, не подлежащих ответственности, мотив ненависти или вражды, мести, сокрытия другого правонарушения.",
          "Освобождение от уголовной ответственности. Деятельное раскаяние ([[65]]): может быть освобождено лицо, совершившее уголовный проступок или впервые преступление, с учётом явки с повинной, способствования раскрытию и возмещения вреда; ч. 2 статьи перечисляет исключения. Примирение ([[68]]): лицо, совершившее уголовный проступок или преступление небольшой или средней тяжести, не повлёкшее смерть, освобождается, если примирилось с потерпевшим (в том числе в порядке медиации) и загладило вред; исключения перечислены в ч. 4.",
          "Истечение срока давности ([[71]]): лицо освобождается от ответственности, если со дня совершения прошло: по уголовному проступку — 1 год, по преступлению небольшой тяжести — 2 года, средней тяжести — 5 лет, тяжкому — 10 лет, особо тяжкому — 15 лет. Срок считается со дня совершения до вступления приговора в законную силу. К ряду преступлений давность не применяется (ч. 6), например к террористическим и экстремистским преступлениям и пыткам.",
          "Несовершеннолетними ([[80]]) признаются лица, которым ко времени совершения уголовного правонарушения исполнилось 14, но не исполнилось 18 лет. К ним может быть применено наказание или принудительные меры воспитательного воздействия. Виды наказаний для несовершеннолетних и их пределы перечислены в [[81]]: например, лишение свободы для них по общему правилу не может превышать 10 лет."
        ],
        x: [
          "Три цели — три вопроса: восстановлена ли справедливость? исправится ли человек? удержит ли наказание его и других от новых правонарушений?",
          "Запомни разделение: арест — только за проступки; ограничение свободы и лишение свободы — только за преступления; штраф, исправительные и общественные работы — и там, и там.",
          "Почему штраф в МРП, а не в тенге? Размер МРП в тенге ежегодно устанавливается законом о республиканском бюджете, поэтому сумма штрафа «следует» за ним.",
          "Разница в одной детали: при ограничении свободы человек живёт дома под пробационным контролем, при лишении свободы — изолирован от общества.",
          "Игра «весы»: на одну чашу — смягчающие ([[53]]), на другую — отягчающие ([[54]]). Суд учитывает обе стороны при назначении наказания.",
          "Сравни две нормы: при деятельном раскаянии ([[65]]) главное — поведение самого лица после деяния; при примирении ([[68]]) — договорённость с потерпевшим и заглаженный вред.",
          "Таблица давности: 1 → 2 → 5 → 10 → 15 лет. Чем тяжелее категория (вспомни [[11]] из урока 1), тем дольше срок.",
          "Свяжи с уроком 1: с какого возраста отвечают — решает [[15]], а особые правила раздела о несовершеннолетних действуют до 18 лет."
        ],
        h: "Арест — только проступки; давность 1–2–5–10–15; несовершеннолетний — от 14 до 18.",
        q: [
          ["Какая из целей наказания названа в [[39]]?", ["Восстановление социальной справедливости", "Причинение физических страданий", "Унижение человеческого достоинства", "Возмещение судебных расходов"]],
          ["Срок давности для преступления средней тяжести по ч. 1 [[71]]…", ["1 год", "2 года", "5 лет", "15 лет"]],
          ["Кто признаётся несовершеннолетним по [[80]]?", ["Лицо от 14 до 18 лет", "Лицо до 16 лет", "Лицо от 16 до 21 года", "Лицо до 14 лет"]]
        ],
        g: {
          t: "Смягчает, отягчает или освобождает?", h: "Ст. 53 — смягчающие, ст. 54 — отягчающие, ст. 65, 68, 71 — освобождение.",
          B: ["Смягчающее (ст. 53)", "Отягчающее (ст. 54)", "Освобождение от ответственности"],
          C: ["Несовершеннолетие виновного", "Беременность", "Явка с повинной", "Совершение группой лиц", "Тяжкие последствия", "Мотив мести", "Деятельное раскаяние (ст. 65)", "Примирение с потерпевшим (ст. 68)", "Истечение срока давности (ст. 71)"]
        }
      },
      en: {
        t: "Punishment and release from liability",
        p: [
          "Punishment ([[39]]) is a measure of state coercion imposed by a court verdict on a person found guilty of a criminal offence; it deprives or restricts that person's rights and freedoms. Its purposes are restoring social justice, correcting the convicted person, and preventing new criminal offences both by the convicted person and by others. Punishment does not aim to cause physical suffering or to humiliate human dignity.",
          "Types of punishment ([[40]]). Main punishments for criminal misdemeanours: fine, corrective labour, community works, arrest, expulsion of a foreigner or stateless person. Main punishments for crimes: fine, corrective labour, community works, restriction of freedom, deprivation of liberty. Additional punishments: confiscation of property; deprivation of special, military or honorary titles, class ranks, diplomatic ranks, qualification classes and state awards; deprivation of the right to hold certain positions or engage in certain activities; deprivation of Kazakh citizenship; expulsion of a foreigner.",
          "A fine ([[41]]) is set in monthly calculation indices (MCI) or as a multiple of, for example, a bribe: for misdemeanours 20 to 200 MCI, for crimes 200 to 10,000 MCI. Corrective labour ([[42]]): 10 to 50% of wages is withheld for the victims' compensation fund. Community works ([[43]]): for misdemeanours 20 to 200 hours, for crimes of minor and medium gravity 200 to 1,200 hours, no more than 4 hours a day.",
          "Restriction of freedom ([[44]]) lasts 6 months to 7 years: probation supervision and compulsory labour of 100 hours a year, at the place of residence, without isolation from society. Deprivation of liberty ([[46]]) lasts 6 months to 15 years; for especially grave crimes up to 20 years or life; for careless crimes no more than 10 years.",
          "Mitigating circumstances ([[53]]), for example: a first minor or medium crime committed through a chance combination of circumstances, being a minor, pregnancy, having young children, helping the victim right after the offence, voluntary compensation, sincere repentance, turning oneself in, actively helping to solve the crime. Aggravating ones ([[54]]), for example: repeated offences and recidivism, grave consequences, commission by a group, a particularly active role, involving persons not subject to liability, a motive of hatred or enmity, revenge, or concealing another offence.",
          "Release from criminal liability. Active repentance ([[65]]): a person who committed a criminal misdemeanour or a first crime may be released, taking into account turning oneself in, helping solve the case and making good the harm; part 2 lists exceptions. Reconciliation ([[68]]): a person who committed a criminal misdemeanour or a crime of minor or medium gravity that did not cause death is released if they reconciled with the victim (including through mediation) and made good the harm; exceptions are listed in part 4.",
          "Expiry of the limitation period ([[71]]): a person is released if, since the act, there have passed: for a criminal misdemeanour 1 year, a minor crime 2 years, a medium crime 5 years, a grave crime 10 years, an especially grave crime 15 years. The period runs from the day of the act until the verdict enters into force. Limitation does not apply to certain crimes (part 6), such as terrorist and extremist crimes and torture.",
          "Minors ([[80]]) are persons who were at least 14 but under 18 at the time of the offence. They may receive punishment or compulsory educational measures. The types of punishment for minors and their limits are listed in [[81]]: for example, deprivation of liberty for them may not, as a general rule, exceed 10 years."
        ],
        x: [
          "Three purposes — three questions: is justice restored? will the person change? will the punishment deter them and others from new offences?",
          "Remember the split: arrest — misdemeanours only; restriction and deprivation of liberty — crimes only; fines, corrective and community works — both.",
          "Why is a fine set in MCI rather than tenge? The MCI value in tenge is set each year by the national budget law, so the fine 'follows' it.",
          "One detail makes the difference: under restriction of freedom the person lives at home under probation supervision; under deprivation of liberty they are isolated from society.",
          "The 'scales' game: mitigating circumstances ([[53]]) on one side, aggravating ones ([[54]]) on the other. The court weighs both when sentencing.",
          "Compare two rules: in active repentance ([[65]]) the key is the person's own conduct after the act; in reconciliation ([[68]]) it is the agreement with the victim and the harm made good.",
          "The limitation table: 1 → 2 → 5 → 10 → 15 years. The graver the category (recall [[11]] from lesson 1), the longer the period.",
          "Link to lesson 1: [[15]] decides from what age people are liable, while the special rules for minors apply up to 18."
        ],
        h: "Arrest — misdemeanours only; limitation 1–2–5–10–15; a minor is 14 to 18.",
        q: [
          ["Which purpose of punishment is named in [[39]]?", ["Restoring social justice", "Causing physical suffering", "Humiliating human dignity", "Recovering court costs"]],
          ["The limitation period for a crime of medium gravity under [[71]] part 1 is…", ["1 year", "2 years", "5 years", "15 years"]],
          ["Who is a minor under [[80]]?", ["A person aged 14 to 18", "A person under 16", "A person aged 16 to 21", "A person under 14"]]
        ],
        g: {
          t: "Mitigates, aggravates or releases?", h: "Art. 53 — mitigating, Art. 54 — aggravating, Arts. 65, 68, 71 — release.",
          B: ["Mitigating (Art. 53)", "Aggravating (Art. 54)", "Release from liability"],
          C: ["The offender is a minor", "Pregnancy", "Turning oneself in", "Commission by a group", "Grave consequences", "Motive of revenge", "Active repentance (Art. 65)", "Reconciliation with the victim (Art. 68)", "Expiry of the limitation period (Art. 71)"]
        }
      },
      kk: {
        t: "Жаза және жауаптылықтан босату",
        p: [
          "Жаза ([[39|39-бап]]) — қылмыстық құқық бұзушылық жасауға кінәлі деп танылған адамға соттың үкімі бойынша тағайындалатын мемлекеттік мәжбүрлеу шарасы; ол адамның құқықтары мен бостандықтарынан айырады немесе оларды шектейді. Жазаның мақсаттары: әлеуметтік әділеттілікті қалпына келтіру, сотталғанды түзеу, сотталғанның да, басқа адамдардың да жаңа қылмыстық құқық бұзушылықтар жасауының алдын алу. Жаза дене азабын тартқызуды немесе адамның қадір-қасиетін қорлауды мақсат етпейді.",
          "Жаза түрлері ([[40|40-бап]]). Қылмыстық теріс қылықтар үшін негізгі жазалар: айыппұл, түзеу жұмыстары, қоғамдық жұмыстар, қамаққа алу, шетелдікті немесе азаматтығы жоқ адамды шығарып жіберу. Қылмыстар үшін негізгі жазалар: айыппұл, түзеу жұмыстары, қоғамдық жұмыстар, бас бостандығын шектеу, бас бостандығынан айыру. Қосымша жазалар: мүлікті тәркілеу; арнаулы, әскери немесе құрметті атағынан, сыныптық шенінен, дипломатиялық дәрежесінен, біліктілік сыныбынан және мемлекеттік наградаларынан айыру; белгілі бір лауазымды атқару немесе белгілі бір қызметпен айналысу құқығынан айыру; ҚР азаматтығынан айыру; шетелдікті шығарып жіберу.",
          "Айыппұл ([[41|41-бап]]) айлық есептік көрсеткішпен (АЕК) немесе, мысалы, пара сомасына еселенген мөлшерде тағайындалады: теріс қылықтар үшін — 20-дан 200 АЕК-ке дейін, қылмыстар үшін — 200-ден 10 000 АЕК-ке дейін. Түзеу жұмыстары ([[42|42-бап]]): жалақыдан 10-нан 50 %-ға дейін жәбірленушілерге өтемақы қорына ұсталады. Қоғамдық жұмыстар ([[43|43-бап]]): теріс қылықтар үшін — 20-дан 200 сағатқа дейін, онша ауыр емес және ауырлығы орташа қылмыстар үшін — 200-ден 1 200 сағатқа дейін, күніне 4 сағаттан аспайды.",
          "Бас бостандығын шектеу ([[44|44-бап]]) — 6 айдан 7 жылға дейін: пробациялық бақылау және жылына 100 сағат мәжбүрлі еңбек, тұрғылықты жері бойынша, қоғамнан оқшауламай. Бас бостандығынан айыру ([[46|46-бап]]) — 6 айдан 15 жылға дейін; аса ауыр қылмыстар үшін — 20 жылға дейін немесе өмір бойы; абайсызда жасалған қылмыстар үшін — 10 жылдан аспайды.",
          "Жеңілдететін мән-жайлар ([[53|53-бап]]), мысалы: онша ауыр емес немесе ауырлығы орташа қылмысты кездейсоқ мән-жайлардың тоғысуы салдарынан алғаш рет жасау, кәмелетке толмағандық, жүктілік, жас балаларының болуы, құқық бұзушылықтан кейін бірден жәбірленушіге көмек көрсету, залалды өз еркімен өтеу, шын жүректен өкіну, кінәсін мойындап келу, ашуға белсенді жәрдемдесу. Ауырлататын ([[54|54-бап]]), мысалы: бірнеше рет жасау және қылмыстардың қайталануы, ауыр зардаптар, топ болып жасау, ерекше белсенді рөл, жауаптылыққа жатпайтын адамдарды тарту, жек көрушілік немесе араздық, кек алу, басқа құқық бұзушылықты жасыру ниеті.",
          "Қылмыстық жауаптылықтан босату. Белсенді өкіну ([[65|65-бап]]): қылмыстық теріс қылық немесе алғаш рет қылмыс жасаған адам кінәсін мойындап келуін, ашуға жәрдемдесуін және зиянды өтеуін ескере отырып босатылуы мүмкін; баптың 2-бөлігі ерекшеліктерді атайды. Татуласу ([[68|68-бап]]): қылмыстық теріс қылық немесе қаза болуға әкеп соқпаған онша ауыр емес не ауырлығы орташа қылмыс жасаған адам жәбірленушімен татуласса (оның ішінде медиация тәртібімен) және зиянды өтесе, босатылады; ерекшеліктер 4-бөлікте көрсетілген.",
          "Ескіру мерзімінің өтуі ([[71|71-бап]]): іс-әрекет жасалған күннен бастап мына мерзім өтсе, адам жауаптылықтан босатылады: қылмыстық теріс қылық — 1 жыл, онша ауыр емес қылмыс — 2 жыл, ауырлығы орташа — 5 жыл, ауыр — 10 жыл, аса ауыр — 15 жыл. Мерзім іс-әрекет жасалған күннен бастап үкім заңды күшіне енгенге дейін есептеледі. Бірқатар қылмыстарға ескіру қолданылмайды (6-бөлік), мысалы террористік және экстремистік қылмыстарға және азаптауға.",
          "Кәмелетке толмағандар ([[80|80-бап]]) — қылмыстық құқық бұзушылық жасаған кезге қарай 14 жасқа толған, бірақ 18 жасқа толмаған адамдар. Оларға жаза немесе тәрбиелік ықпал етудің мәжбүрлеу шаралары қолданылуы мүмкін. Кәмелетке толмағандарға арналған жаза түрлері мен олардың шектері [[81|81-бапта]] көрсетілген: мысалы, олар үшін бас бостандығынан айыру жалпы ереже бойынша 10 жылдан аспайды."
        ],
        x: [
          "Үш мақсат — үш сұрақ: әділеттілік қалпына келді ме? адам түзеле ме? жаза оны және басқаларды жаңа құқық бұзушылықтан тежей ме?",
          "Бөлуді есте сақта: қамаққа алу — тек теріс қылықтар үшін; бас бостандығын шектеу және одан айыру — тек қылмыстар үшін; айыппұл, түзеу және қоғамдық жұмыстар — екеуі үшін де.",
          "Неге айыппұл теңгемен емес, АЕК-пен? АЕК-тің теңгедегі мөлшерін жыл сайын республикалық бюджет туралы заң белгілейді, сондықтан айыппұл сомасы соған «ілеседі».",
          "Айырмашылық бір бөлшекте: бас бостандығын шектегенде адам үйінде пробациялық бақылаумен тұрады, бас бостандығынан айырғанда — қоғамнан оқшауланады.",
          "«Таразы» ойыны: бір табаққа — жеңілдететін ([[53|53-бап]]), екіншісіне — ауырлататын ([[54|54-бап]]) мән-жайлар. Сот жаза тағайындағанда екі жағын да ескереді.",
          "Екі норманы салыстыр: белсенді өкінуде ([[65|65-бап]]) басты нәрсе — адамның іс-әрекеттен кейінгі өз мінез-құлқы; татуласуда ([[68|68-бап]]) — жәбірленушімен келісім және өтелген зиян.",
          "Ескіру кестесі: 1 → 2 → 5 → 10 → 15 жыл. Санат неғұрлым ауыр болса (1-сабақтағы [[11|11-бапты]] еске түсір), мерзім соғұрлым ұзақ.",
          "1-сабақпен байланыстыр: қай жастан жауап беретінін [[15|15-бап]] шешеді, ал кәмелетке толмағандар туралы бөлімнің ерекше ережелері 18 жасқа дейін қолданылады."
        ],
        h: "Қамаққа алу — тек теріс қылықтар; ескіру 1–2–5–10–15; кәмелетке толмаған — 14-тен 18-ге дейін.",
        q: [
          ["[[39|39-бапта]] жазаның қай мақсаты аталған?", ["Әлеуметтік әділеттілікті қалпына келтіру", "Дене азабын тартқызу", "Адамның қадір-қасиетін қорлау", "Сот шығындарын өтеу"]],
          ["[[71|71-баптың]] 1-бөлігі бойынша ауырлығы орташа қылмыстың ескіру мерзімі…", ["1 жыл", "2 жыл", "5 жыл", "15 жыл"]],
          ["[[80|80-бап]] бойынша кім кәмелетке толмаған деп танылады?", ["14-тен 18 жасқа дейінгі адам", "16 жасқа дейінгі адам", "16-дан 21 жасқа дейінгі адам", "14 жасқа дейінгі адам"]]
        ],
        g: {
          t: "Жеңілдетеді, ауырлатады ма, әлде босатады ма?", h: "53-бап — жеңілдететін, 54-бап — ауырлататын, 65, 68, 71-баптар — босату.",
          B: ["Жеңілдететін (53-бап)", "Ауырлататын (54-бап)", "Жауаптылықтан босату"],
          C: ["Кінәлінің кәмелетке толмауы", "Жүктілік", "Кінәсін мойындап келу", "Топ болып жасау", "Ауыр зардаптар", "Кек алу ниеті", "Белсенді өкіну (65-бап)", "Жәбірленушімен татуласу (68-бап)", "Ескіру мерзімінің өтуі (71-бап)"]
        }
      }
    },
    {
      qa: [0, 0, 2], gb: [0, 0, 1, 2, 3, 3, 4, 4, 5, 5],
      ru: {
        t: "Преступления против личности",
        p: [
          "Убийство ([[99]]) — противоправное умышленное причинение смерти другому человеку. По ч. 1 оно наказывается лишением свободы от 8 до 15 лет. Ответственность за убийство наступает с 14 лет — оно входит в перечень ч. 2 [[15]].",
          "Умышленное причинение вреда здоровью делится по тяжести вреда. Тяжкий вред ([[106]]): по ч. 1 — лишение свободы от 3 до 8 лет. Вред средней тяжести ([[107]]): по ч. 1 — штраф до 1 000 МРП, исправительные работы, общественные работы до 600 часов или лишение свободы до 2 лет. Лёгкий вред ([[108-1]]): штраф до 200 МРП, исправительные работы, общественные работы до 200 часов или арест до 50 суток.",
          "Побои ([[109-1]]) — нанесение побоев или совершение иных насильственных действий, причинивших физическую боль, но не повлёкших лёгкого вреда здоровью. Наказание: штраф до 80 МРП, исправительные работы, общественные работы до 80 часов или арест до 25 суток.",
          "Угроза ([[115]]) — угроза убийством, причинением тяжкого вреда здоровью, иным тяжким насилием или уничтожением имущества путём поджога, взрыва либо иным общеопасным способом, если имелись основания опасаться осуществления этой угрозы.",
          "[[147]] охраняет частную жизнь и персональные данные. Ч. 1 — неисполнение лицом, обязанным принимать меры по защите персональных данных, этих мер, если это причинило существенный вред. Ч. 2 — незаконный сбор сведений о частной жизни, составляющих личную или семейную тайну, без согласия человека. Ч. 4 — их распространение без согласия. Ч. 5 — распространение публично, в том числе в СМИ, сетях связи и на онлайн-платформах.",
          "Вовлечение несовершеннолетнего в совершение уголовных правонарушений ([[132]]) совершает лицо, достигшее 18 лет: по ч. 1 — лишение свободы от 3 до 6 лет. Строже наказывается вовлечение родителем, педагогом или иным лицом, обязанным воспитывать несовершеннолетнего, а также через сети телекоммуникаций и интернет (ч. 2), с насилием или угрозой (ч. 3), в тяжкие и особо тяжкие преступления (ч. 4), в деятельность преступной группы (ч. 5)."
        ],
        x: [
          "Свяжи с уроком 1: максимум по ч. 1 [[99]] — 15 лет, это больше 12, значит, по [[11]] это особо тяжкое преступление.",
          "Лестница вреда: чем тяжелее вред, тем строже санкция — [[108-1]] до ареста на 50 суток, [[107]] до 2 лет, [[106]] от 3 до 8 лет.",
          "Граница между [[109-1]] и [[108-1]] — в результате: только физическая боль — это побои; если наступил лёгкий вред здоровью — уже другая статья.",
          "Ключевые слова [[115]] — «основания опасаться». В учебных задачах смотрят не только на слова, но и на обстановку: кто угрожает, как и в какой ситуации.",
          "Переслать в общий чат чужие личные фото или переписку без согласия — учебная модель «распространения» по ч. 4–5 [[147]]. Перед тем как делиться чужими данными — спроси разрешения.",
          "Обрати внимание: интернет прямо назван в ч. 2 [[132]] — вовлечение подростка через сети наказывается строже, чем по ч. 1."
        ],
        h: "Боль без вреда здоровью — побои; «основания опасаться» — угроза; вовлекает только взрослый (18+).",
        q: [
          ["Как [[99]] определяет убийство?", ["Противоправное умышленное причинение смерти другому человеку", "Любое причинение смерти, в том числе невиновное", "Причинение тяжкого вреда здоровью", "Угроза убийством"]],
          ["Чем побои ([[109-1]]) отличаются от лёгкого вреда здоровью ([[108-1]])?", ["Побои причиняют физическую боль, но не лёгкий вред здоровью", "Побои всегда опаснее", "Это одно и то же", "Побои бывают только словесными"]],
          ["С какого возраста лицо отвечает за вовлечение несовершеннолетнего по ч. 1 [[132]]?", ["С 14 лет", "С 16 лет", "С 18 лет", "С 21 года"]]
        ],
        g: {
          t: "Найди статью по признакам", h: "Вспоминай ключевые слова: смерть, тяжесть вреда, боль, «основания опасаться», 18 лет, персональные данные.",
          B: ["Ст. 99 Убийство", "Ст. 106–108-1 Вред здоровью", "Ст. 109-1 Побои", "Ст. 115 Угроза", "Ст. 132 Вовлечение", "Ст. 147 Частная жизнь"],
          C: ["Умышленное причинение смерти другому человеку", "По ч. 1 — от 8 до 15 лет лишения свободы", "Чем тяжелее вред, тем строже санкция", "Физическая боль без лёгкого вреда здоровью", "Нужны основания опасаться осуществления", "Угроза уничтожить имущество поджогом или взрывом", "Вовлекает лицо, достигшее 18 лет", "Через интернет — квалифицированный состав", "Сбор сведений о личной или семейной тайне без согласия", "Распространение на онлайн-платформе"]
        }
      },
      en: {
        t: "Crimes against the person",
        p: [
          "Murder ([[99]]) is the unlawful intentional causing of death to another person. Under part 1 it is punishable by 8 to 15 years of imprisonment. Liability for murder starts at 14 — it is on the list in [[15]] part 2.",
          "Intentional harm to health is graded by severity. Grave harm ([[106]]): under part 1, 3 to 8 years of imprisonment. Medium harm ([[107]]): under part 1, a fine of up to 1,000 MCI, corrective labour, community works of up to 600 hours or imprisonment of up to 2 years. Light harm ([[108-1]]): a fine of up to 200 MCI, corrective labour, community works of up to 200 hours or arrest of up to 50 days.",
          "Battery ([[109-1]]) is beating or other violent acts that caused physical pain but not light harm to health. Punishment: a fine of up to 80 MCI, corrective labour, community works of up to 80 hours or arrest of up to 25 days.",
          "Threat ([[115]]) is a threat of murder, grave harm to health, other grave violence, or destruction of property by arson, explosion or another generally dangerous method, where there were grounds to fear the threat would be carried out.",
          "[[147]] protects private life and personal data. Part 1: failure by a person obliged to protect personal data to take those measures, causing significant harm. Part 2: unlawful collection, without consent, of information about private life constituting a personal or family secret. Part 4: spreading it without consent. Part 5: spreading it publicly, including in the media, communication networks and online platforms.",
          "Involving a minor in criminal offences ([[132]]) is committed by a person aged 18 or over: under part 1, 3 to 6 years of imprisonment. Stricter penalties apply to involvement by a parent, teacher or other person responsible for the minor's upbringing, and via telecommunications networks and the internet (part 2), with violence or threats (part 3), in grave and especially grave crimes (part 4), in a criminal group's activity (part 5)."
        ],
        x: [
          "Link to lesson 1: the maximum under [[99]] part 1 is 15 years, more than 12, so under [[11]] it is an especially grave crime.",
          "The harm ladder: the graver the harm, the stricter the sanction — [[108-1]] up to 50 days' arrest, [[107]] up to 2 years, [[106]] 3 to 8 years.",
          "The line between [[109-1]] and [[108-1]] is the result: physical pain only is battery; if light harm to health occurred, it is another article.",
          "The key words of [[115]] are 'grounds to fear'. In textbook problems you look not only at the words but at the setting: who threatens, how and in what situation.",
          "Forwarding someone's private photos or messages to a group chat without consent is the textbook model of 'spreading' under [[147]] parts 4–5. Before sharing other people's data, ask permission.",
          "Note: the internet is named directly in [[132]] part 2 — involving a teenager via networks is punished more strictly than under part 1."
        ],
        h: "Pain without harm to health — battery; 'grounds to fear' — threat; only an adult (18+) involves.",
        q: [
          ["How does [[99]] define murder?", ["The unlawful intentional causing of death to another person", "Any causing of death, even without fault", "Causing grave harm to health", "A threat of murder"]],
          ["How does battery ([[109-1]]) differ from light harm to health ([[108-1]])?", ["Battery causes physical pain but not light harm to health", "Battery is always more dangerous", "They are the same", "Battery is only verbal"]],
          ["From what age is a person liable for involving a minor under [[132]] part 1?", ["From 14", "From 16", "From 18", "From 21"]]
        ],
        g: {
          t: "Find the article by its features", h: "Recall the key words: death, severity of harm, pain, 'grounds to fear', 18 years, personal data.",
          B: ["Art. 99 Murder", "Arts. 106–108-1 Harm to health", "Art. 109-1 Battery", "Art. 115 Threat", "Art. 132 Involvement", "Art. 147 Private life"],
          C: ["Intentional causing of death to another person", "Part 1: 8 to 15 years of imprisonment", "The graver the harm, the stricter the sanction", "Physical pain without light harm to health", "There must be grounds to fear it will be carried out", "Threat to destroy property by arson or explosion", "Committed by a person aged 18 or over", "Via the internet — an aggravated form", "Collecting a personal or family secret without consent", "Spreading on an online platform"]
        }
      },
      kk: {
        t: "Жеке адамға қарсы қылмыстар",
        p: [
          "Кісі өлтіру ([[99|99-бап]]) — басқа адамға құқыққа қарсы қасақана өлім келтіру. 1-бөлік бойынша ол 8 жылдан 15 жылға дейін бас бостандығынан айыруға жазаланады. Кісі өлтіргені үшін жауаптылық 14 жастан басталады — ол [[15|15-баптың]] 2-бөлігіндегі тізбеге кіреді.",
          "Денсаулыққа қасақана зиян келтіру зиянның ауырлығына қарай бөлінеді. Ауыр зиян ([[106|106-бап]]): 1-бөлік бойынша — 3 жылдан 8 жылға дейін бас бостандығынан айыру. Ауырлығы орташа зиян ([[107|107-бап]]): 1-бөлік бойынша — 1 000 АЕК-ке дейін айыппұл, түзеу жұмыстары, 600 сағатқа дейін қоғамдық жұмыстар немесе 2 жылға дейін бас бостандығынан айыру. Жеңіл зиян ([[108-1|108-1-бап]]): 200 АЕК-ке дейін айыппұл, түзеу жұмыстары, 200 сағатқа дейін қоғамдық жұмыстар немесе 50 тәулікке дейін қамаққа алу.",
          "Ұрып-соғу ([[109-1|109-1-бап]]) — дене ауыруын келтірген, бірақ денсаулыққа жеңіл зиян келтіруге әкеп соқпаған ұрып-соғу немесе өзге де зорлық әрекеттерін жасау. Жаза: 80 АЕК-ке дейін айыппұл, түзеу жұмыстары, 80 сағатқа дейін қоғамдық жұмыстар немесе 25 тәулікке дейін қамаққа алу.",
          "Қорқыту ([[115|115-бап]]) — егер бұл қорқытудың жүзеге асырылуынан қауіптенуге негіз болса, кісі өлтіремін, денсаулыққа ауыр зиян келтіремін, өзге де ауыр зорлық жасаймын немесе мүлікті өртеу, жару арқылы не өзге де жалпыға қауіпті тәсілмен жоямын деп қорқыту.",
          "[[147|147-бап]] жеке өмірді және дербес деректерді қорғайды. 1-бөлік — дербес деректерді қорғау шараларын қабылдауға міндетті адамның бұл шараларды орындамауы, егер бұл елеулі зиян келтірсе. 2-бөлік — жеке немесе отбасылық құпияны құрайтын жеке өмір туралы мәліметтерді адамның келісімінсіз заңсыз жинау. 4-бөлік — оларды келісімсіз тарату. 5-бөлік — оларды көпшілік алдында, оның ішінде БАҚ-та, байланыс желілерінде және онлайн-платформаларда тарату.",
          "Кәмелетке толмағанды қылмыстық құқық бұзушылықтар жасауға тартуды ([[132|132-бап]]) 18 жасқа толған адам жасайды: 1-бөлік бойынша — 3 жылдан 6 жылға дейін бас бостандығынан айыру. Ата-ананың, педагогтің немесе кәмелетке толмағанды тәрбиелеуге міндетті өзге адамның, сондай-ақ телекоммуникация желілері мен интернет арқылы тартуы (2-бөлік), зорлықпен немесе қорқытумен (3-бөлік), ауыр және аса ауыр қылмыстарға (4-бөлік), қылмыстық топтың қызметіне тартуы (5-бөлік) қатаңырақ жазаланады."
        ],
        x: [
          "1-сабақпен байланыстыр: [[99|99-баптың]] 1-бөлігі бойынша ең жоғары жаза — 15 жыл, бұл 12-ден көп, демек [[11|11-бап]] бойынша бұл аса ауыр қылмыс.",
          "Зиян баспалдағы: зиян неғұрлым ауыр болса, санкция соғұрлым қатаң — [[108-1|108-1-бап]] 50 тәулік қамаққа алуға дейін, [[107|107-бап]] 2 жылға дейін, [[106|106-бап]] 3 жылдан 8 жылға дейін.",
          "[[109-1|109-1-бап]] мен [[108-1|108-1-баптың]] шекарасы — нәтижеде: тек дене ауыруы болса — ұрып-соғу; денсаулыққа жеңіл зиян келсе — басқа бап.",
          "[[115|115-баптың]] негізгі сөздері — «қауіптенуге негіз». Оқу есептерінде сөзге ғана емес, жағдайға да қарайды: кім, қалай және қандай жағдайда қорқытады.",
          "Біреудің жеке фотосын немесе хат алмасуын келісімсіз ортақ чатқа жіберу — [[147|147-баптың]] 4–5-бөліктері бойынша «таратудың» оқу моделі. Басқалардың деректерімен бөліспес бұрын рұқсат сұра.",
          "Назар аудар: интернет [[132|132-баптың]] 2-бөлігінде тікелей аталған — жасөспірімді желі арқылы тарту 1-бөлікке қарағанда қатаңырақ жазаланады."
        ],
        h: "Денсаулыққа зиянсыз ауыру — ұрып-соғу; «қауіптенуге негіз» — қорқыту; тек ересек (18+) тартады.",
        q: [
          ["[[99|99-бап]] кісі өлтіруді қалай анықтайды?", ["Басқа адамға құқыққа қарсы қасақана өлім келтіру", "Кез келген өлім келтіру, оның ішінде кінәсіз", "Денсаулыққа ауыр зиян келтіру", "Кісі өлтіремін деп қорқыту"]],
          ["Ұрып-соғудың ([[109-1|109-1-бап]]) денсаулыққа жеңіл зияннан ([[108-1|108-1-бап]]) айырмашылығы неде?", ["Ұрып-соғу дене ауыруын келтіреді, бірақ денсаулыққа жеңіл зиян келтірмейді", "Ұрып-соғу әрқашан қауіптірек", "Бұл бір нәрсе", "Ұрып-соғу тек сөзбен болады"]],
          ["[[132|132-баптың]] 1-бөлігі бойынша кәмелетке толмағанды тартқаны үшін адам қай жастан жауап береді?", ["14 жастан", "16 жастан", "18 жастан", "21 жастан"]]
        ],
        g: {
          t: "Бапты белгілері бойынша тап", h: "Негізгі сөздерді еске түсір: өлім, зиянның ауырлығы, ауыру, «қауіптенуге негіз», 18 жас, дербес деректер.",
          B: ["99-бап Кісі өлтіру", "106–108-1-баптар Денсаулыққа зиян", "109-1-бап Ұрып-соғу", "115-бап Қорқыту", "132-бап Тарту", "147-бап Жеке өмір"],
          C: ["Басқа адамға қасақана өлім келтіру", "1-бөлік бойынша — 8 жылдан 15 жылға дейін", "Зиян неғұрлым ауыр болса, санкция соғұрлым қатаң", "Денсаулыққа жеңіл зиянсыз дене ауыруы", "Жүзеге асырылуынан қауіптенуге негіз керек", "Мүлікті өртеумен немесе жарумен жоямын деп қорқыту", "18 жасқа толған адам тартады", "Интернет арқылы — саралаушы құрам", "Жеке немесе отбасылық құпияны келісімсіз жинау", "Онлайн-платформада тарату"]
        }
      }
    },
    {
      qa: [0, 2, 1], gb: [0, 1, 2, 3, 3, 4, 4, 5],
      ru: {
        t: "Имущество, интернет и коррупция",
        p: [
          "Кража ([[188]]) — тайное хищение чужого имущества. Грабёж ([[191]]) — открытое хищение чужого имущества. Разбой ([[192]]) — нападение в целях хищения чужого имущества, соединённое с насилием, опасным для жизни или здоровья потерпевшего, либо с угрозой непосредственного применения такого насилия; по ч. 1 — лишение свободы от 3 до 7 лет с конфискацией имущества.",
          "Мошенничество ([[190]]) — хищение чужого имущества или приобретение права на чужое имущество путём обмана или злоупотребления доверием. Если это сделано путём обмана или злоупотребления доверием пользователя информационной системы, в том числе интернета, наступает ответственность по п. 4 ч. 2 — она строже, чем по ч. 1.",
          "Присвоение или растрата ([[189]]) — хищение чужого имущества, вверенного виновному. Главное отличие от кражи: имущество уже было законно передано лицу (например, на хранение или в управление), и оно его «обращает» в свою пользу.",
          "Вымогательство ([[194]]) — требование передачи чужого имущества или права на имущество либо совершения других действий имущественного характера под угрозой применения насилия, уничтожения или повреждения имущества, распространения сведений, позорящих потерпевшего или его близких, либо иных сведений, которые могут причинить существенный вред их правам или законным интересам.",
          "Неправомерный доступ к информации ([[205]]) — умышленный неправомерный доступ к охраняемой законом информации, находящейся на электронном носителе или в объекте информатизации, если это повлекло существенный вред. По ч. 1 — штраф до 160 МРП, исправительные работы, общественные работы до 160 часов или арест до 40 суток.",
          "Получение взятки ([[366]]) — получение должностным лицом (или приравненным к нему лицом) лично или через посредника денег, ценных бумаг, иного имущества, права на имущество или выгод имущественного характера за действия (бездействие) в пользу взяткодателя, входящие в его полномочия или которым он может способствовать, а равно за общее покровительство или попустительство. Дача взятки ([[367]]) — передача взятки таким лицам лично или через посредника. По примечанию к [[367]] взяткодатель освобождается от ответственности, если взятку у него вымогали или если он добровольно сообщил о даче взятки в правоохранительный или специальный государственный орган.",
          "Хулиганство ([[293]]) — грубое нарушение общественного порядка, выражающее явное неуважение к обществу, совершённое с применением насилия к гражданам или угрозой его применения, с уничтожением или повреждением чужого имущества либо с действиями, отличающимися исключительным цинизмом. Вандализм ([[294]]) — осквернение объектов историко-культурного наследия, памятников истории и культуры, природных объектов, охраняемых государством, надписями, рисунками или иными действиями, оскорбляющими общественную нравственность.",
          "Заведомо ложный донос ([[419]]) — сообщение о совершении уголовного правонарушения, о котором сообщающий знает, что оно не соответствует действительности. Наказание зависит от части статьи — смотри текст источника."
        ],
        x: [
          "Один телефон — три сюжета. Незаметно вытащил из сумки — тайно ([[188]]). Выхватил на глазах у владельца — открыто ([[191]]). Напал с насилием, опасным для жизни или здоровья, — разбой ([[192]]).",
          "«Звонок из банка»: человека уговаривают назвать код из SMS, и деньги уходят со счёта. Механизм — обман: это учебная модель [[190]]. Правило безопасности: настоящий банк не просит продиктовать код.",
          "Кассиру доверили выручку, а он забрал её себе. Имущество было вверено — поэтому учебники разбирают такие случаи по [[189]], а не как кражу.",
          "«Переведи деньги, иначе выложу твои фото» — требование имущества под угрозой распространить сведения: типичная учебная модель [[194]].",
          "Подобрать чужой пароль и зайти в аккаунт — это и есть «доступ». Для ч. 1 [[205]] важен ещё и результат — существенный вред.",
          "Две стороны одной сделки: кто берёт — [[366]], кто даёт — [[367]]. А добровольное сообщение о даче взятки — путь к освобождению по примечанию к [[367]].",
          "Надпись баллончиком на охраняемом памятнике — учебная модель [[294]]. Нападение на прохожих на улице с явным неуважением к обществу — модель [[293]].",
          "Ключевое слово — «заведомо»: человек знает, что сообщает неправду. Если он искренне ошибся, признака «заведомо» нет."
        ],
        h: "Тайно — кража, открыто — грабёж, с опасным насилием — разбой, обманом — мошенничество, вверено — присвоение.",
        q: [
          ["Чем грабёж ([[191]]) отличается от кражи ([[188]])?", ["Грабёж — открытое хищение, кража — тайное", "Грабёж всегда совершается с оружием", "Кража бывает только в интернете", "Ничем не отличается"]],
          ["Какой способ хищения назван в [[190]] (мошенничество)?", ["Тайное изъятие", "Насилие, опасное для жизни", "Обман или злоупотребление доверием", "Угроза распространить сведения"]],
          ["Когда дающий взятку освобождается от ответственности по примечанию к [[367]]?", ["Если сумма взятки небольшая", "Если взятку вымогали или он добровольно сообщил о ней в правоохранительный или специальный государственный орган", "Если взятку вернули", "Никогда"]]
        ],
        g: {
          t: "Найди состав по способу", h: "Тайно, открыто, с насилием, обманом, под угрозой или через доступ к информации?",
          B: ["Кража (ст. 188)", "Грабёж (ст. 191)", "Разбой (ст. 192)", "Мошенничество (ст. 190)", "Вымогательство (ст. 194)", "Доступ к информации (ст. 205)"],
          C: ["Тайное хищение чужого имущества", "Открытое хищение чужого имущества", "Нападение с насилием, опасным для жизни или здоровья", "Обман или злоупотребление доверием", "Обман пользователя интернета (п. 4 ч. 2)", "Требование имущества под угрозой насилия", "Угроза распространить позорящие сведения", "Неправомерный доступ к охраняемой информации"]
        }
      },
      en: {
        t: "Property, the internet and corruption",
        p: [
          "Theft ([[188]]) is the secret stealing of someone else's property. Open theft, 'grabezh' ([[191]]), is stealing someone else's property openly. Armed robbery, 'razboy' ([[192]]), is an attack aimed at stealing someone else's property combined with violence dangerous to the victim's life or health, or a threat of immediate such violence; under part 1, 3 to 7 years of imprisonment with confiscation of property.",
          "Fraud ([[190]]) is stealing someone else's property or acquiring a right to it by deception or abuse of trust. If this is done by deceiving or abusing the trust of a user of an information system, including the internet, liability arises under part 2, item 4 — stricter than under part 1.",
          "Misappropriation or embezzlement ([[189]]) is stealing someone else's property entrusted to the offender. The key difference from theft: the property had already been lawfully handed over to the person (for example, for safekeeping or management), and they turn it to their own benefit.",
          "Extortion ([[194]]) is demanding the transfer of someone else's property or a right to property, or other property-related actions, under threat of violence, destruction or damage of property, spreading information that disgraces the victim or their relatives, or other information that may substantially harm their rights or lawful interests.",
          "Unlawful access to information ([[205]]) is intentional unlawful access to legally protected information on an electronic medium or in an informatisation object, if this caused significant harm. Under part 1: a fine of up to 160 MCI, corrective labour, community works of up to 160 hours or arrest of up to 40 days.",
          "Receiving a bribe ([[366]]) is an official (or a person equated to one) receiving, personally or through an intermediary, money, securities, other property, property rights or property benefits for acts (or omissions) favouring the giver that are within the official's powers or that the official can facilitate, or for general patronage or connivance. Giving a bribe ([[367]]) is handing a bribe to such persons, personally or through an intermediary. Under the note to [[367]], the giver is released from liability if the bribe was extorted from them or if they voluntarily reported giving it to a law enforcement or special state body.",
          "Hooliganism ([[293]]) is a gross breach of public order expressing obvious disrespect for society, committed with violence or a threat of violence against citizens, with destruction or damage of someone else's property, or with acts of exceptional cynicism. Vandalism ([[294]]) is defacing objects of historical and cultural heritage, historical and cultural monuments or state-protected natural objects with inscriptions, drawings or other acts offending public morals.",
          "A knowingly false report ([[419]]) is a report of a criminal offence that the reporter knows to be untrue. The punishment depends on the part of the article — see the source text."
        ],
        x: [
          "One phone — three plots. Slipped it out of a bag unnoticed — secretly ([[188]]). Snatched it in front of the owner — openly ([[191]]). Attacked with violence dangerous to life or health — armed robbery ([[192]]).",
          "'A call from the bank': a person is persuaded to read out an SMS code and money leaves the account. The mechanism is deception: the textbook model of [[190]]. Safety rule: a real bank never asks you to dictate a code.",
          "A cashier was entrusted with the takings and kept them. The property was entrusted — so textbooks analyse such cases under [[189]], not as theft.",
          "'Send money or I'll post your photos' — a demand for property under threat of spreading information: a typical textbook model of [[194]].",
          "Guessing someone's password and logging into their account is exactly 'access'. For [[205]] part 1 the result also matters — significant harm.",
          "Two sides of one deal: the one who takes — [[366]], the one who gives — [[367]]. Voluntarily reporting the bribe is the route to release under the note to [[367]].",
          "Spray-painting a protected monument is the textbook model of [[294]]. Attacking passers-by in the street with obvious disrespect for society is the model of [[293]].",
          "The key word is 'knowingly': the person knows they are reporting something untrue. If they were genuinely mistaken, 'knowingly' is missing."
        ],
        h: "Secretly — theft, openly — grabezh, with dangerous violence — razboy, by deception — fraud, entrusted — misappropriation.",
        q: [
          ["How does open theft ([[191]]) differ from theft ([[188]])?", ["Open theft is stealing openly, theft is stealing secretly", "Open theft always involves a weapon", "Theft only happens online", "There is no difference"]],
          ["Which method of stealing is named in [[190]] (fraud)?", ["Secret taking", "Violence dangerous to life", "Deception or abuse of trust", "A threat to spread information"]],
          ["When is a bribe-giver released from liability under the note to [[367]]?", ["If the bribe was small", "If the bribe was extorted or they voluntarily reported it to a law enforcement or special state body", "If the bribe was returned", "Never"]]
        ],
        g: {
          t: "Find the offence by its method", h: "Secretly, openly, with violence, by deception, under threat or through access to information?",
          B: ["Theft (Art. 188)", "Open theft (Art. 191)", "Armed robbery (Art. 192)", "Fraud (Art. 190)", "Extortion (Art. 194)", "Access to information (Art. 205)"],
          C: ["Secret stealing of someone else's property", "Open stealing of someone else's property", "Attack with violence dangerous to life or health", "Deception or abuse of trust", "Deceiving an internet user (part 2, item 4)", "Demanding property under threat of violence", "Threat to spread disgraceful information", "Unlawful access to protected information"]
        }
      },
      kk: {
        t: "Мүлік, интернет және сыбайлас жемқорлық",
        p: [
          "Ұрлық ([[188|188-бап]]) — бөтен мүлікті жасырын ұрлап алу. Тонау ([[191|191-бап]]) — бөтен мүлікті ашық ұрлап алу. Қарақшылық ([[192|192-бап]]) — жәбірленушінің өміріне немесе денсаулығына қауіпті зорлық-зомбылық қолданумен не осындай зорлық-зомбылықты тікелей қолданамын деп қорқытумен ұштасқан, бөтен мүлікті ұрлап алу мақсатындағы шабуыл; 1-бөлік бойынша — мүлкі тәркіленіп, 3 жылдан 7 жылға дейін бас бостандығынан айыру.",
          "Алаяқтық ([[190|190-бап]]) — алдау немесе сенімді теріс пайдалану арқылы бөтен мүлікті ұрлап алу немесе бөтен мүлікке құқық алу. Егер бұл ақпараттық жүйенің, оның ішінде интернеттің пайдаланушысын алдау немесе оның сенімін теріс пайдалану арқылы жасалса, жауаптылық 2-бөліктің 4-тармағы бойынша туындайды — бұл 1-бөлікке қарағанда қатаңырақ.",
          "Иемденіп алу немесе ысырап ету ([[189|189-бап]]) — кінәліге сеніп тапсырылған бөтен мүлікті ұрлап алу. Ұрлықтан басты айырмашылығы: мүлік адамға бұрыннан заңды түрде берілген (мысалы, сақтауға немесе басқаруға), ал ол оны өз пайдасына айналдырады.",
          "Қорқытып алушылық ([[194|194-бап]]) — зорлық-зомбылық қолданамын, мүлікті жоямын немесе бүлдіремін, жәбірленушіні немесе оның жақындарын масқаралайтын мәліметтерді, не олардың құқықтарына немесе заңды мүдделеріне елеулі зиян келтіруі мүмкін өзге де мәліметтерді таратамын деп қорқытып, бөтен мүлікті немесе мүлікке құқықты беруді не мүліктік сипаттағы өзге де әрекеттер жасауды талап ету.",
          "Ақпаратқа заңсыз қол жеткізу ([[205|205-бап]]) — электрондық жеткізгіште немесе ақпараттандыру объектісінде тұрған заңмен қорғалатын ақпаратқа қасақана заңсыз қол жеткізу, егер бұл елеулі зиянға әкеп соқса. 1-бөлік бойынша — 160 АЕК-ке дейін айыппұл, түзеу жұмыстары, 160 сағатқа дейін қоғамдық жұмыстар немесе 40 тәулікке дейін қамаққа алу.",
          "Пара алу ([[366|366-бап]]) — лауазымды адамның (немесе оған теңестірілген адамның) пара берушінің пайдасына өз өкілеттігіне кіретін немесе өзі жәрдемдесе алатын әрекеттері (әрекетсіздігі) үшін, сол сияқты жалпы қамқорлығы немесе көз жұмушылығы үшін жеке өзі немесе делдал арқылы ақша, бағалы қағаздар, өзге мүлік, мүлікке құқық немесе мүліктік сипаттағы пайда алуы. Пара беру ([[367|367-бап]]) — мұндай адамдарға параны жеке өзі немесе делдал арқылы беру. [[367|367-бапқа]] ескертпе бойынша, егер парасы қорқытып алынса немесе ол пара бергені туралы құқық қорғау немесе арнаулы мемлекеттік органға өз еркімен хабарласа, пара беруші жауаптылықтан босатылады.",
          "Бұзақылық ([[293|293-бап]]) — азаматтарға зорлық-зомбылық қолданумен немесе оны қолданамын деп қорқытумен, бөтен мүлікті жоюмен немесе бүлдірумен, не ерекше арсыздығымен өзгешеленетін әрекеттер жасаумен ұштасқан, қоғамды көрінеу құрметтемеушілікті білдіретін қоғамдық тәртіпті өрескел бұзу. Вандализм ([[294|294-бап]]) — тарихи-мәдени мұра объектілерін, тарих және мәдениет ескерткіштерін, мемлекет қорғауындағы табиғи объектілерді жазулармен, суреттермен немесе қоғамдық имандылықты қорлайтын өзге де әрекеттермен қорлау.",
          "Көрінеу жалған сөз тасу ([[419|419-бап]]) — хабарлаушы шындыққа сәйкес келмейтінін біле тұра қылмыстық құқық бұзушылық жасалғаны туралы хабарлау. Жаза баптың бөлігіне байланысты — дереккөздің мәтінін қара."
        ],
        x: [
          "Бір телефон — үш сюжет. Сөмкеден байқатпай алды — жасырын ([[188|188-бап]]). Иесінің көзінше жұлып алды — ашық ([[191|191-бап]]). Өмірге немесе денсаулыққа қауіпті зорлықпен шабуыл жасады — қарақшылық ([[192|192-бап]]).",
          "«Банктен қоңырау»: адамды SMS-тағы кодты айтуға көндіреді, ақша шоттан кетеді. Тетігі — алдау: бұл [[190|190-баптың]] оқу моделі. Қауіпсіздік ережесі: нағыз банк кодты айтуды сұрамайды.",
          "Кассирге түсімді сеніп тапсырды, ал ол оны өзіне алды. Мүлік сеніп тапсырылған — сондықтан оқулықтар мұндай жағдайларды ұрлық ретінде емес, [[189|189-бап]] бойынша талдайды.",
          "«Ақша аудар, әйтпесе фотоларыңды жариялаймын» — мәліметтерді таратамын деп қорқытып мүлік талап ету: [[194|194-баптың]] типтік оқу моделі.",
          "Біреудің құпия сөзін тауып, аккаунтқа кіру — дәл осы «қол жеткізу». [[205|205-баптың]] 1-бөлігі үшін нәтиже де маңызды — елеулі зиян.",
          "Бір мәміленің екі жағы: алатын — [[366|366-бап]], беретін — [[367|367-бап]]. Ал пара бергені туралы өз еркімен хабарлау — [[367|367-бапқа]] ескертпе бойынша босатылу жолы.",
          "Қорғалатын ескерткішке баллонмен жазу — [[294|294-баптың]] оқу моделі. Көшеде қоғамды көрінеу құрметтемей жолаушыларға шабуыл жасау — [[293|293-баптың]] моделі.",
          "Негізгі сөз — «көрінеу»: адам шындыққа сәйкес келмейтінін біледі. Егер ол шын қателессе, «көрінеу» белгісі жоқ."
        ],
        h: "Жасырын — ұрлық, ашық — тонау, қауіпті зорлықпен — қарақшылық, алдаумен — алаяқтық, сеніп тапсырылған — иемденіп алу.",
        q: [
          ["Тонаудың ([[191|191-бап]]) ұрлықтан ([[188|188-бап]]) айырмашылығы неде?", ["Тонау — ашық ұрлап алу, ұрлық — жасырын", "Тонау әрқашан қарумен жасалады", "Ұрлық тек интернетте болады", "Ешқандай айырмашылық жоқ"]],
          ["[[190|190-бапта]] (алаяқтық) ұрлап алудың қай тәсілі аталған?", ["Жасырын алу", "Өмірге қауіпті зорлық", "Алдау немесе сенімді теріс пайдалану", "Мәліметтерді таратамын деп қорқыту"]],
          ["[[367|367-бапқа]] ескертпе бойынша пара беруші қашан жауаптылықтан босатылады?", ["Пара сомасы аз болса", "Пара қорқытып алынса немесе ол бұл туралы құқық қорғау немесе арнаулы мемлекеттік органға өз еркімен хабарласа", "Пара қайтарылса", "Ешқашан"]]
        ],
        g: {
          t: "Құрамды тәсілі бойынша тап", h: "Жасырын, ашық, зорлықпен, алдаумен, қорқытумен немесе ақпаратқа қол жеткізу арқылы ма?",
          B: ["Ұрлық (188-бап)", "Тонау (191-бап)", "Қарақшылық (192-бап)", "Алаяқтық (190-бап)", "Қорқытып алушылық (194-бап)", "Ақпаратқа қол жеткізу (205-бап)"],
          C: ["Бөтен мүлікті жасырын ұрлап алу", "Бөтен мүлікті ашық ұрлап алу", "Өмірге немесе денсаулыққа қауіпті зорлықпен шабуыл", "Алдау немесе сенімді теріс пайдалану", "Интернет пайдаланушысын алдау (2-бөліктің 4-тармағы)", "Зорлықпен қорқытып мүлік талап ету", "Масқаралайтын мәліметтерді таратамын деп қорқыту", "Қорғалатын ақпаратқа заңсыз қол жеткізу"]
        }
      }
    }
  ];

  /* ================== ГЛОССАРИЙ ДЛЯ СОЙКИ ================== */
  const G = {
    ru: [
      ["Преступление", "Виновно совершённое общественно опасное деяние, запрещённое кодексом под угрозой наказания ([[10]])."],
      ["Уголовный проступок", "Деяние, не представляющее большой общественной опасности; за него, в частности, грозит арест ([[10]])."],
      ["Категории преступлений", "Небольшой и средней тяжести, тяжкие и особо тяжкие — по максимальному сроку лишения свободы ([[11]])."],
      ["Вина", "Две формы: умысел и неосторожность ([[19]])."],
      ["Самонадеянность", "Предвидел последствия, но без достаточных оснований рассчитывал их предотвратить ([[21]])."],
      ["Необходимая оборона", "Защита от общественно опасного посягательства без превышения пределов ([[32]])."],
      ["Крайняя необходимость", "Вред ради устранения опасности, которую нельзя было устранить иначе ([[34]])."],
      ["Наказание", "Мера государственного принуждения по приговору суда ([[39]])."],
      ["Срок давности", "1, 2, 5, 10 или 15 лет в зависимости от категории ([[71]])."],
      ["Кража и грабёж", "Тайное ([[188]]) и открытое ([[191]]) хищение чужого имущества."],
      ["Мошенничество", "Хищение путём обмана или злоупотребления доверием ([[190]])."],
      ["Вымогательство", "Требование имущества под угрозой ([[194]])."]
    ],
    en: [
      ["Crime", "A culpable socially dangerous act prohibited by the Code under threat of punishment ([[10]])."],
      ["Criminal misdemeanour", "An act of no great public danger; it is punishable, among other things, by arrest ([[10]])."],
      ["Categories of crimes", "Minor, medium, grave and especially grave — by the maximum term of imprisonment ([[11]])."],
      ["Guilt", "Two forms: intent and carelessness ([[19]])."],
      ["Overconfidence", "Foresaw the consequences but, without sufficient grounds, counted on preventing them ([[21]])."],
      ["Necessary defence", "Defence against a socially dangerous attack without exceeding the limits ([[32]])."],
      ["Extreme necessity", "Harm to remove a danger that could not be removed otherwise ([[34]])."],
      ["Punishment", "A measure of state coercion imposed by a court verdict ([[39]])."],
      ["Limitation period", "1, 2, 5, 10 or 15 years depending on the category ([[71]])."],
      ["Theft and open theft", "Secret ([[188]]) and open ([[191]]) stealing of someone else's property."],
      ["Fraud", "Stealing by deception or abuse of trust ([[190]])."],
      ["Extortion", "Demanding property under threat ([[194]])."]
    ],
    kk: [
      ["Қылмыс", "Кодекспен жаза қатерімен тыйым салынған, кінәлі түрде жасалған қоғамдық қауіпті іс-әрекет ([[10|10-бап]])."],
      ["Қылмыстық теріс қылық", "Үлкен қоғамдық қауіп төндірмейтін іс-әрекет; ол үшін, атап айтқанда, қамаққа алу көзделген ([[10|10-бап]])."],
      ["Қылмыс санаттары", "Онша ауыр емес, ауырлығы орташа, ауыр және аса ауыр — бас бостандығынан айырудың ең жоғары мерзімі бойынша ([[11|11-бап]])."],
      ["Кінә", "Екі нысаны: қасақаналық және абайсыздық ([[19|19-бап]])."],
      ["Менмендік", "Зардаптарды алдын ала білді, бірақ жеткілікті негізсіз оларды болдырмауға үміттенді ([[21|21-бап]])."],
      ["Қажетті қорғаныс", "Шектен аспай, қоғамдық қауіпті қол сұғушылықтан қорғану ([[32|32-бап]])."],
      ["Аса қажеттілік", "Өзгеше жоюға болмайтын қауіпті жою үшін келтірілген зиян ([[34|34-бап]])."],
      ["Жаза", "Сот үкімі бойынша мемлекеттік мәжбүрлеу шарасы ([[39|39-бап]])."],
      ["Ескіру мерзімі", "Санатқа қарай 1, 2, 5, 10 немесе 15 жыл ([[71|71-бап]])."],
      ["Ұрлық және тонау", "Бөтен мүлікті жасырын ([[188|188-бап]]) және ашық ([[191|191-бап]]) ұрлап алу."],
      ["Алаяқтық", "Алдау немесе сенімді теріс пайдалану арқылы ұрлап алу ([[190|190-бап]])."],
      ["Қорқытып алушылық", "Қорқытып мүлік талап ету ([[194|194-бап]])."]
    ]
  };

  /* ================== СОСТОЯНИЕ ================== */
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  let S = { coins: 0, lost: [], done: {}, paid: {}, lang: "ru", theme: "", wheel: 0, cur: 0, hints: 0 };
  try { const r = JSON.parse(localStorage.getItem(KEY)); if (r) S = Object.assign(S, r); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const t = k => T[S.lang][k];
  const lz = i => L[i][S.lang];
  /* ссылки на статьи источника: [[32]] → «ст. 32» со ссылкой на prg.kz */
  const SRC = "https://prg.kz/document/?doc_id=31575252";
  const subId = n => { const [a, b] = String(n).split("-"); return a + (b ? String(b).padStart(2, "0") : "") + "0000"; };
  const artLabel = n => S.lang === "en" ? "Art. " + n : S.lang === "kk" ? n + "-бап" : "ст. " + n;
  const TOK = /\[\[([0-9]+(?:-[0-9]+)?)(?:\|([^\]]+))?\]\]/g;
  const linkify = str => String(str).replace(TOK, (m, n, lab) =>
    `<a class="art" href="${SRC}#sub_id=${subId(n)}" target="_blank" rel="noopener" title="${artLabel(n)}">${lab || artLabel(n)}</a>`);
  const plain = str => String(str).replace(TOK, (m, n, lab) => lab || artLabel(n));
  const artsOf = i => { const set = new Set(); JSON.stringify(L[i].ru).replace(TOK, (m, n) => set.add(n));
    return [...set].sort((x, y) => parseFloat(x.replace("-", ".")) - parseFloat(y.replace("-", "."))); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = sec => { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

  /* ---- жизни и монеты ---- */
  function prune() { const n = Date.now(); S.lost = S.lost.filter(x => n - x < REGEN_MS); }
  function lives() { prune(); return MAX_LIVES - S.lost.length; }
  function nextRegen() { prune(); return S.lost.length ? (Math.min(...S.lost) + REGEN_MS - Date.now()) / 1000 : 0; }
  function loseLife() {
    if (lives() > 0) { S.lost.push(Date.now()); save(); }
    hdr();
    const p = $(".lives"); p.classList.remove("hit"); void p.offsetWidth; p.classList.add("hit");
    if (lives() === 0) noLives();
  }
  function canAct() { if (lives() > 0) return true; noLives(); return false; }
  function addCoins(n) {
    if (!n) return;
    S.coins += n; save(); hdr();
    const c = $(".coins"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }
  // уроки и испытания открываются независимо друг от друга
  const lessonOpen = () => true;
  const gameOpen = () => true;

  /* ================== HEADER ================== */
  const HEART = on => `<svg viewBox="0 0 24 24"><path class="${on ? "h-on" : "h-off"}" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
  function hdr() {
    $("#coinN").textContent = S.coins;
    const n = lives();
    $("#hearts").innerHTML = Array.from({ length: MAX_LIVES }, (_, k) => HEART(k < n)).join("");
    $("#regen").textContent = n < MAX_LIVES ? t("regen") + fmt(nextRegen()) : "";
  }

  function applyStatic() {
    root.lang = S.lang === "kk" ? "kk" : S.lang;
    document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.lang === S.lang));
    $("#coinL").textContent = t("coins");
    $("#livesL").textContent = t("lives");
    $(".coins").title = t("coins");
    $(".lives").title = t("lives");
    $("#themeBtn").setAttribute("aria-label", t("theme"));
    $("#footTxt").textContent = t("foot");
    $("#srcTxt").textContent = t("srcT");
    $("#resetBtn").textContent = resetArmed ? t("resetSure") : t("reset");
    $("#bird").setAttribute("aria-label", t("bird"));
    $("#dlgAsk").textContent = t("ask");
    document.querySelectorAll(".dlg-menu button").forEach(b => { b.textContent = t("m")[b.dataset.m]; });
    $("#mTitle").textContent = t("noLives");
    $("#mClose").textContent = t("ok");
    $("#mBuy").textContent = t("buyLifeM");
    $("#shopL").textContent = t("shop");
    if (!$("#shop").hidden) renderShop();
  }

  /* ================== ЭКРАНЫ ================== */
  let V = { n: "map" };
  let Q = null;   // состояние теста
  let Gm = null;  // состояние мини-игры
  const app = $("#app");

  function go(v) {
    if ((v.n === "lesson" || v.n === "game") && v.i !== undefined) { S.cur = v.i; save(); }
    V = v;
    if (v.n === "lesson") Q = { i: v.i, page: 0, dir: 0, ok: [false, false, false], bad: [[], [], []], cut: [[], [], []], msg: ["", "", ""], cls: ["", "", ""] };
    if (v.n === "game") startGame(v.i);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    app.innerHTML = V.n === "map" ? mapView() : V.n === "lesson" ? lessonView(V.i) : gameView();
    if (V.n === "game") { updTimer(); afterGameRender(); }
    if (V.n === "map" && (S.wheel || 0) !== wheelTarget()) setTimeout(() => spinWheel(), 450);
    if (V.n === "map") { introSay(); loadIntroVideo(); bindVidBar(); }
    ring();
  }

  /* ---- карта арен: остров с вращающимся центром ---- */
  const CX = 220, CY = 184, RX = 168, RY = 96, SQ = RY / RX;
  const gateAng = i => -90 + i * 72;
  const gatePos = i => { const r = gateAng(i) * Math.PI / 180; return [CX + RX * Math.cos(r), CY + RY * Math.sin(r)]; };
  // арена «смотрит» на ворота той арены, где игрок был последним
  const wheelTarget = () => Math.max(0, Math.min(L.length - 1, S.cur || 0));

  // детерминированный «случайный» генератор, чтобы арена всегда выглядела одинаково
  const seeded = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const ell = (deg, rx, ry, cx = CX, cy = CY) => { const r = deg * Math.PI / 180; return [cx + rx * Math.cos(r), cy + ry * Math.sin(r)]; };

  function town() {
    const rr = seeded(11); let out = "";
    for (let k = 0; k < 26; k++) {
      const a = k / 26 * 360 + rr() * 6, [x, y] = ell(a, 236 + rr() * 20, 168 + rr() * 14);
      const w = 26 + rr() * 22, h = 16 + rr() * 14;
      out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <rect x="${-w / 2}" y="0" width="${w}" height="${h}" fill="#1b1520"/>
        <path d="M${-w / 2 - 4} 1 L0 ${-h * .9} L${w / 2 + 4} 1Z" fill="#2a2030" stroke="#0e0a10" stroke-width="1"/>
        ${rr() > .4 ? `<rect class="ar-win" x="${-3 + (rr() - .5) * w * .5}" y="${h * .35}" width="5" height="5" rx="1"/>` : ""}
      </g>`;
    }
    return out;
  }

  function gallery() {
    let out = "";
    // арки задней галереи (верхняя половина эллипса)
    for (let k = 0; k <= 22; k++) {
      const a = 190 + k * (160 / 22), [x, y] = ell(a, 196, 112);
      out += `<rect x="${(x - 4).toFixed(1)}" y="${(y - 20).toFixed(1)}" width="8" height="22" rx="3" fill="#120d14"/>`;
      out += `<rect x="${(x - 1).toFixed(1)}" y="${(y - 22).toFixed(1)}" width="2" height="24" fill="#5a4a5c"/>`;
      if (k % 3 === 1) out += `<circle class="ar-lamp" cx="${x.toFixed(1)}" cy="${(y - 8).toFixed(1)}" r="3.4" style="animation-delay:${(k * .37) % 2}s"/>`;
    }
    return out;
  }

  function palisade() {
    const rr = seeded(5); let out = "";
    // частокол из заострённых кольев по передней дуге
    for (let k = 0; k <= 34; k++) {
      const a = 8 + k * (164 / 34), [x, y] = ell(a, 186, 110), h = 30 + rr() * 16 + Math.sin(a * Math.PI / 180) * 10;
      out += `<path d="M${(x - 5).toFixed(1)} ${(y + 8).toFixed(1)} L${(x - 4).toFixed(1)} ${(y - h + 9).toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + 4).toFixed(1)} ${(y - h + 9).toFixed(1)} L${(x + 5).toFixed(1)} ${(y + 8).toFixed(1)}Z" fill="url(#arStake)" stroke="#0c080d" stroke-width="1"/>`;
      if (k % 2 === 0) out += `<path d="M${(x - 5).toFixed(1)} ${(y - h * .35).toFixed(1)} h10" stroke="#8b7a6a" stroke-width="1.4"/>`;
      if (k % 6 === 3) out += `<circle class="ar-lamp" cx="${x.toFixed(1)}" cy="${(y - h * .5).toFixed(1)}" r="3" style="animation-delay:${(k * .23) % 2}s"/>`;
    }
    return out;
  }

  function wheelSVG() {
    let sp = "";
    for (let k = 0; k < 5; k++) {
      const a = -90 + k * 72;
      sp += `<g transform="rotate(${a + 90})">
        <rect class="${k === 0 ? "ar-lit" : "ar-spoke"}" x="-5" y="-162" width="10" height="128" rx="4"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(d => `<circle class="ar-dot" cx="0" cy="${-150 + d * 18}" r="1.6"/>`).join("")}
      </g>`;
      sp += `<g transform="rotate(${a + 126})"><circle class="ar-buoy" cx="0" cy="-118" r="5"/><circle class="ar-buoy" cx="0" cy="-74" r="4"/></g>`;
    }
    return sp + `<circle class="ar-hub" r="36"/><circle r="26" fill="none" stroke="#e2ac3f" stroke-width="1.5" stroke-dasharray="3 5"/>`;
  }

  function arenaSVG() {
    const done = L.map((_, i) => !!S.done["g" + i]);
    const gates = L.map((_, i) => {
      const [x, y] = gatePos(i), open = lessonOpen(i);
      const cls = "gate" + (open ? "" : " lock") + (done[i] ? " done" : "") + (i === (S.wheel || 0) ? " cur" : "");
      const lbl = t("arena") + " " + (i + 1) + ": " + lz(i).t;
      return `<g class="${cls}" ${open ? `data-act="lesson" data-i="${i}" tabindex="0" role="button"` : ""} aria-label="${lbl}">
        <title>${lbl}</title>
        <path class="g-fl" d="M${x} ${y - 52} c10 10 12 18 6 26 h-12 c-6 -8 -4 -16 6 -26z"/>
        <path class="g-fl2" d="M${x} ${y - 40} c5 6 6 10 3 14 h-6 c-3 -4 -2 -8 3 -14z"/>
        <rect class="g-base" x="${x - 5}" y="${y - 27}" width="10" height="14" rx="2"/>
        <circle class="g-ring" cx="${x}" cy="${y}" r="17"/>
        <text class="g-num" x="${x}" y="${y}">${open ? i + 1 : "✕"}</text>
      </g>`;
    }).join("");
    return `<svg class="arena" viewBox="0 0 440 360" role="img" aria-label="${t("arena")}">
      <defs>
        <radialGradient id="arSky" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3a3044"/><stop offset=".6" stop-color="#1c1622"/><stop offset="1" stop-color="#0b080d"/></radialGradient>
        <radialGradient id="arFloor" cx=".48" cy=".42" r=".62"><stop offset="0" stop-color="#e3e6ef"/><stop offset=".45" stop-color="#9ea2b4"/><stop offset=".85" stop-color="#4d4c5e"/><stop offset="1" stop-color="#2a2733"/></radialGradient>
        <linearGradient id="arStake" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b2226"/><stop offset=".5" stop-color="#6d5d55"/><stop offset="1" stop-color="#231b1f"/></linearGradient>
        <linearGradient id="arWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2e38"/><stop offset="1" stop-color="#1a131b"/></linearGradient>
        <radialGradient id="arGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
        <filter id="arBlur"><feGaussianBlur stdDeviation="6"/></filter>
        <clipPath id="arClip"><rect width="440" height="360" rx="26"/></clipPath>
      </defs>
      <g clip-path="url(#arClip)">
        <rect width="440" height="360" fill="url(#arSky)"/>
        ${town()}
        <ellipse cx="${CX}" cy="${CY + 6}" rx="214" ry="128" fill="url(#arWood)" stroke="#0c080d" stroke-width="2"/>
        <ellipse cx="${CX}" cy="${CY - 4}" rx="206" ry="118" fill="none" stroke="#6b5a66" stroke-width="1.2" opacity=".6"/>
        ${gallery()}
        <ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="url(#arFloor)"/>
        <g class="ar-fog" filter="url(#arBlur)">
          <ellipse cx="${CX - 50}" cy="${CY - 10}" rx="80" ry="22" fill="#fff" opacity=".35"/>
          <ellipse cx="${CX + 60}" cy="${CY + 24}" rx="70" ry="18" fill="#fff" opacity=".28"/>
        </g>
        <g transform="translate(${CX} ${CY}) scale(1 ${SQ.toFixed(3)})">
          <g id="wheel" transform="rotate(${(S.wheel || 0) * 72})">${wheelSVG()}</g>
        </g>
        <g transform="translate(${CX} ${CY - 2})">
          <path class="a-scale" d="M0 -18 V12 M-10 12 H10 M-18 -12 H18 M-18 -12 L-23 0 M-18 -12 L-13 0 M18 -12 L13 0 M18 -12 L23 0"/>
          <path class="a-scale-f" d="M-24 0 H-12 A6 4 0 0 1 -24 0z M12 0 H24 A6 4 0 0 1 12 0z"/>
        </g>
        ${palisade()}
        ${gates}
      </g>
    </svg>`;
  }

  // поворот внутренней конструкции арены к нужным воротам (со звуком механизма)
  let spinning = false;
  function spinWheel(target, done) {
    if (target === undefined) target = wheelTarget();
    const w = document.getElementById("wheel");
    const cur = S.wheel || 0;
    if (!w || target === cur) { S.wheel = target; save(); if (done) done(); return; }
    let d = ((target - cur) % 5 + 5) % 5; if (d > 2) d -= 5;          // кратчайший путь по кругу
    const from = cur * 72, to = (cur + d) * 72;
    const dur = RM ? 1 : 900 + Math.abs(d) * 450;
    spinning = true;
    document.querySelectorAll(".gate.cur").forEach(g => g.classList.remove("cur"));   // огонёк гаснет на время поворота
    $(".arena") && $(".arena").classList.add("turning");
    mechSound(dur / 1000);
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      w.setAttribute("transform", `rotate(${from + (to - from) * e})`);
      if (k < 1) { requestAnimationFrame(step); return; }
      S.wheel = target; save(); spinning = false;
      $(".arena") && $(".arena").classList.remove("turning");
      const g = document.querySelector(`.gate[data-i="${target}"]`) || document.querySelectorAll(".gate")[target];
      if (g) g.classList.add("cur");
      if (done) setTimeout(done, 250);
    };
    requestAnimationFrame(step);
  }

  // звук вращающегося механизма: щелчки храповика + низкий гул
  function mechSound(sec) {
    initBeep(); if (!bctx) return;
    try {
      const now = bctx.currentTime, sr = bctx.sampleRate;
      const hum = bctx.createOscillator(), hg = bctx.createGain(), lp = bctx.createBiquadFilter();
      hum.type = "sawtooth"; hum.frequency.setValueAtTime(48, now); hum.frequency.linearRampToValueAtTime(62, now + sec * .5); hum.frequency.linearRampToValueAtTime(44, now + sec);
      lp.type = "lowpass"; lp.frequency.value = 260;
      hg.gain.setValueAtTime(0, now); hg.gain.linearRampToValueAtTime(.09, now + .12); hg.gain.setValueAtTime(.09, now + sec - .15); hg.gain.linearRampToValueAtTime(0, now + sec);
      hum.connect(lp); lp.connect(hg); hg.connect(bctx.destination); hum.start(now); hum.stop(now + sec + .05);
      const buf = bctx.createBuffer(1, Math.floor(sr * .03), sr), ch = buf.getChannelData(0);
      for (let n = 0; n < ch.length; n++) ch[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / ch.length, 3);
      const clicks = Math.max(4, Math.floor(sec / .085));
      for (let k = 0; k < clicks; k++) {
        const tt = now + k * (sec / clicks) * (1 + .25 * Math.sin(k)), src = bctx.createBufferSource(), bp = bctx.createBiquadFilter(), g = bctx.createGain();
        src.buffer = buf; bp.type = "bandpass"; bp.frequency.value = 1700 + (k % 3) * 400; bp.Q.value = 3;
        g.gain.value = .22 * (k === clicks - 1 ? 2 : 1);
        src.connect(bp); bp.connect(g); g.connect(bctx.destination); src.start(tt);
      }
    } catch (e) {}
  }

  function mapView() {
    const total = L.length * 2;
    const got = L.reduce((s, _, i) => s + (S.done["q" + i] ? 1 : 0) + (S.done["g" + i] ? 1 : 0), 0);
    const cards = L.map((_, i) => {
      const lo = lessonOpen(i), go2 = gameOpen(i);
      const st = (k, open, done) => `${t(k)}: ${done ? t("stDone") : open ? t("stOpen") : t("stLock")}`;
      return `<article class="card ${lo ? "fire" : "locked"}" style="${lo ? "" : "background:var(--panel);border:2px solid var(--line)"}">
        <div class="kick">${t("arena")} ${i + 1}</div>
        <h3>${lz(i).t}</h3>
        <div class="st">${st("stLesson", lo, S.done["q" + i])}<br>${st("stTask", go2, S.done["g" + i])}</div>
        ${lo ? "" : `<div class="st">${t("lockedTxt")}</div>`}
        <div class="row">
          <button class="btn" data-act="lesson" data-i="${i}" ${lo ? "" : "disabled"}>${t("open")}</button>
          <button class="btn gold" data-act="game" data-i="${i}" ${go2 ? "" : "disabled"}>${t("start")}</button>
        </div>
      </article>`;
    }).join("");
    const allDone = got === total;
    const coin = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" class="c-o"/><circle cx="12" cy="12" r="6.5" class="c-i"/><path d="M12 8v8M9.5 10.5h5" class="c-m"/></svg>`;
    const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="h-on" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
    return `<section class="band hero">
        <div class="hero-logo">
          <h1 class="logo-hero"><span class="sr">Criminal Games</span>
            <span class="lg-wrap" aria-hidden="true">
              <img class="lg-base" src="img/logo.jpg" alt="" draggable="false">
              <img class="lg-fire" src="img/logo.jpg" alt="" draggable="false">
              <i class="lg-shine"></i>
            </span>
          </h1>
        </div>
        <div class="hero-text">
          <p class="hero-q">${t("heroQ")}</p>
          <p class="sub">${t("heroP")}</p>
          <ol class="steps">${t("heroSteps").map(x => `<li>${x}</li>`).join("")}</ol>
          <p class="hero-end">${t("heroEnd")}</p>
        </div>
        <div class="hero-fire" aria-hidden="true"></div>
      </section>
      <section class="band intro">
        <div class="intro-ment">
          <div class="intro-fig">${mentorSVG(false)}</div>
          <p class="bubble intro-say" id="introSay"></p>
        </div>
        <figure class="intro-vid fire">
          <div class="vid-box">
            <video id="introVideo" controls playsinline preload="none" poster="img/video-poster.jpg" aria-label="${t("vidT")}"></video>
            <div class="vsub" id="vSub" aria-live="off" hidden></div>
            <button class="vid-play" id="vidPlay" aria-label="${t("vidWatch")}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>${t("vidWatch")}</span></button>
          </div>
          <div class="vid-bar" role="group" aria-label="${t("vidWatch")}">
            <button class="vb" data-vid="back" title="${t("vBack")}">⟲ 10</button>
            <button class="vb vb-play" data-vid="toggle" title="${t("vPlay")}" id="vbPlay">▶</button>
            <button class="vb" data-vid="fwd" title="${t("vFwd")}">10 ⟳</button>
            <input class="vseek" id="vSeek" type="range" min="0" max="1000" value="0" step="1" aria-label="${t("vSeek")}">
            <span class="vtime" id="vTime">0:00 / 0:00</span>
            <button class="vb" data-vid="rate" id="vbRate" title="${t("vRate")}">1×</button>
            <button class="vb vb-cc" data-vid="cc" id="vbCC" aria-pressed="false" title="${t("vCC")}">CC</button>
          </div>
          <p class="vid-status" id="vidStatus" hidden></p>
          <figcaption>${t("vidCredit")}</figcaption>
        </figure>
      </section>
      <section class="band arena-band">
        <div class="arena-wrap">${arenaSVG()}</div>
        <div class="prog">
          <div class="prog-bar"><i style="width:${got / total * 100}%"></i></div>
          <small>${t("progress")}: ${got} / ${total}</small>
        </div>
      </section>
      <section class="band how">
        <h2>${t("howT")}</h2>
        <div class="how-grid">
          ${t("earn").map(([v, d]) => `<div class="earn fire">${coin}<b>${v}</b><span>${d}</span></div>`).join("")}
          <div class="lives-card fire">
            <div class="lc-top">${heart}<b>${t("livesT")}</b></div>
            <p>${t("livesP")}</p>
            <p class="lc-max">${heart.repeat(5)} <span>${t("livesMax")}</span></p>
            <p class="lc-end">${t("livesEnd")}</p>
          </div>
        </div>
      </section>
      <section class="band">
        <div class="grid">${cards}</div>
        ${allDone ? `<div class="win fire">${t("final")}${S.coins}</div>` : ""}
        <p class="tip">${t("tip")}</p>
      </section>`;
  }

  /* ---- урок + тест: перелистывание страниц ---- */
  const nTheory = i => lz(i).p.length;
  function canForward() {
    const nP = nTheory(Q.i);
    if (Q.page < nP) return true;
    const k = Q.page - nP;
    return k < 2 && Q.ok[k];
  }
  function flip(d) {
    const nP = nTheory(Q.i), max = nP + 2;
    if (d > 0 && !canForward()) return;
    const np = Math.max(0, Math.min(max, Q.page + d));
    if (np === Q.page) return;
    Q.page = np; Q.dir = d; render();
    const top = document.querySelector(".lesson h2");
    if (top && top.getBoundingClientRect().top < 60) top.scrollIntoView({ behavior: "smooth" });
  }

  function lessonView(i) {
    const d = lz(i), nP = d.p.length, pg = Q.page, inQuiz = pg >= nP;
    const dots = Array.from({ length: nP + 3 }, (_, k) => {
      const done = k < nP ? k < pg : Q.ok[k - nP];
      return `<i class="${k === pg ? "on" : ""} ${done ? "done" : ""} ${k >= nP ? "qd" : ""}"></i>`;
    }).join("");
    const anim = Q.dir ? (Q.dir > 0 ? "in-next" : "in-prev") : "";
    Q.dir = 0;
    let body, nav;
    if (!inQuiz) {
      body = `<div class="mentor">
          <div class="mentor-fig">${mentorSVG(false)}<b>${t("mentor")}</b></div>
          <div class="speech fire">
            <div class="kick">${t("pageT")} · ${pg + 1} / ${nP}</div>
            <p>${linkify(d.p[pg])}</p>
            <div class="example"><b>${t("exT")}</b><p>${linkify(d.x[pg])}</p></div>
            ${pg === nP - 1 ? `<div class="hint"><b>${t("hintL")}</b>${linkify(d.h)}</div>` : ""}
          </div>
        </div>`;
      nav = `<button class="ghost" data-act="pg" data-d="-1" ${pg === 0 ? "disabled" : ""}>${t("prev")}</button>
        <button class="btn ${pg === nP - 1 ? "gold" : ""}" data-act="pg" data-d="1">${pg === nP - 1 ? t("toQuiz") : t("nextP")}</button>`;
    } else {
      const k = pg - nP, [q, opts] = d.q[k], answered = Q.ok[k];
      const ob = opts.map((o, j) => {
        const isOk = answered && L[i].qa[k] === j, isBad = Q.bad[k].includes(j), isCut = Q.cut[k].includes(j);
        return `<button class="opt ${isOk ? "ok" : ""} ${isBad ? "bad" : ""} ${isCut ? "cut" : ""}" data-act="ans" data-k="${k}" data-j="${j}" ${answered || isBad || isCut ? "disabled" : ""}>${plain(o)}</button>`;
      }).join("");
      body = `<div class="q qcard fire">
          <div class="kick">${t("quizT")} · ${t("qOf")} ${k + 1} ${t("of")} 3</div>
          <p class="qtext">${linkify(q)}</p>
          ${answered || Q.cut[k].length ? "" : `<button class="hintb" data-act="usehint">${t("useHint")} · ${S.hints || 0}</button>`}
          <div class="opts">${ob}</div>
          ${Q.msg[k] ? `<p class="fb ${Q.cls[k]}">${Q.msg[k]}</p>` : ""}
        </div>`;
      const last = k === 2, passed = Q.ok.every(Boolean) || gameOpen(i);
      nav = `<button class="ghost" data-act="pg" data-d="-1">${t("prev")}</button>
        ${!last ? `<button class="btn" data-act="pg" data-d="1" ${answered ? "" : "disabled"}>${t("nextQ")}</button>`
          : passed ? `<button class="btn gold" data-act="game" data-i="${i}">${t("toTask")}</button>`
          : `<span class="tip">${t("quizLeft")}</span>`}`;
    }
    return `<section class="band lesson">
      <button class="ghost back" data-act="map">${t("back")}</button>
      <div class="kick">${t("arena")} ${i + 1} · ${t("lesson")}</div>
      <h2>${d.t}</h2>
      <div class="dots" aria-hidden="true">${dots}</div>
      <div class="stage"><div class="slide ${anim}">${body}</div></div>
      <div class="pnav">${nav}</div>
      <p class="arts"><b>${t("artsT")}</b> ${artsOf(i).map(n => linkify("[[" + n + "]]")).join(" · ")}</p>
    </section>`;
  }

  function answer(k, j) {
    const i = Q.i;
    if (Q.ok[k] || !canAct()) return;
    if (L[i].qa[k] === j) {
      Q.ok[k] = true;
      const key = "q" + i + "_" + k;
      if (!S.paid[key]) { S.paid[key] = 1; addCoins(COIN_QUIZ); Q.msg[k] = t("qOk"); }
      else Q.msg[k] = t("qOkNo");
      Q.cls[k] = "ok";
      sfx("ok"); cheer();
      const justDone = Q.ok.every(Boolean) && !S.done["q" + i];
      if (Q.ok.every(Boolean)) S.done["q" + i] = true;
      save();
      if (justDone) setTimeout(() => celebrate({ title: t("celLT"), text: t("celLP"),
        btns: `<button class="btn gold" data-act="game" data-i="${i}">${t("toTask")}</button><button class="ghost" data-act="celclose">${t("stay")}</button>` }), 1500);
      // следующий вопрос перелистывается сам
      if (k < 2) { const at = Q.page; setTimeout(() => { if (V.n === "lesson" && Q.page === at) flip(1); }, 1700); }
    } else {
      Q.bad[k].push(j);
      Q.msg[k] = t("qBad"); Q.cls[k] = "bad";
      sfx("bad"); loseLife();
      mentorSay(fillT("mQuiz", { x: plain(lz(i).q[k][1][j]), a: plain(lz(i).q[k][1][L[i].qa[k]]) }), false);
    }
    render();
  }

  /* ---- Ментор (оригинальный персонаж) ---- */
  function mentorSVG(happy) {
    return `<img class="mentor-img ${happy ? "happy" : "idle"}" src="${happy ? "img/mentor-happy.webp" : "img/mentor.webp"}" alt="${t("mentor")}" draggable="false">`;
  }
  let cheerT, typeT;
  // ментор появляется и печатает фразу как печатная машинка; happy — жест «класс», иначе — объясняет ошибку
  function mentorSay(msg, happy) {
    const c = $("#cheer"), txt = $("#cheerTxt");
    $("#cheerFig").innerHTML = mentorSVG(happy);
    c.classList.toggle("warn", !happy);
    c.hidden = true; void c.offsetWidth; c.hidden = false;
    clearTimeout(cheerT); clearInterval(typeT);
    txt.textContent = ""; txt.classList.add("typing");
    let n = 0;
    typeT = setInterval(() => {
      n++; txt.textContent = msg.slice(0, n);
      if (n % 3 === 0) sfx("type");
      if (n >= msg.length) { clearInterval(typeT); txt.classList.remove("typing"); cheerT = setTimeout(() => { c.hidden = true; }, happy ? 2200 : 3600 + msg.length * 12); }
    }, RM ? 1 : (happy ? 42 : 30));
  }
  const cheer = () => mentorSay(t("cheer"), true);
  // видео: перебираем способы подключения, пока плеер не сможет его воспроизвести
  //   1) blob-ссылка  2) data-ссылка  3) файл рядом со страницей
  const VIDEO_FILE = "video/intro-voice.mp4";
  let vidSources = null, vidBytes = null;
  function videoSources() {
    if (vidSources) return vidSources;
    const getBytes = () => vidBytes ? Promise.resolve(vidBytes)
      : (window.VIDEO_B64 ? Promise.resolve(Uint8Array.from(atob(window.VIDEO_B64), ch => ch.charCodeAt(0)))
        : fetch(VIDEO_FILE).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); }).then(ab => new Uint8Array(ab)))
        .then(u8 => (vidBytes = u8));
    vidSources = [
      () => getBytes().then(u8 => URL.createObjectURL(new Blob([u8], { type: "video/mp4" }))),
      () => window.VIDEO_B64 ? Promise.resolve("data:video/mp4;base64," + window.VIDEO_B64)
        : getBytes().then(u8 => { let bin = ""; for (let k = 0; k < u8.length; k += 32768) bin += String.fromCharCode.apply(null, u8.subarray(k, k + 32768)); return "data:video/mp4;base64," + btoa(bin); }),
      () => Promise.resolve(VIDEO_FILE)
    ];
    return vidSources;
  }
  let vidTry = 0, vidUrl = null;
  function setVidStatus(msg) { const st = $("#vidStatus"); if (st) { st.hidden = !msg; st.innerHTML = msg || ""; } }
  function loadIntroVideo(next) {
    const v = $("#introVideo"); if (!v) return;
    if (!next && vidUrl) { if (v.getAttribute("src") !== vidUrl) v.src = vidUrl; bindVideo(v); return; }
    const list = videoSources();
    if (vidTry >= list.length) {
      setVidStatus(`${t("vidFail")} <a href="${VIDEO_FILE}" target="_blank" rel="noopener">${t("vidOpen")}</a>`);
      return;
    }
    const k = vidTry;
    list[k]().then(u => { vidUrl = u; const el = $("#introVideo"); if (el) { el.src = u; el.preload = "metadata"; el.load(); bindVideo(el); } })
      .catch(() => { vidTry = k + 1; loadIntroVideo(true); });
  }
  function bindVideo(v) {
    if (v.dataset.bound) return; v.dataset.bound = "1";
    v.addEventListener("error", () => { vidTry++; vidUrl = null; loadIntroVideo(true); });
    v.addEventListener("loadedmetadata", () => setVidStatus(""));
    v.addEventListener("play", () => { const pb = $("#vidPlay"); if (pb) pb.hidden = true; try { if (!song.paused) song.pause(); } catch (e) {} });
  }
  /* ---- панель управления видео: перемотка, скорость, субтитры ---- */
  // SUBS[lang] = [[начало, конец, "текст"], ...] — заполняется, когда есть текст озвучки
  const SUBS = { ru: [], en: [], kk: [] };
  let subsOn = false;
  try { subsOn = localStorage.getItem("cg-subs") === "1"; } catch (e) {}
  function vidUI() {
    const v = $("#introVideo"); if (!v) return;
    const d = v.duration || 0, c = v.currentTime || 0;
    const sk = $("#vSeek"); if (sk && !sk.dragging) sk.value = d ? Math.round(c / d * 1000) : 0;
    const tm = $("#vTime"); if (tm) tm.textContent = `${fmt(c)} / ${fmt(d)}`;
    const pb = $("#vbPlay"); if (pb) pb.textContent = v.paused ? "▶" : "❚❚";
    const cc = $("#vbCC"); if (cc) { cc.setAttribute("aria-pressed", subsOn); cc.classList.toggle("on", subsOn); }
    const sub = $("#vSub");
    if (sub) {
      const list = SUBS[S.lang] && SUBS[S.lang].length ? SUBS[S.lang] : SUBS.ru;
      const cue = subsOn ? list.find(q => c >= q[0] && c < q[1]) : null;
      sub.hidden = !cue; if (cue && sub.textContent !== cue[2]) sub.textContent = cue[2];
    }
  }
  function bindVidBar() {
    const v = $("#introVideo"); if (!v || v.dataset.bar) return; v.dataset.bar = "1";
    ["timeupdate", "play", "pause", "loadedmetadata", "seeked", "ratechange"].forEach(ev => v.addEventListener(ev, vidUI));
    const sk = $("#vSeek");
    sk.addEventListener("input", () => { sk.dragging = true; if (v.duration) { v.currentTime = sk.value / 1000 * v.duration; vidUI(); } });
    sk.addEventListener("change", () => { sk.dragging = false; });
    v.addEventListener("keydown", e => { if (e.key === "ArrowLeft") { v.currentTime = Math.max(0, v.currentTime - 5); e.preventDefault(); } if (e.key === "ArrowRight") { v.currentTime = Math.min(v.duration || 0, v.currentTime + 5); e.preventDefault(); } });
    vidUI();
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-vid]"); if (!b) return;
    const v = $("#introVideo"); if (!v) return;
    const a = b.dataset.vid;
    if (a === "back") v.currentTime = Math.max(0, v.currentTime - 10);
    if (a === "fwd") v.currentTime = Math.min(v.duration || 0, v.currentTime + 10);
    if (a === "toggle") { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }
    if (a === "rate") { const r = [1, 1.25, 1.5, .75], n = r[(r.indexOf(v.playbackRate) + 1) % r.length]; v.playbackRate = n; b.textContent = n + "×"; }
    if (a === "cc") {
      subsOn = !subsOn; try { localStorage.setItem("cg-subs", subsOn ? "1" : "0"); } catch (err) {}
      if (subsOn && !SUBS.ru.length) toast(t("vNoSubs"));
    }
    vidUI();
  });

  // большая кнопка «смотреть»: запускает видео и показывает причину, если браузер отказал
  document.addEventListener("click", e => {
    const b = e.target.closest("#vidPlay"); if (!b) return;
    const v = $("#introVideo"); if (!v) return;
    b.hidden = true;
    const p = v.play();
    if (p && p.catch) p.catch(err => {
      if (err && err.name === "NotSupportedError") { vidTry++; vidUrl = null; loadIntroVideo(true); setTimeout(() => v.play().catch(() => {}), 600); }
      else setVidStatus(`${t("vidFail")} (${err && err.name || "?"}) <a href="${VIDEO_FILE}" target="_blank" rel="noopener">${t("vidOpen")}</a>`);
    });
  });

  // ментор у видео: фраза печатается, когда блок попадает в поле зрения
  let introT, introObs;
  function introSay() {
    const el = $("#introSay"); if (!el) return;
    const msg = t("vidSay");
    const start = () => {
      clearInterval(introT); el.textContent = ""; el.classList.add("typing"); let n = 0;
      introT = setInterval(() => { n++; el.textContent = msg.slice(0, n); if (n >= msg.length) { clearInterval(introT); el.classList.remove("typing"); } }, RM ? 1 : 38);
    };
    if (introSay.done === S.lang) { el.textContent = msg; return; }
    if (introObs) introObs.disconnect();
    introObs = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { introObs.disconnect(); introSay.done = S.lang; start(); } }, { threshold: .4 });
    introObs.observe(el);
  }
  const fillT = (k, o) => t(k).replace(/\{(\w+)\}/g, (m, x) => o[x]);

  /* ---- звуковые эффекты игр (Web Audio, без файлов) ---- */
  function sfx(kind) {
    initBeep(); if (!bctx) return;
    try {
      const now = bctx.currentTime, sr = bctx.sampleRate, out = bctx.destination;
      const tone = (f, at, dur, type, vol) => {
        const o = bctx.createOscillator(), g = bctx.createGain();
        o.type = type || "sine"; o.frequency.setValueAtTime(f, now + at);
        g.gain.setValueAtTime(0, now + at); g.gain.linearRampToValueAtTime(vol || .15, now + at + .01); g.gain.exponentialRampToValueAtTime(.001, now + at + dur);
        o.connect(g); g.connect(out); o.start(now + at); o.stop(now + at + dur + .02); return o;
      };
      const noise = (dur, f1, f2, q, vol, shape) => {
        const len = Math.floor(sr * dur), buf = bctx.createBuffer(1, len, sr), ch = buf.getChannelData(0);
        for (let n = 0; n < len; n++) ch[n] = (Math.random() * 2 - 1) * shape(n / len, n);
        const src = bctx.createBufferSource(), bp = bctx.createBiquadFilter(), g = bctx.createGain();
        src.buffer = buf; bp.type = "bandpass"; bp.Q.value = q; bp.frequency.setValueAtTime(f1, now); bp.frequency.exponentialRampToValueAtTime(f2, now + dur);
        g.gain.value = vol; src.connect(bp); bp.connect(g); g.connect(out); src.start(now);
      };
      if (kind === "ok") { tone(660, 0, .18, "triangle", .14); tone(990, .09, .3, "sine", .14); }
      else if (kind === "bad") { const o = tone(220, 0, .32, "sawtooth", .07); o.frequency.exponentialRampToValueAtTime(110, now + .3); tone(160, .02, .3, "square", .04); }
      else if (kind === "click") { noise(.03, 2500, 1800, 2, .45, k => Math.pow(1 - k, 4)); tone(1400, 0, .03, "square", .03); }
      else if (kind === "type") { noise(.018, 3200, 2600, 3, .12, k => Math.pow(1 - k, 5)); }
      else if (kind === "swipe") { noise(.28, 500, 3800, .9, .55, k => Math.sin(Math.PI * k) * (1 - k * .3)); }
      else if (kind === "pencil") {
        // шуршание грифеля: шум с мелкой дрожью амплитуды
        noise(.6, 3800, 2600, 2.2, .5, (k, n) => (.45 + .55 * Math.abs(Math.sin(n / 210))) * Math.min(1, k * 12) * Math.min(1, (1 - k) * 8) * (.6 + .4 * Math.random()));
      }
    } catch (e) {}
  }

  /* ---- мини-игры с таймером: 5 режимов на одних и тех же данных урока ---- */
  const MODES = ["sort", "swipe", "keys", "memory", "lines"];
  const DEF_MODE = ["sort", "swipe", "keys", "memory", "lines"];   // режим по умолчанию для уроков 1–5

  // пары «категория — описание» для мемори и линий: первая карточка каждой колонки (до 6 пар)
  const pairsOf = i => L[i].ru.g.B.map((_, b) => ({ b, c: L[i].gb.indexOf(b) })).filter(p => p.c >= 0).slice(0, 6);

  function startGame(i, mode) {
    mode = mode || (Gm && Gm.i === i && Gm.mode) || DEF_MODE[i] || "sort";
    const gb = L[i].gb, cards = shuffle(gb.map((_, c) => c));
    Gm = { i, mode, t0: Date.now(), res: null, beeped: false, badB: -1, shake: -1 };
    if (mode === "sort" || mode === "keys") { Gm.order = cards; Gm.placed = {}; Gm.sel = null; Gm.pos = 0; }
    if (mode === "swipe") {
      // для каждой карточки — утверждение «относится к колонке X?», верное примерно в половине случаев
      Gm.deck = cards.map(c => {
        const right = Math.random() < .5, nB = L[i].ru.g.B.length;
        let b = gb[c];
        if (!right) { const others = [...Array(nB).keys()].filter(x => x !== gb[c]); b = others[Math.floor(Math.random() * others.length)]; }
        return { c, b, truth: right };
      });
      Gm.pos = 0; Gm.fb = "";
    }
    if (mode === "memory") {
      Gm.pairs = pairsOf(i);
      Gm.tiles = shuffle(Gm.pairs.flatMap((p, k) => [{ k, kind: "B" }, { k, kind: "C" }]));
      Gm.open = []; Gm.matched = new Set(); Gm.lock = false;
    }
    if (mode === "lines") {
      Gm.pairs = pairsOf(i);
      Gm.right = shuffle(Gm.pairs.map((_, k) => k));
      Gm.selL = -1; Gm.done = new Set();
    }
    initBeep();
  }
  const elapsed = () => Gm.res ? Gm.res.el : (Date.now() - Gm.t0) / 1000;
  const total = () => ({ sort: L[Gm.i].gb.length, keys: L[Gm.i].gb.length, swipe: Gm.deck ? Gm.deck.length : 0,
    memory: Gm.pairs ? Gm.pairs.length : 0, lines: Gm.pairs ? Gm.pairs.length : 0 })[Gm.mode];
  const doneCount = () => ({ sort: () => Object.keys(Gm.placed).length, keys: () => Object.keys(Gm.placed).length,
    swipe: () => Gm.pos, memory: () => Gm.matched.size, lines: () => Gm.done.size })[Gm.mode]();
  function checkWin() { if (!Gm.res && doneCount() >= total()) finishGame(); }

  function gameView() {
    const i = Gm.i, d = lz(i).g, gb = L[i].gb, M = t("modes");
    const tabs = MODES.map(m => `<button class="mtab ${Gm.mode === m ? "on" : ""}" data-act="mode" data-m="${m}">${M[m][0]}</button>`).join("");
    let res = "";
    if (Gm.res && !Gm.res.win) res = `<div class="res lose fire"><h3>${t("timeUp")}</h3>
      <div class="row"><button class="btn" data-act="game" data-i="${i}">${t("again")}</button><button class="ghost" data-act="map">${t("toMap")}</button></div></div>`;
    if (Gm.res && Gm.res.win) res = `<div class="res win fire"><h3>${t("winT")}</h3><p>${t("inTime")}${fmt(Gm.res.el)}</p>
      <div class="row"><button class="btn" data-act="game" data-i="${i}">${t("again")}</button><button class="ghost" data-act="map">${t("toMap")}</button></div></div>`;
    let body = "";
    const B = d.B.map(plain), C = d.C.map(plain);

    if (Gm.mode === "sort") {
      const buckets = B.map((b, k) => {
        const inside = Object.keys(Gm.placed).filter(c => Gm.placed[c] === k).map(c => `<span>${C[c]}</span>`).join("");
        return `<div class="bk ${Gm.badB === k ? "shake" : ""}" data-act="bucket" data-b="${k}" role="button" tabindex="0"><b>${b}</b><div class="in">${inside}</div></div>`;
      }).join("");
      const pool = Gm.order.filter(c => !(c in Gm.placed))
        .map(c => `<button class="cd drag ${Gm.sel === c ? "sel" : ""}" data-act="card" data-c="${c}">${C[c]}</button>`).join("");
      body = `<div class="buckets ${Gm.sel !== null ? "armed" : ""}">${buckets}</div><div class="pool">${pool}</div>`;
    }

    if (Gm.mode === "keys") {
      const left = Gm.order.filter(c => !(c in Gm.placed)), cur = left[0];
      body = `<div class="keys-stage">
          <div class="kcard ${Gm.shake >= 0 ? "shake" : ""}" aria-live="polite">${cur !== undefined ? C[cur] : ""}</div>
          <div class="kbtns">${B.map((b, k) => `<button class="kbtn" data-act="key" data-b="${k}"><kbd>${k + 1}</kbd><span>${b}</span></button>`).join("")}</div>
        </div>`;
    }

    if (Gm.mode === "swipe") {
      const it = Gm.deck[Gm.pos];
      body = `<div class="swipe-stage">
          ${it ? `<div class="scard" id="scard"><p class="s-c">${C[it.c]}</p><p class="s-q">${t("swipeQ")} <b>«${B[it.b]}»</b>?</p>
            <span class="s-no">${t("no")}</span><span class="s-yes">${t("yes")}</span></div>` : ""}
          <p class="s-fb" aria-live="polite">${Gm.fb || ""}</p>
          <div class="s-btns"><button class="btn ghostred" data-act="swipe" data-v="0">← ${t("no")}</button><button class="btn" data-act="swipe" data-v="1">${t("yes")} →</button></div>
        </div>`;
    }

    if (Gm.mode === "memory") {
      body = `<div class="mem">${Gm.tiles.map((tl, n) => {
        const p = Gm.pairs[tl.k], txt = tl.kind === "B" ? B[p.b] : C[p.c];
        const up = Gm.open.includes(n) || Gm.matched.has(tl.k);
        return `<button class="tile ${up ? "up" : ""} ${Gm.matched.has(tl.k) ? "got" : ""} ${tl.kind === "B" ? "tb" : "tc"}" data-act="tile" data-n="${n}" aria-label="${up ? txt : "?"}">
          <span class="tin"><span class="tf"><i>?</i></span><span class="tbk">${txt}</span></span></button>`;
      }).join("")}</div>`;
    }

    if (Gm.mode === "lines") {
      body = `<div class="lines" id="lines">
          <div class="lcol">${Gm.pairs.map((p, k) => `<button class="lit ${Gm.selL === k ? "sel" : ""} ${Gm.done.has(k) ? "got" : ""}" data-act="lineL" data-k="${k}" id="lL${k}">${B[p.b]}</button>`).join("")}</div>
          <svg class="lsvg" id="lsvg" aria-hidden="true"></svg>
          <div class="lcol">${Gm.right.map(k => `<button class="lit r ${Gm.done.has(k) ? "got" : ""} ${Gm.shake === k ? "shake" : ""}" data-act="lineR" data-k="${k}" id="lR${k}">${C[Gm.pairs[k].c]}</button>`).join("")}</div>
        </div>`;
    }

    void gb;
    return `<section class="band">
      <button class="ghost back" data-act="map">${t("back")}</button>
      <div class="game-top">
        <div>
          <div class="kick">${t("arena")} ${i + 1} · ${t("task")} · ${doneCount()} / ${total()}</div>
          <h2>${plain(d.t)}</h2>
        </div>
        <div class="timer" id="timer">
          <svg viewBox="0 0 100 100"><circle class="t-bg" cx="50" cy="50" r="44"/><circle class="t-fg" id="tfg" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg>
          <b id="tTxt">${fmt(GAME_SEC - elapsed())}</b>
        </div>
      </div>
      <div class="mtabs" role="tablist" aria-label="${t("modeL")}">${tabs}</div>
      ${res}
      <p class="instr"><b>${M[Gm.mode][0]}.</b> ${M[Gm.mode][1]} <b>${t("hintL")}</b>${plain(d.h)}</p>
      ${Gm.res ? "" : `<button class="hintb" data-act="usehint">${t("useHint")} · ${S.hints || 0}</button>`}
      ${body}
    </section>`;
  }

  function afterGameRender() {
    if (Gm && Gm.mode === "lines") drawLines();
    if (Gm && Gm.mode === "swipe") bindSwipe();
  }

  function updTimer() {
    const el = $("#timer"); if (!el || !Gm) return;
    const e = elapsed(), left = GAME_SEC - e;
    $("#tTxt").textContent = fmt(left);
    $("#tfg").setAttribute("stroke-dashoffset", (276.5 * Math.min(1, e / GAME_SEC)).toFixed(1));
    el.classList.toggle("hot", e > FAST_SEC);
  }

  /* — перетаскивание / выбор карточки — */
  function pickCard(c) { if (Gm.res) return; Gm.sel = Gm.sel === c ? null : c; Gm.badB = -1; render(); }
  function dropTo(b) {
    if (Gm.res) return;
    if (Gm.sel === null) { toast(t("pick")); return; }
    if (!canAct()) return;
    const c = Gm.sel;
    const G2 = lz(Gm.i).g;
    if (L[Gm.i].gb[c] === b) { Gm.placed[c] = b; Gm.sel = null; Gm.badB = -1; sfx("ok"); checkWin(); }
    else { Gm.badB = b; sfx("bad"); loseLife(); mentorSay(fillT("mSort", { c: plain(G2.C[c]), b: plain(G2.B[L[Gm.i].gb[c]]), x: plain(G2.B[b]) }), false); }
    render();
  }
  // настоящее перетаскивание мышью или пальцем
  let drag = null, dragEnded = 0;
  document.addEventListener("pointerdown", e => {
    const cd = e.target.closest(".cd.drag"); if (!cd || V.n !== "game" || !Gm || Gm.mode !== "sort" || Gm.res) return;
    drag = { c: +cd.dataset.c, x: e.clientX, y: e.clientY, el: cd, ghost: null };
  });
  document.addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
      const r = drag.el.getBoundingClientRect();
      drag.ghost = drag.el.cloneNode(true); drag.ghost.className = "cd ghostcard";
      drag.ghost.style.width = r.width + "px"; drag.dx = e.clientX - r.left; drag.dy = e.clientY - r.top;
      document.body.appendChild(drag.ghost); drag.el.classList.add("lifted");
    }
    if (drag.ghost) {
      e.preventDefault();
      drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px) rotate(-3deg)`;
      document.querySelectorAll(".bk").forEach(b => b.classList.remove("over"));
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const bk = under && under.closest(".bk"); if (bk) bk.classList.add("over");
    }
  }, { passive: false });
  document.addEventListener("pointerup", e => {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.ghost) return;
    d.ghost.remove(); dragEnded = Date.now();
    const under = document.elementFromPoint(e.clientX, e.clientY), bk = under && under.closest(".bk");
    if (bk) { Gm.sel = d.c; dropTo(+bk.dataset.b); } else render();
  });

  /* — горячие клавиши — */
  function keyAnswer(b) {
    if (Gm.res || !canAct()) return;
    const left = Gm.order.filter(c => !(c in Gm.placed)), c = left[0]; if (c === undefined) return;
    sfx("click");
    const G2 = lz(Gm.i).g;
    if (L[Gm.i].gb[c] === b) { Gm.placed[c] = b; Gm.shake = -1; setTimeout(() => sfx("ok"), 40); checkWin(); }
    else { Gm.shake = b; setTimeout(() => sfx("bad"), 40); loseLife(); setTimeout(() => { Gm.shake = -1; }, 400);
      mentorSay(fillT("mSort", { c: plain(G2.C[c]), b: plain(G2.B[L[Gm.i].gb[c]]), x: plain(G2.B[b]) }), false); }
    render();
  }

  /* — свайп — */
  function swipeAnswer(v) {
    if (Gm.res || !canAct()) return;
    const it = Gm.deck[Gm.pos]; if (!it) return;
    const ok = (v === 1) === it.truth, B = lz(Gm.i).g.B.map(plain);
    Gm.fb = ok ? `<span class="okc">${t("right")}</span>` : `<span class="badc">${t("wrongA")}«${B[L[Gm.i].gb[it.c]]}»</span>`;
    const card = $("#scard");
    if (card) { card.classList.add(v ? "fly-r" : "fly-l"); }
    sfx("swipe");
    setTimeout(() => sfx(ok ? "ok" : "bad"), 230);
    if (!ok) {
      loseLife();
      const C2 = plain(lz(Gm.i).g.C[it.c]), right = B[L[Gm.i].gb[it.c]];
      mentorSay(it.truth ? fillT("mSwipeYes", { c: C2, b: right }) : fillT("mSwipeNo", { c: C2, b: right, x: B[it.b] }), false);
    }
    setTimeout(() => { Gm.pos++; checkWin(); render(); }, 260);
  }
  function bindSwipe() {
    const card = $("#scard"); if (!card) return;
    let sx = null;
    card.addEventListener("pointerdown", e => { sx = e.clientX; card.setPointerCapture(e.pointerId); card.style.transition = "none"; });
    card.addEventListener("pointermove", e => {
      if (sx === null) return;
      const dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
      card.classList.toggle("lean-r", dx > 40); card.classList.toggle("lean-l", dx < -40);
    });
    card.addEventListener("pointerup", e => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null; card.style.transition = "";
      if (dx > 90) swipeAnswer(1); else if (dx < -90) swipeAnswer(0);
      else { card.style.transform = ""; card.classList.remove("lean-r", "lean-l"); }
    });
  }

  /* — мемори с 3D-переворотом: карточки переворачиваются на месте, без перерисовки — */
  const tileEl = n => document.querySelector(`.tile[data-n="${n}"]`);
  function turn(n, up) {
    const el = tileEl(n); if (!el) return;
    el.classList.remove("flipping"); void el.offsetWidth; el.classList.add("flipping");
    el.classList.toggle("up", up);
    el.setAttribute("aria-label", up ? el.querySelector(".tbk").textContent : "?");
    setTimeout(() => el.classList.remove("flipping"), 650);
  }
  function memCount() { const k = $(".game-top .kick"); if (k) k.textContent = `${t("arena")} ${Gm.i + 1} · ${t("task")} · ${doneCount()} / ${total()}`; }
  function flipTile(n) {
    if (Gm.res || Gm.lock || Gm.open.includes(n) || Gm.matched.has(Gm.tiles[n].k)) return;
    initBeep();
    Gm.open.push(n); turn(n, true); cardSound("flip");
    if (Gm.open.length === 2) {
      const [x, y] = Gm.open, a = Gm.tiles[x], b = Gm.tiles[y];
      Gm.lock = true;
      if (a.k === b.k && a.kind !== b.kind) {
        Gm.matched.add(a.k); Gm.open = [];
        setTimeout(() => {
          [x, y].forEach(m => { const el = tileEl(m); if (el) el.classList.add("got"); });
          cardSound("match"); memCount(); Gm.lock = false;
          checkWin(); if (Gm.res) render();
        }, 520);
      } else {
        setTimeout(() => { [x, y].forEach(m => { const el = tileEl(m); if (el) el.classList.add("miss"); }); cardSound("miss"); }, 560);
        setTimeout(() => {
          [x, y].forEach(m => { const el = tileEl(m); if (el) el.classList.remove("miss"); turn(m, false); });
          cardSound("flip"); Gm.open = []; Gm.lock = false;
        }, 1150);
      }
    }
  }
  // звуки карточек: шорох переворота, «дзынь» пары и глухой стук промаха
  function cardSound(kind) {
    if (!bctx) return;
    try {
      const now = bctx.currentTime, sr = bctx.sampleRate;
      if (kind === "flip") {
        const len = Math.floor(sr * .12), buf = bctx.createBuffer(1, len, sr), ch = buf.getChannelData(0);
        for (let n = 0; n < len; n++) { const k = n / len; ch[n] = (Math.random() * 2 - 1) * Math.sin(Math.PI * k) * (1 - k * .5); }
        const src = bctx.createBufferSource(), bp = bctx.createBiquadFilter(), g = bctx.createGain();
        src.buffer = buf; bp.type = "bandpass"; bp.Q.value = 1.4;
        bp.frequency.setValueAtTime(900, now); bp.frequency.exponentialRampToValueAtTime(4200, now + .1);
        g.gain.value = .5; src.connect(bp); bp.connect(g); g.connect(bctx.destination); src.start(now);
        // «щелчок» карточки о стол в конце переворота
        const c = bctx.createOscillator(), cg = bctx.createGain();
        c.type = "triangle"; c.frequency.setValueAtTime(320, now + .11); c.frequency.exponentialRampToValueAtTime(120, now + .16);
        cg.gain.setValueAtTime(0, now + .11); cg.gain.linearRampToValueAtTime(.22, now + .115); cg.gain.exponentialRampToValueAtTime(.001, now + .17);
        c.connect(cg); cg.connect(bctx.destination); c.start(now + .11); c.stop(now + .18);
      } else if (kind === "match") {
        [784, 1175].forEach((f, k) => {
          const o = bctx.createOscillator(), g = bctx.createGain(), at = now + k * .09;
          o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.16, at + .01); g.gain.exponentialRampToValueAtTime(.001, at + .35);
          o.connect(g); g.connect(bctx.destination); o.start(at); o.stop(at + .36);
        });
      } else {
        const o = bctx.createOscillator(), g = bctx.createGain();
        o.type = "square"; o.frequency.setValueAtTime(150, now); o.frequency.exponentialRampToValueAtTime(90, now + .14);
        g.gain.setValueAtTime(.07, now); g.gain.exponentialRampToValueAtTime(.001, now + .16);
        o.connect(g); g.connect(bctx.destination); o.start(now); o.stop(now + .17);
      }
    } catch (e) {}
  }

  /* — соедини линиями — */
  function lineLeft(k) { if (Gm.res || Gm.done.has(k)) return; Gm.selL = Gm.selL === k ? -1 : k; render(); }
  function lineRight(k) {
    if (Gm.res || Gm.done.has(k)) return;
    if (Gm.selL < 0) { toast(t("pickL")); return; }
    if (!canAct()) return;
    const G2 = lz(Gm.i).g;
    if (k === Gm.selL) { Gm.done.add(k); Gm.selL = -1; Gm.shake = -1; sfx("pencil"); setTimeout(() => sfx("ok"), 600); setTimeout(() => { checkWin(); if (Gm.res) render(); }, 650); }
    else {
      Gm.shake = k; sfx("bad"); loseLife(); setTimeout(() => { Gm.shake = -1; }, 450);
      const pl = Gm.pairs[Gm.selL], pr = Gm.pairs[k];
      mentorSay(fillT("mLines", { l: plain(G2.B[pl.b]), cl: plain(G2.C[pl.c]), r: plain(G2.C[pr.c]), lr: plain(G2.B[pr.b]) }), false);
    }
    render();
  }
  function drawLines() {
    const svg = $("#lsvg"), box = $("#lines"); if (!svg || !box) return;
    const R = box.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    svg.innerHTML = [...Gm.done].map(k => {
      const a = $("#lL" + k).getBoundingClientRect(), b = $("#lR" + k).getBoundingClientRect();
      const x1 = a.right - R.left, y1 = a.top + a.height / 2 - R.top, x2 = b.left - R.left, y2 = b.top + b.height / 2 - R.top, mx = (x1 + x2) / 2;
      return `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" class="lpath"/><circle cx="${x1}" cy="${y1}" r="4" class="ldot"/><circle cx="${x2}" cy="${y2}" r="4" class="ldot"/>`;
    }).join("");
  }
  addEventListener("resize", () => { if (V.n === "game" && Gm && Gm.mode === "lines") drawLines(); });

  /* — подсказка в любом режиме: один верный шаг — */
  function hintStep() {
    const gb = L[Gm.i].gb;
    if (Gm.mode === "sort" || Gm.mode === "keys") { const c = Gm.order.find(x => !(x in Gm.placed)); if (c === undefined) return false; Gm.placed[c] = gb[c]; Gm.sel = null; }
    else if (Gm.mode === "swipe") { const it = Gm.deck[Gm.pos]; if (!it) return false; Gm.fb = `<span class="okc">${it.truth ? t("yes") : t("no")}</span>`; Gm.pos++; }
    else if (Gm.mode === "memory") { const k = Gm.pairs.findIndex((_, x) => !Gm.matched.has(x)); if (k < 0) return false; Gm.matched.add(k); Gm.open = []; }
    else if (Gm.mode === "lines") { const k = Gm.pairs.findIndex((_, x) => !Gm.done.has(x)); if (k < 0) return false; Gm.done.add(k); Gm.selL = -1; }
    return true;
  }

  document.addEventListener("keydown", e => {
    if (V.n !== "game" || !Gm || Gm.res || e.target.closest("input,textarea") || !$("#dlg").hidden || !$("#shop").hidden) return;
    if (Gm.mode === "keys" && /^[1-9]$/.test(e.key)) { const b = +e.key - 1; if (b < lz(Gm.i).g.B.length) { e.preventDefault(); keyAnswer(b); } }
    if (Gm.mode === "swipe" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); swipeAnswer(e.key === "ArrowRight" ? 1 : 0); }
  });

  function finishGame() {
    const el = (Date.now() - Gm.t0) / 1000;
    const first = !S.done["g" + Gm.i];
    const reward = first ? (el <= FAST_SEC ? COIN_FAST : COIN_SLOW) : 0;
    S.done["g" + Gm.i] = true; save();
    addCoins(reward);
    Gm.res = { win: true, el, reward };
    burst(innerWidth / 2, innerHeight / 3, 60);
    const i = Gm.i, next = i + 1 < L.length;
    const info = `${t("inTime")}${fmt(el)} · ${reward ? (reward === COIN_FAST ? t("fast") : t("slow")) : t("replay")}`;
    setTimeout(() => celebrate({ title: t("celGT"), say: t("super"),
      text: info + "<br><br>" + (next ? `${t("celInv")} ${i + 2}: <b>«${lz(i + 1).t}»</b>` : `<b>${t("celEnd")}</b>`),
      btns: next ? `<button class="btn gold" data-act="lesson" data-i="${i + 1}">${t("celStart")} ${i + 2} →</button><button class="ghost" data-act="map">${t("toMap")}</button>`
                 : `<button class="btn gold" data-act="map">${t("toMap")}</button>` }), 400);
  }

  /* ---- магазин: жизни и подсказки ---- */
  function renderShop() {
    const n = lives(), heartI = `<svg viewBox="0 0 24 24"><path class="h-on" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
    const bulb = `<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z" fill="#f5d78a" stroke="#a87918" stroke-width="1.5"/></svg>`;
    $("#shopT").textContent = t("shopT");
    $("#shopWallet").innerHTML = `${t("wallet")} <b>${S.coins}</b> · ${t("hintsHave")} <b>${S.hints || 0}</b>`;
    $("#shopItems").innerHTML = `
      <div class="item fire">${heartI}<div><b>${t("buyLife")}</b><p>${t("buyLifeD")}</p></div>
        <button class="btn" data-buy="life" ${n >= MAX_LIVES ? "disabled" : ""}>${n >= MAX_LIVES ? t("fullL") : `${t("buyB")} · ${PRICE_LIFE} ${t("coinsW")}`}</button></div>
      <div class="item fire">${bulb}<div><b>${t("buyHint")}</b><p>${t("buyHintD")}</p></div>
        <button class="btn gold" data-buy="hint">${t("buyB")} · ${PRICE_HINT} ${t("coinsW")}</button></div>`;
  }
  function openShop() { $("#shopMsg").textContent = ""; renderShop(); $("#shop").hidden = false; }
  function buy(what) {
    const price = what === "life" ? PRICE_LIFE : PRICE_HINT;
    if (what === "life" && lives() >= MAX_LIVES) return;
    if (S.coins < price) { $("#shopMsg").textContent = t("noMoney"); return; }
    S.coins -= price;
    if (what === "life") { S.lost.sort((x, y) => x - y); S.lost.shift(); } else S.hints = (S.hints || 0) + 1;
    save(); hdr(); renderShop(); $("#shopMsg").textContent = t("bought");
    burst(innerWidth / 2, innerHeight / 2, 24);
    if (V.n !== "map") render();
  }
  $("#shopBtn").addEventListener("click", openShop);
  $("#shopClose").addEventListener("click", () => { $("#shop").hidden = true; });
  $("#shop").addEventListener("click", e => { const b = e.target.closest("[data-buy]"); if (b) buy(b.dataset.buy); else if (e.target.id === "shop") $("#shop").hidden = true; });
  $("#mBuy").addEventListener("click", () => {
    if (S.coins >= PRICE_LIFE) { buy("life"); $("#modal").hidden = true; } else { $("#modal").hidden = true; openShop(); $("#shopMsg").textContent = t("noMoney"); }
  });

  function useHint() {
    if (!(S.hints > 0)) { openShop(); return; }
    if (V.n === "lesson" && Q) {
      const k = Q.page - nTheory(Q.i); if (k < 0 || Q.ok[k]) return;
      const wrong = [0, 1, 2, 3].filter(j => j !== L[Q.i].qa[k] && !Q.bad[k].includes(j));
      Q.cut[k] = shuffle(wrong).slice(0, 2);
    } else if (V.n === "game" && Gm && !Gm.res) {
      if (!hintStep()) return;
      S.hints--; save(); checkWin(); render(); return;
    } else return;
    S.hints--; save(); render();
  }

  /* ---- поздравление + конфетти ---- */
  function celebrate({ title, text, btns, say }) {
    $("#celFig").innerHTML = mentorSVG(true);
    clearTimeout(cheerT); clearInterval(typeT); $("#cheer").hidden = true;
    const sayEl = $("#celSay"); clearInterval(celebrate.tt);
    sayEl.hidden = !say; sayEl.textContent = "";
    if (say) { sayEl.classList.add("typing"); let n = 0;
      celebrate.tt = setInterval(() => { n++; sayEl.textContent = say.slice(0, n); if (n % 3 === 0) sfx("type");
        if (n >= say.length) { clearInterval(celebrate.tt); sayEl.classList.remove("typing"); } }, RM ? 1 : 45); }
    $("#celT").textContent = title;
    $("#celP").innerHTML = text;
    $("#celBtns").innerHTML = btns;
    const c = $("#celebrate"); c.hidden = false;
    confetti(RM ? 40 : 180);
  }
  /* ---- звуковой сигнал по истечении первой минуты ---- */
  let bctx = null;
  function initBeep() {
    const AC = window.AudioContext || window.webkitAudioContext;
    try { if (!bctx && AC) bctx = new AC(); if (bctx && bctx.state === "suspended") bctx.resume(); } catch (e) {}
  }
  function beep() {
    if (!bctx) return;
    try {
      const now = bctx.currentTime;
      [0, .22].forEach((d, k) => {
        const o = bctx.createOscillator(), g = bctx.createGain();
        o.type = "sine"; o.frequency.value = k ? 660 : 880;
        g.gain.setValueAtTime(0, now + d); g.gain.linearRampToValueAtTime(.18, now + d + .02); g.gain.exponentialRampToValueAtTime(.001, now + d + .2);
        o.connect(g); g.connect(bctx.destination); o.start(now + d); o.stop(now + d + .22);
      });
    } catch (e) {}
  }
  function timeUp() { Gm.res = { win: false, el: GAME_SEC }; loseLife(); render(); }

  /* ================== События интерфейса ================== */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-act]");
    if (!a) return;
    if (a.closest("#celebrate")) $("#celebrate").hidden = true;
    if (a.dataset.act === "celclose") return;
    const act = a.dataset.act, i = +a.dataset.i;
    if (act === "go-map" || act === "map") { e.preventDefault(); go({ n: "map" }); }
    else if ((act === "lesson" || act === "game") && V.n === "map" && document.getElementById("wheel") && i !== (S.wheel || 0)) {
      if (spinning) return;
      initBeep(); S.cur = i; save();
      const arena = $(".arena"); if (arena && arena.getBoundingClientRect().bottom < 0) arena.scrollIntoView({ behavior: "smooth", block: "center" });
      spinWheel(i, () => go({ n: act, i }));
    }
    else if (act === "lesson" && lessonOpen(i)) go({ n: "lesson", i });
    else if (act === "game" && gameOpen(i)) go({ n: "game", i });
    else if (act === "ans") answer(+a.dataset.k, +a.dataset.j);
    else if (act === "pg") flip(+a.dataset.d);
    else if (act === "usehint") useHint();
    else if (act === "card") { if (Date.now() - dragEnded > 300) pickCard(+a.dataset.c); }
    else if (act === "bucket") dropTo(+a.dataset.b);
    else if (act === "mode" && Gm) { startGame(Gm.i, a.dataset.m); render(); }
    else if (act === "key") keyAnswer(+a.dataset.b);
    else if (act === "swipe") swipeAnswer(+a.dataset.v);
    else if (act === "tile") flipTile(+a.dataset.n);
    else if (act === "lineL") lineLeft(+a.dataset.k);
    else if (act === "lineR") lineRight(+a.dataset.k);
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("g.gate[data-act]")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    if (V.n === "lesson" && !e.target.closest("input,textarea") && $("#dlg").hidden) {
      if (e.key === "ArrowRight") flip(1); else if (e.key === "ArrowLeft") flip(-1);
    }
    if (e.key === "Escape") { if (!$("#dlg").hidden) closeDlg(true); if (!$("#modal").hidden) $("#modal").hidden = true; $("#celebrate").hidden = true; $("#shop").hidden = true; }
  });

  document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
    S.lang = b.dataset.lang; save(); applyStatic(); hdr(); render();
    if (!$("#dlg").hidden) $("#dlgOut").innerHTML = "";
  }));

  const sysDark = () => window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  function applyTheme() { root.dataset.theme = S.theme || (sysDark() ? "dark" : "light"); }
  $("#themeBtn").addEventListener("click", () => {
    S.theme = root.dataset.theme === "dark" ? "light" : "dark"; save(); applyTheme();
  });

  let resetArmed = false;
  $("#resetBtn").addEventListener("click", () => {
    if (!resetArmed) { resetArmed = true; applyStatic(); setTimeout(() => { resetArmed = false; applyStatic(); }, 4000); return; }
    resetArmed = false;
    S = { coins: 0, lost: [], done: {}, paid: {}, lang: S.lang, theme: S.theme, wheel: 0, cur: 0, hints: 0 };
    save(); applyStatic(); hdr(); go({ n: "map" });
  });

  /* ---- кольцо прогресса курса (в футере) ---- */
  function ring() {
    const el = $("#ring"); if (!el) return;
    const total = L.length * 2;
    const les = L.filter((_, i) => S.done["q" + i]).length, gam = L.filter((_, i) => S.done["g" + i]).length;
    const got = les + gam, pct = Math.round(got / total * 100), C = 2 * Math.PI * 52;
    el.innerHTML = `<svg viewBox="0 0 140 140" aria-hidden="true">
        <defs><linearGradient id="rgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".5" stop-color="#e0262d"/><stop offset="1" stop-color="#e4b54f"/></linearGradient></defs>
        <circle cx="70" cy="70" r="52" class="rg-bg"/>
        <circle cx="70" cy="70" r="52" class="rg-fg" stroke="url(#rgG)" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - got / total)).toFixed(1)}"/>
        <text x="70" y="66" class="rg-pct">${pct}%</text>
        <text x="70" y="88" class="rg-n">${got} / ${total}</text>
      </svg>
      <div><b class="metal">${t("ringT")}</b><p>${got} ${t("ringS")}</p>
        <p class="rg-row"><span>${t("ringL")}: ${les}/${L.length}</span><span>${t("ringG")}: ${gam}/${L.length}</span></p></div>`;
  }

  /* ---- модальное окно и тост ---- */
  function noLives() { $("#mTxt").textContent = t("reread"); $("#mTime").textContent = fmt(nextRegen()); $("#modal").hidden = false; }
  $("#mClose").addEventListener("click", () => { $("#modal").hidden = true; });
  let toastT;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 1800); }

  /* ---- общий тик: жизни, таймер ---- */
  setInterval(() => {
    hdr();
    if (!$("#modal").hidden) {
      $("#mTime").textContent = t("nextIn") + " " + fmt(nextRegen());
      if (lives() > 0) $("#modal").hidden = true;
    }
    if (V.n === "game" && Gm && !Gm.res) {
      updTimer();
      if (!Gm.beeped && elapsed() >= FAST_SEC) { Gm.beeped = true; beep(); }
      if (elapsed() >= GAME_SEC) timeUp();
    }
  }, 250);

  /* ================== ОГОНЬ (canvas) ================== */
  const cv = $("#fx"), cx = cv.getContext("2d");
  const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); addEventListener("resize", resize);

  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  {
    const s = sprite.getContext("2d"), g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,244,190,1)");
    g.addColorStop(.25, "rgba(255,176,40,.95)");
    g.addColorStop(.55, "rgba(225,45,20,.55)");
    g.addColorStop(1, "rgba(120,0,0,0)");
    s.fillStyle = g; s.fillRect(0, 0, 64, 64);
  }
  const P = [], N = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spark(x, y, dx) {
    P.push({ x, y, vx: dx + rnd(-.8, .8), vy: rnd(-.9, .9), l: 34, m: 34, s: rnd(5, 11), g: .04 });
  }
  const CF = [], CFC = ["#e0262d", "#e4b54f", "#fff3c4", "#b3141c", "#ffffff", "#f59e0b"];
  // торжественные фанфары «трубы»: латунный тембр = пилообразная волна + фильтр + вибрато
  function fanfare() {
    initBeep(); if (!bctx) return;
    try {
      const now = bctx.currentTime + .05, out = bctx.createGain(); out.gain.value = .5; out.connect(bctx.destination);
      const rev = bctx.createDelay(); rev.delayTime.value = .09; const fb = bctx.createGain(); fb.gain.value = .25;
      out.connect(rev); rev.connect(fb); fb.connect(rev); rev.connect(bctx.destination);
      // та-та-та-тааа, затем аккорд
      const notes = [[523.25, 0, .13], [523.25, .16, .13], [523.25, .32, .13], [659.25, .48, .3], [523.25, .82, .14], [659.25, .98, .14], [783.99, 1.14, .9]];
      const horn = (f, at, dur, vol) => {
        [1, 1.003].forEach(det => {
          const o = bctx.createOscillator(), lp = bctx.createBiquadFilter(), g = bctx.createGain(), vib = bctx.createOscillator(), vg = bctx.createGain();
          o.type = "sawtooth"; o.frequency.setValueAtTime(f * det * .97, now + at); o.frequency.linearRampToValueAtTime(f * det, now + at + .04);
          vib.frequency.value = 5.5; vg.gain.value = dur > .4 ? f * .006 : 0; vib.connect(vg); vg.connect(o.frequency);
          lp.type = "lowpass"; lp.Q.value = 2; lp.frequency.setValueAtTime(700, now + at); lp.frequency.linearRampToValueAtTime(f * 4.5, now + at + .06); lp.frequency.linearRampToValueAtTime(f * 3, now + at + dur);
          g.gain.setValueAtTime(0, now + at); g.gain.linearRampToValueAtTime(vol, now + at + .03); g.gain.setValueAtTime(vol * .85, now + at + dur * .8); g.gain.linearRampToValueAtTime(0, now + at + dur + .06);
          o.connect(lp); lp.connect(g); g.connect(out); o.start(now + at); vib.start(now + at); o.stop(now + at + dur + .1); vib.stop(now + at + dur + .1);
        });
      };
      notes.forEach(([f, at, dur]) => horn(f, at, dur, .09));
      // финальный аккорд второй и третьей трубой
      horn(659.25, 1.14, .9, .06); horn(523.25, 1.14, .9, .06); horn(261.63, 1.14, .9, .05);
      // удар литавр
      const k = bctx.createOscillator(), kg = bctx.createGain();
      k.type = "sine"; k.frequency.setValueAtTime(110, now + 1.14); k.frequency.exponentialRampToValueAtTime(55, now + 1.5);
      kg.gain.setValueAtTime(.35, now + 1.14); kg.gain.exponentialRampToValueAtTime(.001, now + 1.7);
      k.connect(kg); kg.connect(bctx.destination); k.start(now + 1.14); k.stop(now + 1.75);
    } catch (e) {}
  }
  function confetti(n) {
    fanfare();
    for (let k = 0; k < n; k++) CF.push({ x: rnd(0, W), y: rnd(-H * .3, 0), vx: rnd(-1.2, 1.2), vy: rnd(1.5, 4), r: rnd(0, 6.28), vr: rnd(-.2, .2),
      w: rnd(6, 11), h: rnd(3, 6), c: CFC[k % CFC.length], l: 320 });
  }
  function flameAt(x, y) {
    P.push({ x, y, vx: rnd(-.4, .4), vy: -rnd(.6, 1.6), l: 30, m: 30, s: rnd(10, 20), g: -.02, fl: 1 });
  }
  function burst(x, y, n) { for (let k = 0; k < n; k++) P.push({ x, y, vx: rnd(-5, 5), vy: rnd(-6, 2), l: 60, m: 60, s: rnd(8, 18), g: .12 }); }
  function edgeFlames() {
    const n = W < 600 ? 3 : 6, w = W < 600 ? 16 : 26;
    for (let k = 0; k < n; k++) {
      for (const side of [0, 1]) {
        P.push({
          x: side ? W - rnd(0, w) : rnd(0, w), y: rnd(0, H + 30),
          vx: (side ? -1 : 1) * rnd(0, .35), vy: -rnd(.7, 2.1),
          l: 0, m: rnd(35, 70), s: rnd(10, 26), g: -.01, fl: 1
        });
        P[P.length - 1].l = P[P.length - 1].m;
      }
    }
  }

  /* ================== СОЙКА ================== */
  const bird = $("#bird"), bsvg = bird.querySelector(".bimg"), nest = $("#nest"), dlg = $("#dlg");
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const pos = { x: 0, y: 0 }, prev = { x: 0, y: 0 };
  let st = "nest", hov = false, dir = 1, lastUp = 0, singUntil = 0, frame = 0;

  function nestSpot() { const r = nest.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 2 }; }
  { const n = nestSpot(); pos.x = prev.x = n.x; pos.y = prev.y = n.y; }

  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  bird.addEventListener("pointerenter", e => {
    hov = true;
    if (st === "nest" && e.pointerType === "mouse") st = "follow";
  });
  bird.addEventListener("pointerleave", () => { hov = false; });
  bird.addEventListener("pointerdown", e => {
    e.preventDefault();
    try { bird.setPointerCapture(e.pointerId); } catch (err) {}
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (st !== "dialog") st = "drag";
  });
  bird.addEventListener("pointerup", e => {
    const now = performance.now();
    if (now - lastUp < 330) { lastUp = 0; openDlg(); return; }
    lastUp = now;
    if (st === "drag") {
      const r = nest.getBoundingClientRect();
      const overNest = e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 30 && e.clientY < r.bottom + 10;
      st = overNest ? "return" : "follow";
    }
  });
  bird.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDlg(); } });
  nest.addEventListener("click", () => closeDlg(true));

  function openDlg() {
    st = "dialog";
    if (pos.y > innerHeight - 60) { pos.y -= 60; }
    dlg.hidden = false;
    $("#dlgOut").innerHTML = "";
    placeDlg();
  }
  function placeDlg() {
    const w = dlg.offsetWidth, h = dlg.offsetHeight;
    let x = pos.x - w / 2, y = pos.y - h - 50;
    if (y < 70) y = pos.y + 50;
    x = Math.max(8, Math.min(innerWidth - w - 8, x));
    y = Math.max(8, Math.min(innerHeight - h - 8, y));
    dlg.style.left = x + "px"; dlg.style.top = y + "px";
  }
  function closeDlg(toNest) {
    dlg.hidden = true;
    stopSong();
    st = toNest ? "return" : "follow";
  }

  /* ---- меню диалога ---- */
  function currentHint() {
    if (V.n === "lesson") return lz(V.i).h;
    if (V.n === "game" && Gm) return lz(Gm.i).g.h;
    return t("hintMap");
  }
  dlg.querySelector(".dlg-menu").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const out = $("#dlgOut"), m = b.dataset.m;
    if (m === "hint") out.innerHTML = `<div class="def">${linkify(currentHint())}</div>`;
    else if (m === "quiz") miniQuestion();
    else if (m === "term") {
      out.innerHTML = `<p class="note">${t("pickTerm")}</p><div class="terms">${G[S.lang].map((g, k) => `<button data-term="${k}">${g[0]}</button>`).join("")}</div><div class="def" id="termDef" hidden></div>`;
    }
    else if (m === "sing") { sing(); }
    else if (m === "nest" || m === "close") { closeDlg(true); return; }
    placeDlg();
  });
  $("#dlgOut").addEventListener("click", e => {
    const tb = e.target.closest("[data-term]");
    if (tb) {
      const k = +tb.dataset.term, d = $("#termDef");
      document.querySelectorAll("#dlgOut [data-term]").forEach(x => x.classList.toggle("on", x === tb));
      d.hidden = false; d.innerHTML = `<b>${G[S.lang][k][0]}</b> — ${linkify(G[S.lang][k][1])}`;
      placeDlg();
      return;
    }
    const mo = e.target.closest(".mopt");
    if (mo) {
      const [i, k, j] = mo.dataset.q.split(",").map(Number);
      const right = L[i].qa[k];
      const fb = $("#miniFb");
      document.querySelectorAll("#dlgOut .mopt").forEach(x => { x.disabled = true; });
      fb.className = "def";
      fb.innerHTML = j === right ? `<b>${t("right")}</b>` : `${t("wrongA")}<b>${plain(lz(i).q[k][1][right])}</b>`;
      fb.hidden = false;
      placeDlg();
    }
  });
  /* ---- Песня сойки: звук из файла song.mp3 (Web Audio + запасной <audio>) ---- */
  const song = $("#song");
  if (window.SONG_B64) song.src = "data:audio/mpeg;base64," + window.SONG_B64;
  let actx = null, songBuf = null, songSrc = null;
  function loadBuf() {
    if (songBuf) return Promise.resolve(songBuf);
    const bytes = window.SONG_B64
      ? Promise.resolve(Uint8Array.from(atob(window.SONG_B64), ch => ch.charCodeAt(0)).buffer)
      : fetch("song.mp3").then(r => { if (!r.ok) throw new Error("no file"); return r.arrayBuffer(); });
    return bytes.then(ab => new Promise((ok, bad) => actx.decodeAudioData(ab, ok, bad))).then(b => (songBuf = b));
  }
  function stopSong() {
    try { if (songSrc) songSrc.stop(); } catch (e) {}
    songSrc = null; song.pause(); singUntil = 0;
  }
  function sing() {
    const out = $("#dlgOut");
    out.innerHTML = `<p>${t("sing")}</p><button class="btn gold" id="stopSong">${t("stop")}</button>`;
    stopSong();
    singUntil = performance.now() + 6000;
    const AC = window.AudioContext || window.webkitAudioContext;
    const viaTag = () => {
      song.currentTime = 0;
      const p = song.play();
      if (p && p.catch) p.catch(() => { singUntil = performance.now() + 2500; out.innerHTML = `<p class="note">${t("noSong")}</p>`; placeDlg(); });
    };
    if (!AC) { viaTag(); return; }
    if (!actx) actx = new AC();
    if (actx.state === "suspended") actx.resume();
    loadBuf().then(buf => {
      songSrc = actx.createBufferSource();
      songSrc.buffer = buf; songSrc.connect(actx.destination);
      songSrc.onended = () => { singUntil = 0; songSrc = null; };
      songSrc.start(0);
      singUntil = performance.now() + buf.duration * 1000;
    }).catch(viaTag);
  }
  song.addEventListener("ended", () => { singUntil = 0; });
  document.addEventListener("click", e => { if (e.target.id === "stopSong") stopSong(); });

  function miniQuestion() {
    const open = L.map((_, i) => i).filter(lessonOpen);
    const i = open[Math.floor(Math.random() * open.length)];
    const k = Math.floor(Math.random() * 3);
    const [q, opts] = lz(i).q[k];
    $("#dlgOut").innerHTML = `<p class="note">${t("miniNote")}</p><p><b>${linkify(q)}</b></p>
      ${opts.map((o, j) => `<button class="mopt" data-q="${i},${k},${j}">${plain(o)}</button>`).join("")}
      <div id="miniFb" hidden></div>`;
  }

  /* ================== Главный цикл анимации ================== */
  function loop() {
    frame++;
    const n = nestSpot();
    let tx = pos.x, ty = pos.y, ease = .1;
    if (st === "nest") { tx = n.x; ty = n.y; ease = 1; }
    else if (st === "follow") { if (!hov) { tx = mouse.x - 64; ty = mouse.y - 48; } ease = .07; }
    else if (st === "drag") { tx = mouse.x; ty = mouse.y; ease = .45; }
    else if (st === "return") {
      tx = n.x; ty = n.y; ease = .09;
      if (Math.hypot(pos.x - n.x, pos.y - n.y) < 3) st = "nest";
    }
    pos.x += (tx - pos.x) * ease; pos.y += (ty - pos.y) * ease;
    pos.x = Math.max(20, Math.min(innerWidth - 20, pos.x));
    pos.y = Math.max(20, Math.min(innerHeight - 10, pos.y));
    const vx = pos.x - prev.x, vy = pos.y - prev.y, sp = Math.hypot(vx, vy);
    prev.x = pos.x; prev.y = pos.y;
    if (vx > .4) dir = 1; else if (vx < -.4) dir = -1;
    const flying = st !== "nest";
    bird.classList.toggle("fly", flying);
    bird.classList.toggle("slow", flying && sp < .6);
    bird.classList.toggle("idle", !flying);
    bird.classList.toggle("sing", performance.now() < singUntil);
    bird.style.transform = `translate(${pos.x - 55}px, ${pos.y - 60}px)`;
    bsvg.style.transform = flying ? `scaleX(${dir}) rotate(${Math.max(-14, Math.min(14, vy * 2)) * dir}deg)` : "";
    if (!dlg.hidden && frame % 10 === 0) placeDlg();

    // языки пламени и искры из хвоста и крыльев во время полёта
    if (flying && (sp > .5 || frame % 3 === 0)) {
      const k = sp > 3 ? 3 : 1;
      for (let q = 0; q < k; q++) {
        flameAt(pos.x - 22 * dir + rnd(-8, 8), pos.y + 48);               // хвост
        if (frame % 2 === 0) flameAt(pos.x - 40 * dir + rnd(-6, 6), pos.y - 40); // дальнее крыло
        if (frame % 3 === 0) flameAt(pos.x + 26 * dir + rnd(-6, 6), pos.y - 44); // ближнее крыло
        if (sp > 1.5) spark(pos.x - 30 * dir, pos.y + 40, -dir * 1.4);
      }
    } else if (!flying && frame % 9 === 0 && !RM) flameAt(pos.x + rnd(-24, 24), pos.y - 10);
    // ноты во время песни
    if (performance.now() < singUntil && frame % 14 === 0) N.push({ x: pos.x + 44 * dir, y: pos.y - 34, l: 70, d: rnd(-.5, .5) });

    // искры вокруг логотипа на главной
    if (V.n === "map" && !RM && frame % 4 === 0) {
      if (frame % 40 === 0 || !loop.lg) { const el = document.querySelector(".lg-wrap"); loop.lg = el ? el.getBoundingClientRect() : null; }
      const r = loop.lg;
      if (r && r.bottom > 0 && r.top < H) {
        const a = rnd(0, Math.PI * 2), x = r.left + r.width / 2 + Math.cos(a) * r.width * .33, y = r.top + r.height * .4 + Math.sin(a) * r.height * .3;
        P.push({ x, y, vx: rnd(-.5, .5), vy: -rnd(.6, 1.8), l: 40, m: 40, s: rnd(3, 7), g: -.01 });
      }
    }
    // огонь по краям
    if (P.length > 900) P.splice(0, P.length - 900);

    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = root.dataset.theme === "dark" ? "lighter" : "source-over";
    for (let k = P.length - 1; k >= 0; k--) {
      const p = P[k];
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.l--;
      if (p.l <= 0) { P.splice(k, 1); continue; }
      const f = p.l / p.m, s = p.s * (.35 + .65 * f);
      cx.globalAlpha = Math.min(1, f * (p.fl ? .75 : 1.1));
      if (p.fl) cx.drawImage(sprite, p.x - s * .4, p.y - s, s * .8, s * 1.8);
      else cx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
    }
    cx.globalCompositeOperation = "source-over";
    for (let k = CF.length - 1; k >= 0; k--) {
      const f = CF[k]; f.x += f.vx + Math.sin(f.l / 14) * .6; f.y += f.vy; f.r += f.vr; f.l--;
      if (f.l <= 0 || f.y > H + 20) { CF.splice(k, 1); continue; }
      cx.globalAlpha = Math.min(1, f.l / 60);
      cx.save(); cx.translate(f.x, f.y); cx.rotate(f.r); cx.fillStyle = f.c; cx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h * Math.abs(Math.cos(f.r * 2)) + 1); cx.restore();
    }
    cx.globalAlpha = 1;
    cx.font = "600 22px Unbounded, sans-serif";
    cx.fillStyle = getComputedStyle(root).getPropertyValue("--gold").trim() || "#c9962b";
    for (let k = N.length - 1; k >= 0; k--) {
      const o = N[k]; o.l--; o.y -= .9; o.x += Math.sin(o.l / 8) * .8 + o.d;
      if (o.l <= 0) { N.splice(k, 1); continue; }
      cx.globalAlpha = Math.min(1, o.l / 40);
      cx.fillText(o.l % 28 < 14 ? "♪" : "♫", o.x, o.y);
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  /* ================== Старт ================== */
  applyTheme();
  applyStatic();
  hdr();
  render();
  requestAnimationFrame(loop);
}
