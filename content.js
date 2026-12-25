/* Gintaras — учебный контент A1–A2.
   Ударения сверены с Викисловарём (en.wiktionary.org) и Словарём современного литовского
   языка (DLKŽ, ekalba.lt); формы в уроках — по таблицам склонения и спряжения Викисловаря. Знаки: ´ акут, ˜ циркумфлекс, ` краткий ударный.
   В ответах диалогов «*» — любое одно слово (имя). Регулярные выражения err
   проверяются по тексту без ударений, в нижнем регистре, с литовскими буквами и без них. */
window.CONTENT = {

chapters: [
  {t:'Kasdienýbė', ru:'Быт и знакомство', lessons:['pradzia','kaimyne','g-ivardziai','kavine','parduotuve','g-veiksmazodziai','turgus']},
  {t:'Sveikatà', ru:'Здоровье', lessons:['g-linksniai','vaistine','registratura']},
  {t:'Keliõnė', ru:'Поездки', lessons:['g-prielinksniai','stotis']},
  {t:'Laikaĩ ir daugiskaita', ru:'Прошлое, будущее, много', lessons:['g-daugiskaita','g-kiti','g-praeitis','g-ateitis']},
  {t:'Egzãminas', ru:'К экзамену: о себе', lessons:['apie']},
  {t:'Miestè', ru:'A2: в городе', lessons:['kelias','drabuziai','g-budvardziai','butas']},
  {t:'Į́staigose', ru:'A2: в учреждениях', lessons:['bankas','pastas','gydytojas','telefonas','migracija']},
  {t:'Pókalbiai', ru:'A2: разговоры и экзамен', lessons:['g-sangrazinis','oras','darbas','sventes']}
],

/* Уроки: сначала фразы (items), потом правило (rule), потом тренировка, потом разговор (сцена с тем же id).
   u:1 — фразу нужно только понимать (её говорит собеседник). n — объяснение. */
lessons: [
{id:'pradzia', t:'Pradžià', ru:'Буквы и ударение', icon:'abc', items:[
 {lt:'Lãbas!', ru:'Привет!', n:'Знак над буквой показывает ударение. Литовцы на письме его не ставят, а в учебниках и в этом приложении он есть, чтобы вы сразу запоминали, как правильно.'},
 {lt:'čià', ru:'здесь', n:'č читается как «ч».'},
 {lt:'šeimà', ru:'семья', n:'š читается как «ш».'},
 {lt:'žmonà', ru:'жена', n:'ž читается как «ж».'},
 {lt:'mėsà', ru:'мясо', n:'ė — отдельная буква: долгий узкий звук, близкий к «е». Не путайте с e.'},
 {lt:'sūnùs', ru:'сын', n:'ū — долгое «у». Черта сверху означает долготу.'},
 {lt:'výras', ru:'муж', n:'y — это долгое «и», а не русское «ы».'},
 {lt:'ką̃?', ru:'что?', n:'ą, ę, į, ų — «буквы с хвостиком». Сегодня они читаются просто как долгие а, е, и, у.'},
 {lt:'Ãčiū!', ru:'Спасибо!', n:'Буква i после согласной перед другой гласной только смягчает: či + ū читается «чю» — «ачю».'}
], rule:'kirtis'},

{id:'kaimyne', t:'Kaimýnė', ru:'Знакомство с соседкой', icon:'home', items:[
 {lt:'Labà dienà!', ru:'Добрый день!', n:'Самое универсальное приветствие. Попроще — Lãbas! (привет).'},
 {lt:'Kaĩp jū́sų var̃das?', ru:'Как вас зовут?', u:1, n:'Дословно «как ваше имя?»: jū́sų — ваше, var̃das — имя.'},
 {lt:'Màno var̃das Olga.', ru:'Меня зовут Ольга.', n:'màno — моё, var̃das — имя. Вместо Olga подставляйте своё имя.'},
 {lt:'Malonù susipažìnti!', ru:'Приятно познакомиться!'},
 {lt:'Mán ir̃gi!', ru:'Мне тоже!', n:'mán — мне, ir̃gi — тоже.'},
 {lt:'Jū̃s gyvẽnate čià?', ru:'Вы здесь живёте?', u:1},
 {lt:'Taĩp, àš gyvenù čià.', ru:'Да, я живу здесь.', n:'àš — я, gyvenù — живу, čià — здесь. Для «я» у глагола окончание -u.'},
 {lt:'Kokiamè aũkšte?', ru:'На каком этаже?', u:1},
 {lt:'Antramè aũkšte.', ru:'На втором этаже.', n:'Где? — окончание -e: aũkštas → aũkšte. Так же pirmamè (на первом), trečiamè (на третьем).'},
 {lt:'Ikì pasimãtymo!', ru:'До свидания!'}
], rule:{t:'Kur̃? — где?', ru:'Местный падеж', html:`
<p>Чтобы сказать «где», литовцы меняют окончание слова. Предлог не нужен: в русском «<b>на</b> этаже», в литовском просто <span class="lt">aũkšte</span>.</p>
<table><tr><th>Кто? Что?</th><th>Где?</th></tr>
<tr><td><span class="lt">aũkštas</span> — этаж</td><td><span class="lt">aũkšte</span> — на этаже</td></tr>
<tr><td><span class="lt">Vìlnius</span></td><td><span class="lt">Vìlniuje</span> — в Вильнюсе</td></tr>
<tr><td><span class="lt">parduotùvė</span> — магазин</td><td><span class="lt">parduotùvėje</span> — в магазине</td></tr></table>
<p>Запомните пока главное: «где?» → слово заканчивается на <b>-e</b>.</p>`}},

{id:'kavine', t:'Kavìnėje', ru:'Заказ в кафе', icon:'cup', items:[
 {lt:'Ką̃ norė́tumėte?', ru:'Что бы вы хотели?', u:1, n:'Так спрашивают официанты и продавцы.'},
 {lt:'Kavõs, prašaũ.', ru:'Кофе, пожалуйста.', n:'kavà → kavõs: «дайте кофе». Как в русском «дайте чаю»: просим — значит «чего?».'},
 {lt:'Arbãtos, prašaũ.', ru:'Чаю, пожалуйста.', n:'arbatà → arbãtos.'},
 {lt:'Sù píenu ar bè píeno?', ru:'С молоком или без молока?', u:1, n:'ar — «или».'},
 {lt:'Sù píenu.', ru:'С молоком.'},
 {lt:'Bè píeno.', ru:'Без молока.'},
 {lt:'Žaliõs ar juodõs?', ru:'Зелёного или чёрного?', u:1},
 {lt:'Taĩp, prašaũ.', ru:'Да, пожалуйста.'},
 {lt:'Nè, ãčiū.', ru:'Нет, спасибо.'},
 {lt:'Kíek kainúoja?', ru:'Сколько стоит?'},
 {lt:'Prãšom.', ru:'Пожалуйста (вот, возьмите).', n:'Когда что-то даём. А prašaũ — когда просим.'}
], rule:{t:'Sù ir bè', ru:'С и без', html:`
<p>Здесь литовский устроен точно как русский:</p>
<table><tr><th>Предлог</th><th>Падеж</th><th>Пример</th></tr>
<tr><td><span class="lt">sù</span> — с</td><td>кем? чем?</td><td><span class="lt">sù píenu</span> — с молоком</td></tr>
<tr><td><span class="lt">bè</span> — без</td><td>кого? чего?</td><td><span class="lt">bè píeno</span> — без молока</td></tr></table>
<p>Слово <span class="lt">píenas</span> (молоко) меняется так же, как русское «молоко → молоком / молока».</p>`}},

{id:'parduotuve', t:'Parduotùvėje', ru:'Покупки в магазине', icon:'basket', items:[
 {lt:'Kuõ galiù padė́ti?', ru:'Чем могу помочь?', u:1},
 {lt:'Norė́čiau dúonos.', ru:'Я хотел(а) бы хлеба.', n:'norė́čiau — вежливое «хотел(а) бы». dúona → dúonos: просим «чего?».'},
 {lt:'Ir̃ píeno, prašaũ.', ru:'И молока, пожалуйста.', n:'ir̃ — «и». píenas → píeno.'},
 {lt:'Dár kažkõ?', ru:'Что-нибудь ещё?', u:1},
 {lt:'Ar̃ galiù mokė́ti kortelè?', ru:'Можно заплатить картой?', n:'Ar̃ в начале делает вопрос. galiù — могу, mokė́ti — платить, kortelè — картой.'},
 {lt:'Grynaĩsiais.', ru:'Наличными.'},
 {lt:'Ar̃ reĩkia maišẽlio?', ru:'Нужен пакет?', u:1},
 {lt:'Nereĩkia, ãčiū.', ru:'Не нужно, спасибо.'},
 {lt:'Gražiõs dienõs!', ru:'Хорошего дня!'},
 {lt:'Ir̃ jùms!', ru:'И вам!'}
], rule:{t:'Kõ? — чего?', ru:'Когда просим', html:`
<p>Когда что-то просим или покупаем, слово ставится в падеж «чего?» — как в русском «дайте хлеба, молока».</p>
<table><tr><th>Что?</th><th>Дайте чего?</th></tr>
<tr><td><span class="lt">dúona</span> — хлеб</td><td><span class="lt">dúonos</span></td></tr>
<tr><td><span class="lt">píenas</span> — молоко</td><td><span class="lt">píeno</span></td></tr>
<tr><td><span class="lt">kavà</span> — кофе</td><td><span class="lt">kavõs</span></td></tr></table>
<p>Подсказка: слова на <b>-a</b> → <b>-os</b>, слова на <b>-as</b> → <b>-o</b>.</p>`}},

{id:'turgus', t:'Turgujè', ru:'На рынке', icon:'apple', items:[
 {lt:'obuolỹs', ru:'яблоко'},
 {lt:'obuoliaĩ', ru:'яблоки'},
 {lt:'Kíek kainúoja kilogrãmas obuolių̃?', ru:'Сколько стоит килограмм яблок?', n:'obuolių̃ — «яблок». Килограмм чего? — как в русском.'},
 {lt:'Dù eũrai kilogrãmas.', ru:'Два евро за килограмм.', u:1},
 {lt:'Dù kilogramùs, prašaũ.', ru:'Два килограмма, пожалуйста.', n:'Сколько взять? kilogrãmas → dù kilogramùs.'},
 {lt:'Štaĩ, prãšom.', ru:'Вот, пожалуйста.'},
 {lt:'Ikì!', ru:'Пока!'}
], rule:'linksniai'},

{id:'vaistine', t:'Váistinėje', ru:'В аптеке', icon:'cross', items:[
 {lt:'Mán skaũda gálvą.', ru:'У меня болит голова.', n:'Дословно «мне болит голову»: mán — мне, gálvą — голову.'},
 {lt:'Mán skaũda gérklę.', ru:'У меня болит горло.'},
 {lt:'Mán skaũda pil̃vą.', ru:'У меня болит живот.'},
 {lt:'Seniaĩ skaũda?', ru:'Давно болит?', u:1},
 {lt:'Nuõ vãkar.', ru:'Со вчерашнего дня.'},
 {lt:'Nuõ rýto.', ru:'С утра.', n:'nuõ — «с, от». rýtas → nuõ rýto.'},
 {lt:'Štaĩ vaĩstai.', ru:'Вот лекарство.', u:1},
 {lt:'Pasveĩkite!', ru:'Выздоравливайте!', u:1}
], rule:'man'},

{id:'registratura', t:'Registratūrojè', ru:'Запись к врачу', icon:'clip', items:[
 {lt:'Norė́čiau užsiregistrúoti pas gýdytoją.', ru:'Я хотел(а) бы записаться к врачу.', n:'užsiregistrúoti — записаться, pas gýdytoją — к врачу.'},
 {lt:'Kadà jùms patogù?', ru:'Когда вам удобно?', u:1},
 {lt:'Pirmãdienį.', ru:'В понедельник.', n:'Когда? pirmãdienis → pirmãdienį. Как в русском «понедельник → в понедельник».'},
 {lt:'Penktãdienį.', ru:'В пятницу.'},
 {lt:'Rytój.', ru:'Завтра.'},
 {lt:'Devìntą vãlandą.', ru:'В девять часов.', u:1},
 {lt:'Tiñka.', ru:'Подходит.'},
 {lt:'Ar̃ gãlima vėliaũ?', ru:'Можно позже?'}
], rule:{t:'Kadà? — когда?', ru:'Дни недели', html:`
<p>Чтобы сказать «в понедельник», окончание <b>-is</b> меняется на <b>-į</b>:</p>
<table><tr><th>День</th><th>Когда?</th></tr>
<tr><td><span class="lt">pirmãdienis</span></td><td><span class="lt">pirmãdienį</span> — в понедельник</td></tr>
<tr><td><span class="lt">antrãdienis</span></td><td><span class="lt">antrãdienį</span> — во вторник</td></tr>
<tr><td><span class="lt">penktãdienis</span></td><td><span class="lt">penktãdienį</span> — в пятницу</td></tr></table>
<p>Названия дней — это просто «первый день», «второй день»: pirm- (первый), antr- (второй), treči- (третий)…</p>`}},

{id:'stotis', t:'Stotyjè', ru:'Билет на автобус', icon:'bus', items:[
 {lt:'Kur̃ važiúojate?', ru:'Куда едете?', u:1},
 {lt:'Víeną bìlietą į Kaũną, prašaũ.', ru:'Один билет в Каунас, пожалуйста.', n:'į — «в» (куда). Kaũnas → į Kaũną.'},
 {lt:'Į Klaipė́dą.', ru:'В Клайпеду.'},
 {lt:'Į víeną pùsę.', ru:'В одну сторону.'},
 {lt:'Į abì pusès.', ru:'Туда и обратно.', n:'Дословно «в обе стороны».'},
 {lt:'Kadà išvỹksta autobùsas?', ru:'Когда отправляется автобус?'},
 {lt:'Dešim̃tą vãlandą.', ru:'В десять часов.', u:1}
], rule:{t:'Į — куда?', ru:'Направление', html:`
<p>«Куда?» — предлог <span class="lt">į</span> и падеж «что?», как в русском «в Каунас, в Клайпеду»:</p>
<table><tr><th>Город</th><th>Куда?</th></tr>
<tr><td><span class="lt">Kaũnas</span></td><td><span class="lt">į Kaũną</span></td></tr>
<tr><td><span class="lt">Klaipė́da</span></td><td><span class="lt">į Klaipė́dą</span></td></tr>
<tr><td><span class="lt">Vìlnius</span></td><td><span class="lt">į Vìlnių</span></td></tr></table>
<p>Признак этого падежа — «хвостик» в конце: -ą, -ų, -į, -ę.</p>`}},

{id:'apie', t:'Apiẽ savè', ru:'Рассказ о себе (экзамен)', icon:'talk', items:[
 {lt:'Kur̃ jū̃s gyvẽnate?', ru:'Где вы живёте?', u:1},
 {lt:'Àš gyvenù Vìlniuje.', ru:'Я живу в Вильнюсе.', n:'Где? Vìlnius → Vìlniuje, Kaũnas → Kaunè.'},
 {lt:'Ar̃ tùrite šeĩmą?', ru:'У вас есть семья?', u:1},
 {lt:'Turiù sū́nų.', ru:'У меня есть сын.', n:'Дословно «имею сына»: sūnùs → sū́nų.'},
 {lt:'Turiù dùkterį.', ru:'У меня есть дочь.'},
 {lt:'Turiù výrą.', ru:'У меня есть муж.'},
 {lt:'Turiù žmõną.', ru:'У меня есть жена.'},
 {lt:'Ką̃ mė́gstate veĩkti laisvãlaikiu?', ru:'Что вы любите делать в свободное время?', u:1},
 {lt:'Mė́gstu skaitýti.', ru:'Я люблю читать.'},
 {lt:'Mė́gstu váikščioti.', ru:'Я люблю гулять.'},
 {lt:'Nes àš gyvenù Lietuvojè.', ru:'Потому что я живу в Литве.', n:'nes — «потому что».'}
], rule:{t:'Turė́ti — иметь', ru:'«У меня есть»', html:`
<p>Вместо «у меня есть» литовцы говорят «я имею» — <span class="lt">turiù</span>. После него — падеж «кого? что?»:</p>
<table><tr><th>Кто?</th><th>Turiù…</th></tr>
<tr><td><span class="lt">sūnùs</span> — сын</td><td><span class="lt">turiù sū́nų</span></td></tr>
<tr><td><span class="lt">duktė̃</span> — дочь</td><td><span class="lt">turiù dùkterį</span></td></tr>
<tr><td><span class="lt">výras</span> — муж</td><td><span class="lt">turiù výrą</span></td></tr>
<tr><td><span class="lt">žmonà</span> — жена</td><td><span class="lt">turiù žmõną</span></td></tr></table>`}}
,

/* Грамматика: сначала правило, потом примеры, потом упражнения.
   q — фраза с пропуском ___, h — подсказка, a — ответ, o — неверные варианты, w — почему так. */
{id:'g-ivardziai', t:"Àš, mán, manè", ru:"Местоимения: я, мне, меня", icon:'user', rule:'ivardziai', items:[
 {lt:"Mán patiñka kavà.", ru:"Мне нравится кофе."},
 {lt:"Táu patiñka arbatà?", ru:"Тебе нравится чай?"},
 {lt:"Jám skaũda gálvą.", ru:"У него болит голова."},
 {lt:"Àš tavè mýliu.", ru:"Я тебя люблю."},
 {lt:"Ar̃ jū̃s manè suprañtate?", ru:"Вы меня понимаете?"},
 {lt:"Àš jį̃ pažį́stu.", ru:"Я его знаю."},
 {lt:"Mùms reĩkia gýdytojo.", ru:"Нам нужен врач."}
], drills:[
 {q:"___ patiñka kavà.", h:"я", a:"Mán", o:["Àš", "Manè"], ru:"Мне нравится кофе.", w:"Нравится кому? — mán."},
 {q:"Ar̃ tù ___ suprantì?", h:"я", a:"manè", o:["mán", "àš"], ru:"Ты меня понимаешь?", w:"Понимать кого? — manè."},
 {q:"Àš ___ mýliu.", h:"ты", a:"tavè", o:["táu", "tù"], ru:"Я тебя люблю.", w:"Любить кого? — tavè."},
 {q:"___ skaũda gálvą.", h:"он", a:"Jám", o:["Jìs", "Jį̃"], ru:"У него болит голова.", w:"Болит у кого? По-литовски «кому?» — jám."},
 {q:"Àš ___ mataũ.", h:"она", a:"ją̃", o:["jái", "jì"], ru:"Я её вижу.", w:"Видеть кого? — ją̃."},
 {q:"Mamà ___ skam̃bina.", h:"я", a:"mán", o:["manè", "àš"], ru:"Мама мне звонит.", w:"Звонить кому? — mán, как в русском."},
 {q:"___ reĩkia gýdytojo.", h:"мы", a:"Mùms", o:["Mẽs", "Mùs"], ru:"Нам нужен врач.", w:"Нужно кому? — mùms."},
 {q:"Ar̃ ___ kal̃bate lietùviškai?", h:"вы", a:"jū̃s", o:["jùms", "jùs"], ru:"Вы говорите по-литовски?", w:"Кто говорит? — jū̃s."},
 {q:"Àš ___ pažį́stu.", h:"он", a:"jį̃", o:["jám", "jìs"], ru:"Я его знаю.", w:"Знать кого? — jį̃."},
 {q:"Ar̃ ___ patiñka Lietuvà?", h:"ты", a:"táu", o:["tù", "tavè"], ru:"Тебе нравится Литва?", w:"Нравится кому? — táu."},
 {q:"___ gyvẽname Kaunè.", h:"мы", a:"Mẽs", o:["Mùms", "Mùs"], ru:"Мы живём в Каунасе.", w:"Кто живёт? — mẽs."},
 {q:"Sūnùs ___ padẽda.", h:"она", a:"jái", o:["ją̃", "jì"], ru:"Сын ей помогает.", w:"Помогать кому? — jái."}
]},
{id:'g-veiksmazodziai', t:"Àš gyvenù, tù gyvenì", ru:"Глаголы: настоящее время", icon:'run', rule:'veiksmazodziai', items:[
 {lt:"Àš gyvenù Vìlniuje.", ru:"Я живу в Вильнюсе."},
 {lt:"Àš dìrbu mokỹkloje.", ru:"Я работаю в школе."},
 {lt:"Àš kalbù rùsiškai.", ru:"Я говорю по-русски."},
 {lt:"Mẽs tùrime dù vaikùs.", ru:"У нас двое детей."},
 {lt:"Àš nóriu gérti.", ru:"Я хочу пить."},
 {lt:"Jì skaĩto knỹgą.", ru:"Она читает книгу."},
 {lt:"Àš mókausi lietùvių kalbõs.", ru:"Я учу литовский язык."}
], drills:[
 {q:"Àš ___ Vìlniuje.", h:"gyvénti — жить", a:"gyvenù", o:["gyvẽna", "gyvẽnate"], ru:"Я живу в Вильнюсе.", w:"Àš → -u."},
 {q:"Mẽs ___ Kaunè.", h:"gyvénti — жить", a:"gyvẽname", o:["gyvenù", "gyvẽnate"], ru:"Мы живём в Каунасе.", w:"Mẽs → -me."},
 {q:"Ar̃ jū̃s ___ lietùviškai?", h:"kalbė́ti — говорить", a:"kal̃bate", o:["kal̃bame", "kalbù"], ru:"Вы говорите по-литовски?", w:"Jū̃s → -te."},
 {q:"Àš ___ rùsiškai.", h:"kalbė́ti — говорить", a:"kalbù", o:["kal̃ba", "kalbì"], ru:"Я говорю по-русски.", w:"Àš → -u."},
 {q:"Jì ___ ligóninėje.", h:"dìrbti — работать", a:"dìrba", o:["dìrbu", "dìrbate"], ru:"Она работает в больнице.", w:"Он, она, они → -a: dìrba."},
 {q:"Àš ___ sū́nų.", h:"turė́ti — иметь", a:"turiù", o:["tùri", "turì"], ru:"У меня есть сын.", w:"Àš → -iu: turiù."},
 {q:"Jiẽ ___ dù vaikùs.", h:"turė́ti — иметь", a:"tùri", o:["turiù", "tùrime"], ru:"У них двое детей.", w:"«Они» — та же форма, что «он»: tùri."},
 {q:"Àš ___ kavõs.", h:"norė́ti — хотеть", a:"nóriu", o:["nóri", "nórite"], ru:"Я хочу кофе.", w:"Àš → -iu. После norė́ti — «чего?»: kavõs."},
 {q:"Ar̃ tù ___ ateĩti rytój?", h:"galė́ti — мочь", a:"galì", o:["galiù", "gãli"], ru:"Ты можешь прийти завтра?", w:"Tù → -i."},
 {q:"Àš ___, kur̃ stotìs.", h:"žinóti — знать", a:"žinaũ", o:["žìno", "žinaĩ"], ru:"Я знаю, где вокзал.", w:"Глаголы на -o: àš → -au."},
 {q:"Jìs ___ laĩkraštį.", h:"skaitýti — читать", a:"skaĩto", o:["skaitaũ", "skaĩtome"], ru:"Он читает газету.", w:"Он → -o: skaĩto."},
 {q:"Àš ___ lietùvių kalbõs.", h:"mókytis — учиться", a:"mókausi", o:["mókosi", "mókotės"], ru:"Я учу литовский язык.", w:"Возвратный глагол: àš → -ausi."},
 {q:"Àš ___ mókytoja.", h:"bū́ti — быть", a:"esù", o:["yrà", "ẽsame"], ru:"Я учительница.", w:"Àš esù, tù esì, jìs yrà."},
 {q:"Kur̃ ___ váistinė?", h:"bū́ti — быть", a:"yrà", o:["esù", "esì"], ru:"Где аптека?", w:"Она (аптека) → yrà."},
 {q:"Mẽs ___ arbãtą.", h:"gérti — пить", a:"gẽriame", o:["geriù", "gẽria"], ru:"Мы пьём чай.", w:"Mẽs → -me."},
 {q:"Àš ___ į parduotùvę.", h:"eĩti — идти", a:"einù", o:["eĩna", "eĩname"], ru:"Я иду в магазин.", w:"Àš → -u: einù."}
]},
{id:'g-linksniai', t:"Dúona, dúonos, dúoną", ru:"Падежи существительных", icon:'grid', rule:'linksniai', items:[
 {lt:"Norė́čiau dúonos.", ru:"Я бы хотел(а) хлеба."},
 {lt:"Perkù dúoną.", ru:"Я покупаю хлеб."},
 {lt:"Turiù brólį.", ru:"У меня есть брат."},
 {lt:"Skam̃binu bróliui.", ru:"Я звоню брату."},
 {lt:"Kavà sù píenu.", ru:"Кофе с молоком."},
 {lt:"Dìrbu parduotùvėje.", ru:"Я работаю в магазине."},
 {lt:"Čià nėrà dúonos.", ru:"Здесь нет хлеба."}
], drills:[
 {q:"Norė́čiau ___.", h:"dúona — хлеб", a:"dúonos", o:["dúoną", "dúonoje"], ru:"Я бы хотел(а) хлеба.", w:"Хотеть чего? — родительный: -os."},
 {q:"Perkù ___.", h:"dúona — хлеб", a:"dúoną", o:["dúonos", "dúonai"], ru:"Я покупаю хлеб.", w:"Покупать что? — винительный: -ą."},
 {q:"Turiù ___.", h:"brólis — брат", a:"brólį", o:["brólio", "bróliui"], ru:"У меня есть брат.", w:"Иметь кого? — винительный: -į."},
 {q:"Skam̃binu ___.", h:"brólis — брат", a:"bróliui", o:["brólį", "brólyje"], ru:"Я звоню брату.", w:"Звонить кому? — дательный: -ui."},
 {q:"Dìrbu ___.", h:"parduotùvė — магазин", a:"parduotùvėje", o:["parduotùvę", "parduotùvės"], ru:"Я работаю в магазине.", w:"Где? — местный падеж: -ėje."},
 {q:"Einù į ___.", h:"parduotùvė — магазин", a:"parduotùvę", o:["parduotùvėje", "parduotùvės"], ru:"Я иду в магазин.", w:"Куда? — į + винительный: -ę."},
 {q:"Taĩ ___ automobìlis.", h:"výras — муж", a:"výro", o:["výrą", "výrui"], ru:"Это машина мужа.", w:"Чей? — родительный, стоит перед словом."},
 {q:"Láukiu ___.", h:"autobùsas — автобус", a:"autobùso", o:["autobùsą", "autobusè"], ru:"Я жду автобус.", w:"Láukti — «ждать чего?»: родительный."},
 {q:"Kavà sù ___.", h:"píenas — молоко", a:"píenu", o:["píeno", "píeną"], ru:"Кофе с молоком.", w:"sù + творительный: -u."},
 {q:"Čià nėrà ___.", h:"píenas — молоко", a:"píeno", o:["píenas", "píenu"], ru:"Здесь нет молока.", w:"Нет чего? — родительный: -o."},
 {q:"Gyvenù ___.", h:"Vìlnius", a:"Vìlniuje", o:["Vìlnių", "Vìlniaus"], ru:"Я живу в Вильнюсе.", w:"Где? — местный падеж: -uje."},
 {q:"Mán patiñka šì ___.", h:"knygà — книга", a:"knygà", o:["knỹgą", "knỹgos"], ru:"Мне нравится эта книга.", w:"Что нравится? — именительный, форма из словаря."}
]},
{id:'g-prielinksniai', t:"Į, ìš, sù, bè, pas", ru:"Предлоги", icon:'arrow', rule:'prielinksniai', items:[
 {lt:"Važiúoju į Kaũną.", ru:"Я еду в Каунас."},
 {lt:"Grįžtù ìš parduotùvės.", ru:"Я возвращаюсь из магазина."},
 {lt:"Kavà bè cùkraus.", ru:"Кофе без сахара."},
 {lt:"Arbatà sù citrinà.", ru:"Чай с лимоном."},
 {lt:"Einù pas gýdytoją.", ru:"Я иду к врачу."},
 {lt:"Dìrbu nuõ rýto ikì vãkaro.", ru:"Я работаю с утра до вечера."}
], drills:[
 {q:"Važiúoju ___ Kaũną.", h:"в (куда?)", a:"į", o:["ìš", "sù"], ru:"Я еду в Каунас.", w:"Куда? — į + винительный."},
 {q:"Grįžtù ___ parduotùvės.", h:"из", a:"ìš", o:["į", "pas"], ru:"Я возвращаюсь из магазина.", w:"Откуда? — ìš + родительный."},
 {q:"Kavà ___ cùkraus.", h:"без", a:"bè", o:["sù", "į"], ru:"Кофе без сахара.", w:"bè + родительный: cùkraus."},
 {q:"Arbatà ___ citrinà.", h:"с", a:"sù", o:["bè", "ìš"], ru:"Чай с лимоном.", w:"sù + творительный."},
 {q:"Einù ___ gýdytoją.", h:"к (человеку)", a:"pas", o:["į", "ìš"], ru:"Я иду к врачу.", w:"К человеку — pas, в место — į."},
 {q:"Dìrbu ___ rýto ikì vãkaro.", h:"с (от)", a:"nuõ", o:["ìš", "pas"], ru:"Я работаю с утра до вечера.", w:"nuõ … ikì … — с … до …"},
 {q:"Važiúoju į ___.", h:"Vìlnius", a:"Vìlnių", o:["Vìlniaus", "Vìlniuje"], ru:"Я еду в Вильнюс.", w:"į + винительный: -ų."},
 {q:"Grįžtù ìš ___.", h:"dárbas — работа", a:"dárbo", o:["dárbą", "darbè"], ru:"Я возвращаюсь с работы.", w:"ìš + родительный: -o."},
 {q:"Kavà bè ___.", h:"píenas — молоко", a:"píeno", o:["píenu", "píeną"], ru:"Кофе без молока.", w:"bè + родительный."},
 {q:"Einù pas ___.", h:"brólis — брат", a:"brólį", o:["brólio", "bróliui"], ru:"Я иду к брату.", w:"pas + винительный: -į."},
 {q:"Dìrbu ikì ___.", h:"vãkaras — вечер", a:"vãkaro", o:["vãkarą", "vakarè"], ru:"Я работаю до вечера.", w:"ikì + родительный."},
 {q:"Einù į ___.", h:"váistinė — аптека", a:"váistinę", o:["váistinės", "váistinėje"], ru:"Я иду в аптеку.", w:"į + винительный: -ę."}
]},
{id:'g-daugiskaita', t:"Výrai, knỹgos, parduotùvės", ru:"Множественное число", icon:'grid', rule:'daugiskaita', items:[
 {lt:"Turiù dù brólius.", ru:"У меня два брата."},
 {lt:"Vaikaĩ yrà namiẽ.", ru:"Дети дома."},
 {lt:"Perkù óbuolius.", ru:"Я покупаю яблоки."},
 {lt:"Miestè daũg parduotùvių.", ru:"В городе много магазинов."},
 {lt:"Skam̃binu draugáms.", ru:"Я звоню друзьям."},
 {lt:"Kalbù sù vaikaĩs.", ru:"Я говорю с детьми."}
], drills:[
 {q:"Turiù dù ___.", h:"brólis — брат, мн. ч.", a:"brólius", o:["bróliai", "brólių"], ru:"У меня два брата.", w:"Кого? мн. ч.: -ius."},
 {q:"___ yrà namiẽ.", h:"vaĩkas — ребёнок, мн. ч.", a:"Vaikaĩ", o:["Vaikùs", "Vaikų̃"], ru:"Дети дома.", w:"Кто? мн. ч.: -ai."},
 {q:"Perkù ___.", h:"obuolỹs — яблоко, мн. ч.", a:"óbuolius", o:["obuoliaĩ", "obuolių̃"], ru:"Я покупаю яблоки.", w:"Что? мн. ч.: -ius."},
 {q:"Miestè daũg ___.", h:"parduotùvė — магазин, мн. ч.", a:"parduotùvių", o:["parduotùvės", "parduotuvès"], ru:"В городе много магазинов.", w:"После daũg — родительный мн. ч.: -ių."},
 {q:"Skam̃binu ___.", h:"draũgas — друг, мн. ч.", a:"draugáms", o:["draugaĩ", "draugùs"], ru:"Я звоню друзьям.", w:"Кому? мн. ч.: -ams."},
 {q:"Kalbù sù ___.", h:"vaĩkas — ребёнок, мн. ч.", a:"vaikaĩs", o:["vaikaĩ", "vaikùs"], ru:"Я говорю с детьми.", w:"sù + творительный мн. ч.: -ais."},
 {q:"Turiù dvì ___.", h:"duktė̃ — дочь, мн. ч.", a:"dùkteris", o:["dùkterys", "dukterų̃"], ru:"У меня две дочери.", w:"Кого? мн. ч.: dùkteris."},
 {q:"Nėrà ___.", h:"bìlietas — билет, мн. ч.", a:"bìlietų", o:["bìlietai", "bìlietus"], ru:"Билетов нет.", w:"Нет чего? — родительный мн. ч.: -ų."},
 {q:"Skaitaũ ___.", h:"knygà — книга, мн. ч.", a:"knygàs", o:["knỹgos", "knỹgų"], ru:"Я читаю книги.", w:"Что? мн. ч. женского рода: -as."},
 {q:"Gyvẽname ___.", h:"miẽstas — город, мн. ч., где?", a:"miẽstuose", o:["miestùs", "miẽstų"], ru:"Мы живём в городах.", w:"Где? мн. ч.: -uose."}
]},
{id:'g-praeitis', t:"Vãkar àš dìrbau", ru:"Прошедшее время", icon:'clip', rule:'praeitis', items:[
 {lt:"Vãkar àš dìrbau.", ru:"Вчера я работал(а)."},
 {lt:"Mẽs gyvẽnome Kaunè.", ru:"Мы жили в Каунасе."},
 {lt:"Ką̃ jū̃s vãkar válgėte?", ru:"Что вы вчера ели?"},
 {lt:"Mẽs bùvome parduotùvėje.", ru:"Мы были в магазине."},
 {lt:"Jìs skaĩtė knỹgą.", ru:"Он читал книгу."},
 {lt:"Àš nežinójau.", ru:"Я не знал(а)."}
], drills:[
 {q:"Vãkar àš ___ ikì vãkaro.", h:"dìrbti — работать", a:"dìrbau", o:["dìrba", "dìrbsiu"], ru:"Вчера я работал(а) до вечера.", w:"dìrbo → àš dìrbau."},
 {q:"Mẽs ___ Kaunè.", h:"gyvénti — жить, прошедшее", a:"gyvẽnome", o:["gyvẽname", "gyvénsime"], ru:"Мы жили в Каунасе.", w:"Mẽs → -ome."},
 {q:"Ką̃ tù vãkar ___?", h:"válgyti — есть", a:"válgei", o:["válgai", "válgysi"], ru:"Что ты вчера ел(а)?", w:"Тип -ė (válgė): tù → -ei."},
 {q:"Jì ___ knỹgą.", h:"skaitýti — читать, прошедшее", a:"skaĩtė", o:["skaĩto", "skaitỹs"], ru:"Она читала книгу.", w:"Он, она, они: skaĩtė."},
 {q:"Àš ___ parduotùvėje.", h:"bū́ti — быть, прошедшее", a:"buvaũ", o:["esù", "bū́siu"], ru:"Я был(а) в магазине.", w:"bùvo → àš buvaũ."},
 {q:"Ar̃ jū̃s ___ kavõs?", h:"gérti — пить, прошедшее", a:"gė́rėte", o:["gẽriate", "gérsite"], ru:"Вы пили кофе?", w:"Тип -ė (gė́rė): jū̃s → -ėte."},
 {q:"Àš ___ dúonos ir píeno.", h:"pir̃kti — покупать, прошедшее", a:"pirkaũ", o:["perkù", "pir̃ksiu"], ru:"Я купил(а) хлеба и молока.", w:"pir̃ko → àš pirkaũ."},
 {q:"Vãkar mẽs ___ į Vìlnių.", h:"važiúoti — ехать, прошедшее", a:"važiãvome", o:["važiúojame", "važiúosime"], ru:"Вчера мы ездили в Вильнюс.", w:"važiãvo → mẽs važiãvome."},
 {q:"Àš tavè ___.", h:"matýti — видеть, прошедшее", a:"mačiaũ", o:["mataũ", "matýsiu"], ru:"Я тебя видел(а).", w:"mãtė → mačiaũ: t перед -iau становится č."},
 {q:"Jiẽ ___ namõ.", h:"grį̃žti — вернуться, прошедшее", a:"grį̃žo", o:["grį̃žta", "grį̃š"], ru:"Они вернулись домой.", w:"Они — та же форма, что «он»: grį̃žo."},
 {q:"Àš ___ lietùvių kalbõs.", h:"mókytis — учиться, прошедшее", a:"mókiausi", o:["mókausi", "mókysiuosi"], ru:"Я учил(а) литовский язык.", w:"mókėsi → àš mókiausi."},
 {q:"Ar̃ tù ___ láišką?", h:"rašýti — писать, прошедшее", a:"rašeĩ", o:["rašaĩ", "rašýsi"], ru:"Ты написал(а) письмо?", w:"Тип -ė (rãšė): tù → -ei."}
]},
{id:'g-ateitis', t:"Rytój àš dìrbsiu", ru:"Будущее время", icon:'bus', rule:'ateitis', items:[
 {lt:"Rytój dìrbsiu.", ru:"Завтра я буду работать."},
 {lt:"Rytój važiúosiu į Kaũną.", ru:"Завтра я поеду в Каунас."},
 {lt:"Ar̃ tù ateĩsi?", ru:"Ты придёшь?"},
 {lt:"Mẽs bū́sime namiẽ.", ru:"Мы будем дома."},
 {lt:"Kadà grį̃šite?", ru:"Когда вы вернётесь?"},
 {lt:"Àš laikýsiu egzãminą.", ru:"Я буду сдавать экзамен."}
], drills:[
 {q:"Rytój àš ___.", h:"dìrbti — работать, будущее", a:"dìrbsiu", o:["dìrbau", "dìrbu"], ru:"Завтра я буду работать.", w:"dìrb- + siu."},
 {q:"Rytój mẽs ___ į Kaũną.", h:"važiúoti — ехать, будущее", a:"važiúosime", o:["važiãvome", "važiúojame"], ru:"Завтра мы поедем в Каунас.", w:"važiúo- + sime."},
 {q:"Ar̃ tù ___ rytój?", h:"ateĩti — прийти, будущее", a:"ateĩsi", o:["ateinì", "ateĩsiu"], ru:"Ты придёшь завтра?", w:"Tù → -si."},
 {q:"Vakarè jìs ___ namiẽ.", h:"bū́ti — быть, будущее", a:"bùs", o:["bùvo", "yrà"], ru:"Вечером он будет дома.", w:"Особая форма: jìs bùs."},
 {q:"Kadà jū̃s ___?", h:"grį̃žti — вернуться, будущее", a:"grį̃šite", o:["grį̃žote", "grį̃žtate"], ru:"Когда вы вернётесь?", w:"ž + s → š: grį̃šite."},
 {q:"Àš ___ láišką.", h:"rašýti — писать, будущее", a:"rašýsiu", o:["rašiaũ", "rašaũ"], ru:"Я напишу письмо.", w:"rašý- + siu."},
 {q:"Jiẽ ___ lietùviškai.", h:"kalbė́ti — говорить, будущее", a:"kalbė̃s", o:["kalbė́jo", "kal̃ba"], ru:"Они будут говорить по-литовски.", w:"Он/они: -s, тон меняется: kalbė̃s."},
 {q:"Mẽs ___ kavõs.", h:"gérti — пить, будущее", a:"gérsime", o:["gė́rėme", "gẽriame"], ru:"Мы выпьем кофе.", w:"gér- + sime."},
 {q:"Àš ___ egzãminą.", h:"laikýti — сдавать, будущее", a:"laikýsiu", o:["laikaũ", "laikiaũ"], ru:"Я буду сдавать экзамен.", w:"laiký- + siu."},
 {q:"Ar̃ jū̃s ___ manę̃s?", h:"láukti — ждать, будущее", a:"láuksite", o:["láukiate", "láukėte"], ru:"Вы будете меня ждать?", w:"láuk- + site."}
]},
{id:'g-kiti', t:"Sūnùs, sesuõ, duktė̃", ru:"Другие типы существительных", icon:'user', rule:'kiti', items:[
 {lt:"Turiù sū́nų.", ru:"У меня есть сын."},
 {lt:"Čià màno kambarỹs.", ru:"Это моя комната."},
 {lt:"Láukiu seser̃s.", ru:"Я жду сестру."},
 {lt:"Skam̃binu dùkteriai.", ru:"Я звоню дочери."},
 {lt:"Einù į stõtį.", ru:"Я иду на вокзал."},
 {lt:"Sū́nui patiñka obuoliaĩ.", ru:"Сыну нравятся яблоки."}
], drills:[
 {q:"Turiù ___.", h:"sūnùs — сын", a:"sū́nų", o:["sūnùs", "sūnaũs"], ru:"У меня есть сын.", w:"-us: кого? → -ų."},
 {q:"___ patiñka obuoliaĩ.", h:"sūnùs — сын", a:"Sū́nui", o:["Sū́nų", "Sūnùs"], ru:"Сыну нравятся яблоки.", w:"Кому? → -ui."},
 {q:"Láukiu ___.", h:"sesuõ — сестра", a:"seser̃s", o:["sesuõ", "sẽserį"], ru:"Я жду сестру.", w:"sesuõ меняет основу: seser-. Ждать чего? — родительный."},
 {q:"Skam̃binu ___.", h:"duktė̃ — дочь", a:"dùkteriai", o:["dùkterį", "dukter̃s"], ru:"Я звоню дочери.", w:"duktė̃ → dukter-; кому? -iai."},
 {q:"Einù į ___.", h:"stotìs — вокзал", a:"stõtį", o:["stotiẽs", "stotyjè"], ru:"Я иду на вокзал.", w:"Куда? į + -į."},
 {q:"Láukiu tavę̃s ___.", h:"stotìs — вокзал", a:"stotyjè", o:["stõtį", "stotiẽs"], ru:"Я жду тебя на вокзале.", w:"Где? -yje."},
 {q:"Esù ___.", h:"kambarỹs — комната", a:"kambaryjè", o:["kam̃barį", "kam̃bario"], ru:"Я в комнате.", w:"-ys: где? -yje."},
 {q:"Válgau ___.", h:"obuolỹs — яблоко", a:"óbuolį", o:["obuolỹs", "óbuolio"], ru:"Я ем яблоко.", w:"Что? -į."},
 {q:"Taĩ ___ automobìlis.", h:"duktė̃ — дочь", a:"dukter̃s", o:["dùkteriai", "duktė̃"], ru:"Это машина дочери.", w:"Чья? — родительный: dukter̃s."},
 {q:"Kalbù sù ___.", h:"sūnùs — сын", a:"sūnumì", o:["sū́nų", "sū́nui"], ru:"Я говорю с сыном.", w:"sù + творительный: sūnumì."}
]},

/* ---------- A2: город, учреждения, разговоры ---------- */
{id:'kelias', t:'Kaĩp nueĩti?', ru:'Спросить дорогу', icon:'arrow', items:[
 {lt:'Atsiprašaũ, kur̃ yrà pãštas?', ru:'Извините, где почта?'},
 {lt:'Kaĩp nueĩti ikì stotiẽs?', ru:'Как дойти до вокзала?', n:'ikì — «до», после него родительный падеж: stotìs → ikì stotiẽs.'},
 {lt:'Eĩkite tiẽsiai.', ru:'Идите прямо.', u:1, n:'eĩkite — «идите», вежливая форма.'},
 {lt:'Paskuĩ pasùkite į kaĩrę.', ru:'Потом поверните налево.', u:1},
 {lt:'Pasùkite į dẽšinę.', ru:'Поверните направо.', u:1},
 {lt:'Ar̃ tolì?', ru:'Далеко?'},
 {lt:'Nè, netolì. Peñkios minùtės pėsčiomìs.', ru:'Нет, недалеко. Пять минут пешком.', u:1},
 {lt:'Ãčiū ùž pagálbą!', ru:'Спасибо за помощь!', n:'ùž — «за»: pagálba → ùž pagálbą.'}
], rule:{t:'Ikì kõ? — до чего?', ru:'Родительный падеж после ikì', html:`
<p>После <span class="lt">ikì</span> (до), <span class="lt">ìš</span> (из), <span class="lt">nuõ</span> (от) всегда родительный падеж, как в русском «до вокзала».</p>
<table><tr><th>Что?</th><th>До чего?</th></tr>
<tr><td><span class="lt">pãštas</span> — почта</td><td><span class="lt">ikì pãšto</span></td></tr>
<tr><td><span class="lt">ceñtras</span> — центр</td><td><span class="lt">ikì ceñtro</span></td></tr>
<tr><td><span class="lt">aikštė̃</span> — площадь</td><td><span class="lt">ikì aikštė̃s</span></td></tr>
<tr><td><span class="lt">stotìs</span> — вокзал</td><td><span class="lt">ikì stotiẽs</span></td></tr></table>
<p>Мужской род: -as → -o. Женский: -a → -os, -ė → -ės.</p>`}},

{id:'drabuziai', t:'Drabùžių parduotùvėje', ru:'Покупаем одежду', icon:'basket', items:[
 {lt:'Íeškau šil̃to megztìnio.', ru:'Я ищу тёплый свитер.', n:'ieškóti — «искать», после него родительный: megztìnis → megztìnio.'},
 {lt:'Kóks jū́sų dỹdis?', ru:'Какой у вас размер?', u:1},
 {lt:'Màno dỹdis M.', ru:'Мой размер M.'},
 {lt:'Ar̃ galiù pasimatúoti?', ru:'Можно примерить?'},
 {lt:'Per̃ dìdelis.', ru:'Слишком большой.', n:'per̃ — «слишком»: per̃ mãžas — слишком маленький.'},
 {lt:'Ar̃ tùrite mažèsnį?', ru:'У вас есть поменьше?'},
 {lt:'Ar̃ tùrite kitõs spalvõs?', ru:'Есть другого цвета?'},
 {lt:'Im̃siu šìtą.', ru:'Возьму этот.'}
], rule:{t:'Ieškóti, norė́ti, reikė́ti', ru:'Глаголы с родительным падежом', html:`
<p>После «искать», «хотеть» и «нужно» литовцы ставят родительный падеж, часто там, где в русском винительный:</p>
<table><tr><th>По-русски</th><th>По-литовски</th></tr>
<tr><td>ищу свитер</td><td><span class="lt">íeškau megztìnio</span></td></tr>
<tr><td>хочу кофе</td><td><span class="lt">nóriu kavõs</span></td></tr>
<tr><td>нужен хлеб</td><td><span class="lt">reĩkia dúonos</span></td></tr>
<tr><td>нужна помощь</td><td><span class="lt">reĩkia pagálbos</span></td></tr></table>`}},

{id:'g-budvardziai', t:"Gẽras, gerà", ru:"Прилагательные: род", icon:'grid', rule:'budvardziai', items:[
 {lt:"Tai naũjas bùtas.", ru:"Это новая квартира."},
 {lt:"Tai naujà mašinà.", ru:"Это новая машина."},
 {lt:"Màno sūnùs labaĩ áukštas.", ru:"Мой сын очень высокий."},
 {lt:"Màno duktė̃ labaĩ aukštà.", ru:"Моя дочь очень высокая."},
 {lt:"Čià gražùs párkas.", ru:"Здесь красивый парк."},
 {lt:"Čià gražì gãtvė.", ru:"Здесь красивая улица."},
 {lt:"Pirkaũ naũją suknẽlę.", ru:"Я купила новое платье."}
], drills:[
 {q:"Màno duktė̃ labaĩ ___.", h:"áukštas — высокий", a:"aukštà", o:["áukštas", "áukštą"], ru:"Моя дочь очень высокая.", w:"duktė̃ — женский род: -as → -a."},
 {q:"Tai ___ mašinà.", h:"naũjas — новый", a:"naujà", o:["naũjas", "naujì"], ru:"Это новая машина.", w:"mašinà — женский род: naujà."},
 {q:"Tai ___ bùtas.", h:"naũjas — новый", a:"naũjas", o:["naujà", "naujì"], ru:"Это новая квартира.", w:"bùtas — мужской род: naũjas."},
 {q:"Pirkaũ ___ suknẽlę.", h:"naũjas — новый", a:"naũją", o:["naujà", "naũjas"], ru:"Я купила новое платье.", w:"Купила что? — винительный падеж: naũją."},
 {q:"Čià ___ gãtvė.", h:"gražùs — красивый", a:"gražì", o:["gražùs", "naujà"], ru:"Здесь красивая улица.", w:"-us в женском роде → -i: gražì."},
 {q:"Čià ___ párkas.", h:"gražùs — красивый", a:"gražùs", o:["gražì", "gerà"], ru:"Здесь красивый парк.", w:"párkas — мужской род: gražùs."},
 {q:"Virtùvė ___.", h:"mãžas — маленький", a:"mažà", o:["mãžas", "mãžą"], ru:"Кухня маленькая.", w:"virtùvė — женский род: mažà."},
 {q:"Kambarỹs ___.", h:"dìdelis — большой", a:"dìdelis", o:["dìdelė", "dìdelį"], ru:"Комната большая.", w:"kambarỹs — мужской род (по-литовски!): dìdelis."},
 {q:"Màno mamà labaĩ ___.", h:"gẽras — добрый", a:"gerà", o:["gẽras", "gẽrą"], ru:"Моя мама очень добрая.", w:"mamà — женский род: gerà."},
 {q:"Turiù ___ draũgą.", h:"gẽras — хороший", a:"gẽrą", o:["gerà", "gẽras"], ru:"У меня есть хороший друг.", w:"Имею кого? — винительный: gẽrą draũgą."},
 {q:"Šiañdien óras ___.", h:"šáltas — холодный", a:"šáltas", o:["šaltà", "šáltą"], ru:"Сегодня погода холодная.", w:"óras — мужской род: šáltas."},
 {q:"Arbatà labaĩ ___.", h:"kárštas — горячий", a:"karštà", o:["kárštas", "kárštą"], ru:"Чай очень горячий.", w:"arbatà — женский род: karštà."}
]},

{id:'butas', t:'Bùto núoma', ru:'Снимаем квартиру', icon:'home', items:[
 {lt:'Skam̃binu dė̃l skelbìmo.', ru:'Я звоню по объявлению.', n:'dė̃l — «по поводу», после него родительный: skelbìmas → dė̃l skelbìmo.'},
 {lt:'Ar̃ bùtas dár laĩsvas?', ru:'Квартира ещё свободна?'},
 {lt:'Kíek kainúoja núoma?', ru:'Сколько стоит аренда?'},
 {lt:'Šešì šimtaĩ eũrų per̃ mė́nesį.', ru:'Шестьсот евро в месяц.', u:1},
 {lt:'Ar̃ mókesčiai įskaičiúoti?', ru:'Коммунальные платежи включены?'},
 {lt:'Kíek kambarių̃?', ru:'Сколько комнат?'},
 {lt:'Dù kambariaĩ ir virtùvė.', ru:'Две комнаты и кухня.', u:1},
 {lt:'Kadà galiù apžiūrė́ti?', ru:'Когда можно посмотреть?'}
], rule:'skaitvardziai'},

{id:'bankas', t:'Bánke', ru:'В банке', icon:'clip', items:[
 {lt:'Norė́čiau atsidarýti są́skaitą.', ru:'Я хотел(а) бы открыть счёт.', n:'norė́čiau — «я хотел(а) бы», вежливая просьба.'},
 {lt:'Jū́sų dokumèntą, prašaũ.', ru:'Ваш документ, пожалуйста.', u:1},
 {lt:'Štaĩ màno pãsas.', ru:'Вот мой паспорт.'},
 {lt:'Štaĩ màno leidìmas gyvénti.', ru:'Вот мой вид на жительство.'},
 {lt:'Kortẽlė bùs põ saváitės.', ru:'Карта будет через неделю.', u:1, n:'põ + родительный — «через» (о времени): põ saváitės.'},
 {lt:'Norė́čiau pervèsti pìnigus.', ru:'Я хотел(а) бы перевести деньги.'},
 {lt:'Reĩkia užblokúoti kortẽlę.', ru:'Нужно заблокировать карту.'},
 {lt:'Kur̃ yrà bankomãtas?', ru:'Где банкомат?'}
], rule:{t:'Norė́čiau…', ru:'Вежливая просьба', html:`
<p><span class="lt">Norė́čiau</span> — «я хотел(а) бы». Это вежливее, чем <span class="lt">nóriu</span> (хочу). После него:</p>
<table><tr><th>Что сделать?</th><th>Чего?</th></tr>
<tr><td><span class="lt">atsidarýti są́skaitą</span></td><td><span class="lt">kavõs</span></td></tr>
<tr><td><span class="lt">pervèsti pìnigus</span></td><td><span class="lt">arbãtos</span></td></tr></table>
<p>Например: <span class="lt">Norė́čiau kavõs.</span> — Я хотел(а) бы кофе.</p>
<p>Подходит везде: в банке, на почте, в кафе, у врача.</p>`}},

{id:'pastas', t:'Paštè', ru:'На почте', icon:'basket', items:[
 {lt:'Norė́čiau išsių̃sti siuntinį.', ru:'Я хотел(а) бы отправить посылку.'},
 {lt:'Kur̃ sių̃site?', ru:'Куда отправляете?', u:1},
 {lt:'Į Lãtviją.', ru:'В Латвию.'},
 {lt:'Čià rašýkite ãdresą.', ru:'Здесь напишите адрес.', u:1},
 {lt:'Kíek svẽria?', ru:'Сколько весит?', u:1},
 {lt:'Dù kilogrãmai.', ru:'Два килограмма.'},
 {lt:'Kadà ateĩs?', ru:'Когда придёт?'},
 {lt:'Norė́čiau atsiim̃ti siuntinį.', ru:'Я хотел(а) бы забрать посылку.'}
], rule:{t:'Ìš kur̃? Į̃ kur̃?', ru:'Откуда и куда', html:`
<p>«Откуда» — <span class="lt">ìš</span> + родительный. «Куда» — <span class="lt">į</span> + винительный.</p>
<table><tr><th>Город</th><th>Откуда?</th><th>Куда?</th></tr>
<tr><td><span class="lt">Vìlnius</span></td><td><span class="lt">ìš Vìlniaus</span></td><td><span class="lt">į Vìlnių</span></td></tr>
<tr><td><span class="lt">Kaũnas</span></td><td><span class="lt">ìš Kaũno</span></td><td><span class="lt">į Kaũną</span></td></tr>
<tr><td><span class="lt">Lãtvija</span></td><td><span class="lt">ìš Lãtvijos</span></td><td><span class="lt">į Lãtviją</span></td></tr></table>`}},

{id:'gydytojas', t:'Pas gýdytoją', ru:'На приёме у врача', icon:'cross', items:[
 {lt:'Kuõ skùndžiatės?', ru:'На что жалуетесь?', u:1},
 {lt:'Jaučiúosi blogaĩ.', ru:'Я плохо себя чувствую.'},
 {lt:'Turiù temperatū̃ros.', ru:'У меня температура.', n:'Дословно «имею температуры» — после turiù о болезни часто родительный.'},
 {lt:'Kósiu ir mán skaũda gérklę.', ru:'Я кашляю, и у меня болит горло.'},
 {lt:'Nuõ kadà?', ru:'С каких пор?', u:1},
 {lt:'Jaũ trỹs dienàs.', ru:'Уже три дня.'},
 {lt:'Išrašýsiu recèptą.', ru:'Я выпишу рецепт.', u:1},
 {lt:'Ar̃ galiù dìrbti?', ru:'Мне можно работать?'}
], rule:{t:'Kàs skaũda?', ru:'Как сказать о симптомах', html:`
<p><span class="lt">Mán skaũda</span> + винительный: <span class="lt">Mán skaũda gérklę.</span> — болит горло.</p>
<p><span class="lt">Turiù</span> + родительный: <span class="lt">Turiù temperatū̃ros.</span> — у меня температура.</p>
<p><span class="lt">Jaučiúosi</span> + наречие: <span class="lt">Jaučiúosi blogaĩ.</span> — чувствую себя плохо.</p>`}},

{id:'telefonas', t:'Telefonù', ru:'Разговор по телефону', icon:'talk', items:[
 {lt:'Alió, klausaũ.', ru:'Алло, слушаю.', u:1},
 {lt:'Labà dienà, čià Olga.', ru:'Добрый день, это Ольга.', n:'По телефону «это …» — čià (дословно «здесь»). Подставьте своё имя.'},
 {lt:'Ar̃ galiù kalbė́ti sù dirèktoriumi?', ru:'Можно поговорить с директором?', n:'sù + творительный: dirèktorius → sù dirèktoriumi.'},
 {lt:'Jõ dabar̃ nėrà.', ru:'Его сейчас нет.', u:1},
 {lt:'Ar̃ gãlite perskam̃binti vėliaũ?', ru:'Можете перезвонить позже?', u:1},
 {lt:'Perskam̃binsiu vėliaũ.', ru:'Я перезвоню позже.'},
 {lt:'Pakartókite, prašaũ.', ru:'Повторите, пожалуйста.'},
 {lt:'Nesigir̃di.', ru:'Плохо слышно.'}
], rule:'liepiamoji'},

{id:'migracija', t:'Migrãcijos tarnýboje', ru:'В миграционной службе', icon:'clip', items:[
 {lt:'Norė́čiau pratę̃sti leidìmą gyvénti.', ru:'Я хотел(а) бы продлить вид на жительство.'},
 {lt:'Ar̃ užsiregistrãvote?', ru:'Вы записывались?', u:1},
 {lt:'Taĩp, užsiregistravaũ.', ru:'Да, я записался (записалась).'},
 {lt:'Kokių̃ dokumèntų reĩkia?', ru:'Какие документы нужны?', n:'reĩkia + родительный: kokių̃ dokumèntų — «каких документов».'},
 {lt:'Reĩkia pãso, núotraukos ir prãšymo.', ru:'Нужны паспорт, фотография и заявление.', u:1},
 {lt:'Užpìldykite prãšymą.', ru:'Заполните заявление.', u:1},
 {lt:'Kur̃ pasirašýti?', ru:'Где подписать?'},
 {lt:'Kíek laĩko tai trùks?', ru:'Сколько времени это займёт?'}
], rule:{t:'Reĩkia', ru:'«Нужно»', html:`
<p><span class="lt">Reĩkia</span> — «нужно». Кому нужно — дательный падеж, что нужно — родительный:</p>
<table><tr><th>По-русски</th><th>По-литовски</th></tr>
<tr><td>мне нужен паспорт</td><td><span class="lt">Mán reĩkia pãso.</span></td></tr>
<tr><td>нам нужна справка</td><td><span class="lt">Mùms reĩkia pažymõs.</span></td></tr>
<tr><td>нужно заполнить</td><td><span class="lt">Reĩkia užpìldyti.</span></td></tr></table>`}},

{id:'g-sangrazinis', t:"Àš mókausi, jìs mókosi", ru:"Возвратные глаголы (-sis)", icon:'run', rule:'sangrazinis', items:[
 {lt:"Kàs rýtą keliúosi septiñtą.", ru:"Каждое утро я встаю в семь."},
 {lt:"Àš mókausi lietùvių kalbõs.", ru:"Я учу литовский язык."},
 {lt:"Kaĩp jū̃s jaũčiatės?", ru:"Как вы себя чувствуете?"},
 {lt:"Vaikaĩ džiaũgiasi.", ru:"Дети радуются."},
 {lt:"Šiañdien nesimókau.", ru:"Сегодня я не учусь."},
 {lt:"Jì ìlsisi namiẽ.", ru:"Она отдыхает дома."}
], drills:[
 {q:"Àš ___ septiñtą vãlandą.", h:"kéltis — вставать", a:"keliúosi", o:["kẽliasi", "kéltis"], ru:"Я встаю в семь часов.", w:"Àš → -uosi."},
 {q:"Ar̃ tù ___ lietùvių kalbõs?", h:"mókytis — учиться", a:"mókaisi", o:["mókosi", "mókausi"], ru:"Ты учишь литовский?", w:"Tù → -iesi / -aisi."},
 {q:"Jìs ___ blogaĩ.", h:"jaũstis — чувствовать себя", a:"jaũčiasi", o:["jaučiúosi", "jaũčiamės"], ru:"Он плохо себя чувствует.", w:"Он, она, они → -asi."},
 {q:"Vaikaĩ ___.", h:"džiaũgtis — радоваться", a:"džiaũgiasi", o:["džiaugiúosi", "džiaũgtis"], ru:"Дети радуются.", w:"Они — та же форма, что «он»: -asi."},
 {q:"Kaĩp jū̃s ___?", h:"jaũstis — чувствовать себя", a:"jaũčiatės", o:["jaũčiasi", "jaučiúosi"], ru:"Как вы себя чувствуете?", w:"Jū̃s → -atės."},
 {q:"Mẽs ___ dešim̃tą.", h:"kéltis — вставать", a:"kẽliamės", o:["keliúosi", "kẽliasi"], ru:"Мы встаём в десять.", w:"Mẽs → -amės."},
 {q:"Šiañdien àš ___.", h:"не учиться (mókytis)", a:"nesimókau", o:["nemókausi", "mókausi"], ru:"Сегодня я не учусь.", w:"С не- частица -si- переходит вперёд: ne-si-mókau."},
 {q:"Ar̃ jì ___ namiẽ?", h:"ilsė́tis — отдыхать", a:"ìlsisi", o:["ilsiúosi", "ilsė́tis"], ru:"Она отдыхает дома?", w:"Он, она → -isi: ìlsisi."},
 {q:"Àš kasdiẽn ___ šáltu vándeniu.", h:"praũstis — умываться", a:"prausiúosi", o:["praũsiasi", "praũstis"], ru:"Я каждый день умываюсь холодной водой.", w:"Àš → -uosi."},
 {q:"Mẽs ___ lietùvių kalbõs.", h:"mókytis — учиться", a:"mókomės", o:["mókausi", "mókosi"], ru:"Мы учим литовский язык.", w:"Mẽs → -omės."}
]},

{id:'oras', t:'Apiẽ órą', ru:'Погода и выходные', icon:'talk', items:[
 {lt:'Kóks šiañdien óras?', ru:'Какая сегодня погода?'},
 {lt:'Šiañdien šálta ir lỹja.', ru:'Сегодня холодно и идёт дождь.'},
 {lt:'Rytój bùs šilčiaũ.', ru:'Завтра будет теплее.', n:'šil̃ta — тепло, šilčiaũ — теплее.'},
 {lt:'Ką̃ veĩkėte saváitgalį?', ru:'Что вы делали на выходных?', u:1},
 {lt:'Buvaũ sodýboje.', ru:'Я был(а) на даче.', n:'Где? sodýba → sodýboje.'},
 {lt:'Grybavaũ miškè.', ru:'Я собирал(а) грибы в лесу.'},
 {lt:'Žiūrė́jau fìlmą.', ru:'Я смотрел(а) фильм.'},
 {lt:'Bùvo labaĩ smagù.', ru:'Было очень весело.'}
], rule:'praeitis'},

{id:'darbas', t:'Apiẽ dárbą', ru:'Рассказ о работе (экзамен)', icon:'user', items:[
 {lt:'Kuõ jū̃s dìrbate?', ru:'Кем вы работаете?', u:1},
 {lt:'Àš dìrbu mókytoja.', ru:'Я работаю учительницей.', n:'Кем? — творительный падеж: mókytoja → mókytoja, mókytojas → mókytoju.'},
 {lt:'Àš dìrbu inžiniẽriumi.', ru:'Я работаю инженером.'},
 {lt:'Àš esù peñsininkė.', ru:'Я пенсионерка.', n:'Мужчина скажет: Àš esù peñsininkas.'},
 {lt:'Dìrbu ligóninėje.', ru:'Я работаю в больнице.'},
 {lt:'Anksčiaũ dìrbau mokỹkloje.', ru:'Раньше я работал(а) в школе.'},
 {lt:'Mán patiñka màno dárbas.', ru:'Мне нравится моя работа.'},
 {lt:'Dárbo dienà prasìdeda aštuñtą.', ru:'Рабочий день начинается в восемь.'}
], rule:{t:'Kuõ dìrbate?', ru:'Профессия: творительный падеж', html:`
<p>«Кем работаете?» — как в русском, творительный падеж:</p>
<table><tr><th>Кто?</th><th>Работаю кем?</th></tr>
<tr><td><span class="lt">mókytojas</span></td><td><span class="lt">dìrbu mókytoju</span></td></tr>
<tr><td><span class="lt">mókytoja</span></td><td><span class="lt">dìrbu mókytoja</span></td></tr>
<tr><td><span class="lt">vairúotojas</span></td><td><span class="lt">dìrbu vairúotoju</span></td></tr>
<tr><td><span class="lt">inžiniẽrius</span></td><td><span class="lt">dìrbu inžiniẽriumi</span></td></tr></table>
<p>Но «я пенсионер» — без глагола работать: <span class="lt">àš esù peñsininkas</span>.</p>`}},

{id:'sventes', t:'Šveñtės ir svečiaĩ', ru:'Праздники и гости', icon:'cup', items:[
 {lt:'Sù gimtãdieniu!', ru:'С днём рождения!'},
 {lt:'Linkiù sveikãtos ir láimės!', ru:'Желаю здоровья и счастья!', n:'linkė́ti — «желать», после него родительный: sveikatà → sveikãtos.'},
 {lt:'Kviečiù tavè į svečiùs.', ru:'Приглашаю тебя в гости.'},
 {lt:'Ateĩk šeštãdienį.', ru:'Приходи в субботу.'},
 {lt:'Ãčiū ùž kvietìmą!', ru:'Спасибо за приглашение!'},
 {lt:'Ką̃ atsinèšti?', ru:'Что принести?'},
 {lt:'Niẽko nereĩkia!', ru:'Ничего не нужно!', u:1},
 {lt:'Į sveikãtą!', ru:'За здоровье!'}
], rule:{t:'Linkė́ti — желать', ru:'Пожелания', html:`
<p>После <span class="lt">linkiù</span> (желаю) — родительный падеж, как в русском «желаю счастья»:</p>
<table><tr><th>Что?</th><th>Желаю…</th></tr>
<tr><td><span class="lt">sveikatà</span> — здоровье</td><td><span class="lt">linkiù sveikãtos</span></td></tr>
<tr><td><span class="lt">láimė</span> — счастье</td><td><span class="lt">linkiù láimės</span></td></tr>
<tr><td><span class="lt">sėkmė̃</span> — удача</td><td><span class="lt">linkiù sėkmė̃s</span></td></tr></table>
<p>Короткие поздравления: <span class="lt">Sù gimtãdieniu!</span>, <span class="lt">Sù šveñtėmis!</span>, <span class="lt">Linksmų̃ Kalė̃dų!</span></p>`}}

],

scenes: [
{id:'kaimyne', t:'Kaimýnė', ru:'Соседка: знакомство', icon:'home', who:'Onà', start:'a', steps:{
 a:{npc:'Labà dienà!', ru:'Добрый день!', task:'Поздоровайтесь в ответ.', opts:[{say:['Labà dienà!','Lãbas!','Sveikì!'], next:'b'}], dis:['Ãčiū','Ikì']},
 b:{npc:'Àš esù Onà, jū́sų kaimýnė. Kaĩp jū́sų var̃das?', ru:'Я Она, ваша соседка. Как вас зовут?', task:'Назовите своё имя.', opts:[{say:['Màno var̃das *.','Àš esù *.'], next:'c'},{say:['Màno var̃das yrà *.'], next:'c', note:'Верно. Но обычно говорят короче, без yrà: «Màno var̃das …».'}], err:[{re:/^a[sš] vardas/, tip:'«Моё имя» — màno var̃das (màno = мой).'}], dis:['Àš','esù']},
 c:{npc:'Malonù susipažìnti!', ru:'Приятно познакомиться!', task:'Ответьте: «Мне тоже!»', opts:[{say:['Mán ir̃gi!','Mán ir̃gi malonù!','Ir̃gi malonù!'], next:'d'}], err:[{re:/^a[sš] irgi/, tip:'«Àš ir̃gi» — это «я тоже». Здесь нужно «мне тоже»: mán ir̃gi. Дательный падеж, как в русском «мне».'}], dis:['Àš']},
 d:{npc:'Jū̃s gyvẽnate čià?', ru:'Вы здесь живёте?', task:'Скажите, что да, вы здесь живёте.', opts:[{say:['Taĩp, àš gyvenù čià.','Taĩp, gyvenù čià.','Taĩp, àš čià gyvenù.','Taĩp.'], next:'e'}], err:[{re:/gyvena|gyvenat/, tip:'Для «я» окончание -u: àš gyvenù. А gyvẽna — «он/она живёт», gyvẽnate — «вы живёте».'}], dis:['gyvẽna','Nè']},
 e:{npc:'Kokiamè aũkšte?', ru:'На каком этаже?', task:'Назовите этаж: первый, второй или третий.', opts:[{say:['Pirmamè aũkšte.','Pirmamè.'], next:'f'},{say:['Antramè aũkšte.','Antramè.'], next:'f'},{say:['Trečiamè aũkšte.','Trečiamè.'], next:'f'}], err:[{re:/auk[sš]tas/, tip:'«Где?» — местный падеж: aũkštas → aũkšte («на этаже»).'},{re:/^(pirmas|antras|tre[cč]ias)/, tip:'Числительное тоже ставим в местный падеж: añtras → antramè («на втором»).'}], note:'Kur̃? (где?) → местный падеж: aũkšte, Vìlniuje, namiẽ. По-русски: «на этаже», «в Вильнюсе», «дома».', dis:['aũkštas','añtras']},
 f:{npc:'Puikù! Na, ikì pasimãtymo!', ru:'Отлично! Ну, до свидания!', task:'Попрощайтесь.', opts:[{say:['Ikì pasimãtymo!','Ikì!','Vìso gẽro!'], next:null}], dis:['Lãbas']}
}},

{id:'kavine', t:'Kavìnėje', ru:'Кафе: кофе или чай', icon:'cup', who:'Padavė́jas', start:'a', steps:{
 a:{npc:'Lãbas! Ką̃ norė́tumėte?', ru:'Здравствуйте! Что бы вы хотели?', task:'Закажите кофе или чай.', opts:[{say:['Kavõs, prašaũ.','Norė́čiau kavõs.','Víeną kãvą, prašaũ.','Kãvą, prašaũ.'], next:'b'},{say:['Arbãtos, prašaũ.','Norė́čiau arbãtos.','Víeną arbãtą, prašaũ.'], next:'bt'}], err:[{re:/(^| )kava( |$)/, tip:'Kavà → kavõs («кофе», чего?) или kãvą («одну чашку», что?).'},{re:/(^| )arbata( |$)/, tip:'Arbatà → arbãtos («чаю») или arbãtą.'}], dis:['kavà','arbatà']},
 b:{npc:'Sù píenu ar bè píeno?', ru:'С молоком или без молока?', task:'Выберите: с молоком или без.', opts:[{say:['Sù píenu.','Sù píenu, prašaũ.'], next:'c'},{say:['Bè píeno.','Bè píeno, prašaũ.'], next:'c'}], err:[{re:/su pieno/, tip:'Sù + творительный падеж: sù píenu («с молоком»).'},{re:/be pienu/, tip:'Bè + родительный падеж: bè píeno («без молока»).'}], note:'Sù + творительный (с молоком), bè + родительный (без молока) — точно как в русском.'},
 bt:{npc:'Žaliõs ar juodõs?', ru:'Зелёного или чёрного?', task:'Выберите чай.', opts:[{say:['Žaliõs.','Žaliõs, prašaũ.'], next:'c'},{say:['Juodõs.','Juodõs, prašaũ.'], next:'c'}], err:[{re:/(^| )([zž]alia|juoda|[zž]alias|juodas)( |$)/, tip:'Прилагательное согласуется с arbãtos (родительный падеж): žaliõs, juodõs.'}]},
 c:{npc:'Ar̃ norė́tumėte pyrãgo?', ru:'Хотите пирога?', task:'Согласитесь или откажитесь.', opts:[{say:['Taĩp, prašaũ.','Taĩp.'], next:'d'},{say:['Nè, ãčiū.','Nè.'], next:'d'}]},
 d:{npc:'Geraĩ. Ar̃ vìskas?', ru:'Хорошо. Это всё?', task:'Скажите, что всё, и спросите, сколько стоит.', opts:[{say:['Taĩp, vìskas. Kíek kainúoja?','Vìskas. Kíek kainúoja?','Kíek kainúoja?','Taĩp, vìskas.'], next:'e'}], dis:['Nè']},
 e:{npc:'Keturì eũrai.', ru:'Четыре евро.', task:'Протяните деньги: «Пожалуйста, вот».', opts:[{say:['Prãšom.','Prašaũ.'], next:'f'}], note:'Prãšom — «пожалуйста, возьмите». Prašaũ — «прошу», чаще когда о чём-то просим.'},
 f:{npc:'Ãčiū! Skanaũs!', ru:'Спасибо! Приятного аппетита!', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū labaĩ!','Labaĩ ãčiū!'], next:null}]}
}},

{id:'parduotuve', t:'Parduotùvėje', ru:'Магазин: хлеб, молоко, оплата', icon:'basket', who:'Pardavė́ja', start:'a', steps:{
 a:{npc:'Labà dienà! Kuõ galiù padė́ti?', ru:'Добрый день! Чем могу помочь?', task:'Попросите хлеб.', opts:[{say:['Dúonos, prašaũ.','Norė́čiau dúonos.','Prašaũ dúonos.','Norė́čiau dúonos, prašaũ.'], next:'b'},{say:['Nóriu dúonos.'], next:'b', note:'Верно, но вежливее norė́čiau — «я хотел(а) бы».'}], err:[{re:/(^| )duona( |$)/, tip:'Когда что-то просим, литовцы ставят родительный падеж, как в русском «дайте хлеба»: dúona → dúonos.'}], note:'Dúonos — «хлеба», родительный падеж. Как по-русски.', dis:['dúona']},
 b:{npc:'Prašaũ. Dár kažkõ?', ru:'Пожалуйста. Что-нибудь ещё?', task:'Попросите ещё молоко.', opts:[{say:['Ir̃ píeno, prašaũ.','Píeno, prašaũ.','Dár píeno, prašaũ.','Norė́čiau píeno.'], next:'c'}], err:[{re:/(^| )pienas( |$)/, tip:'Тоже родительный падеж: píenas → píeno («молока»).'}], dis:['píenas']},
 c:{npc:'Geraĩ. Tai bùs trỹs eũrai.', ru:'Хорошо. С вас три евро.', task:'Спросите, можно ли заплатить картой. Или скажите, что заплатите наличными.', opts:[{say:['Ar̃ galiù mokė́ti kortelè?','Kortelè, prašaũ.','Kortelè.','Galiù kortelè?'], next:'d1', note:'Чем? — творительный падеж: kortẽlė → kortelè («картой»).'},{say:['Mokė́siu grynaĩsiais.','Grynaĩsiais.'], next:'d2', note:'Grynaĩsiais — «наличными», тоже творительный падеж.'}], err:[{re:/kortelė/, tip:'Чем платить? — творительный падеж: kortẽlė → kortelè («картой»).'}], dis:['kortẽlė']},
 d1:{npc:'Žìnoma. Ar̃ reĩkia maišẽlio?', ru:'Конечно. Нужен пакет?', task:'Откажитесь от пакета или попросите его.', opts:[{say:['Nè, ãčiū.','Nereĩkia, ãčiū.','Nereĩkia.'], next:'e'},{say:['Taĩp, prašaũ.'], next:'e'}]},
 d2:{npc:'Geraĩ. Jū́sų grąžà – dù eũrai.', ru:'Хорошо. Ваша сдача — два евро.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū labaĩ!','Labaĩ ãčiū!'], next:'e'}]},
 e:{npc:'Gražiõs dienõs!', ru:'Хорошего дня!', task:'Поблагодарите и пожелайте того же.', opts:[{say:['Ãčiū, ir̃ jùms!','Ir̃ jùms!'], next:null}], err:[{re:/ir tau/, tip:'Táu — это на «ты». Продавцу говорим на «вы»: ir̃ jùms.'}], dis:['táu']}
}},

{id:'turgus', t:'Turgujè', ru:'Рынок: цены и количество', icon:'apple', who:'Prekiáutojas', start:'a', steps:{
 a:{npc:'Lãbas! Obuoliaĩ šviežì!', ru:'Здравствуйте! Яблоки свежие!', task:'Спросите, сколько стоит килограмм яблок.', opts:[{say:['Kíek kainúoja kilogrãmas obuolių̃?','Kíek kainúoja obuoliaĩ?','Kíek kainúoja?'], next:'b'}], err:[{re:/kilogramas obuoliai/, tip:'Килограмм чего? — родительный падеж множественного числа: obuoliaĩ → obuolių̃.'}], note:'Kilogrãmas obuolių̃ — «килограмм яблок». Как по-русски: чего? — родительный падеж.', dis:['obuoliaĩ']},
 b:{npc:'Dù eũrai kilogrãmas.', ru:'Два евро за килограмм.', task:'Попросите два килограмма.', opts:[{say:['Dù kilogramùs, prašaũ.','Dù kilogramùs.'], next:'c'}], err:[{re:/du kilogramas/, tip:'Сколько взять? — винительный падеж мн. числа: dù kilogramùs.'}], dis:['kilogrãmas','dvì']},
 c:{npc:'Prãšom. Keturì eũrai.', ru:'Пожалуйста. Четыре евро.', task:'Протяните деньги.', opts:[{say:['Prãšom.','Štaĩ, prãšom.','Prašaũ.'], next:'d'}]},
 d:{npc:'Ãčiū! Ikì!', ru:'Спасибо! Пока!', task:'Попрощайтесь.', opts:[{say:['Ikì!','Ãčiū, ikì!','Vìso gẽro!'], next:null}]}
}},

{id:'vaistine', t:'Váistinėje', ru:'Аптека: что болит', icon:'cross', who:'Vaistininkė', start:'a', steps:{
 a:{npc:'Labà dienà! Kuõ galiù padė́ti?', ru:'Добрый день! Чем могу помочь?', task:'Скажите, что у вас болит голова.', opts:[{say:['Mán skaũda gálvą.','Skaũda gálvą.'], next:'b'}], err:[{re:/^a[sš] skauda/, tip:'Не «àš», а «mán» (мне): mán skaũda… — дословно «мне болит».'},{re:/galva( |$)/, tip:'Болит что? — винительный падеж: galvà → gálvą.'}], note:'Mán skaũda… — «у меня болит». Что? — винительный: gálvą (голову), gérklę (горло), pil̃vą (живот).', dis:['galvà','Àš']},
 b:{npc:'Seniaĩ skaũda?', ru:'Давно болит?', task:'Скажите: со вчерашнего дня или с утра.', opts:[{say:['Nuõ vãkar.'], next:'c'},{say:['Nuõ rýto.'], next:'c', note:'Nuõ + родительный падеж: rýtas → nuõ rýto («с утра»).'}], err:[{re:/nuo rytas/, tip:'Nuõ + родительный: rýtas → nuõ rýto.'}], dis:['rýtas']},
 c:{npc:'Štaĩ vaĩstai. Penkì eũrai.', ru:'Вот лекарство. Пять евро.', task:'Спросите, можно ли заплатить картой.', opts:[{say:['Ar̃ galiù mokė́ti kortelè?','Kortelè, prašaũ.','Kortelè.'], next:'d'}], err:[{re:/kortelė/, tip:'Чем? — творительный падеж: kortẽlė → kortelè.'}], dis:['kortẽlė']},
 d:{npc:'Žìnoma. Pasveĩkite!', ru:'Конечно. Выздоравливайте!', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū labaĩ!','Labaĩ ãčiū!'], next:null}]}
}},

{id:'registratura', t:'Registratūrojè', ru:'Запись к врачу', icon:'clip', who:'Registrãtorė', start:'a', steps:{
 a:{npc:'Labà dienà. Kuõ galiù padė́ti?', ru:'Добрый день. Чем могу помочь?', task:'Скажите, что хотите записаться к врачу.', opts:[{say:['Norė́čiau užsiregistrúoti pas gýdytoją.','Norė́čiau pas gýdytoją.'], next:'b'}], err:[{re:/pas gydytojas/, tip:'Pas + винительный: gýdytojas → pas gýdytoją («к врачу»).'}], note:'Pas gýdytoją — «к врачу». После pas — винительный падеж.', dis:['gýdytojas']},
 b:{npc:'Jū́sų var̃das?', ru:'Ваше имя?', task:'Назовите своё имя.', opts:[{say:['Màno var̃das *.','Àš esù *.'], next:'c'}], dis:['Àš']},
 c:{npc:'Kadà jùms patogù?', ru:'Когда вам удобно?', task:'Назовите день: например, «в понедельник» или «завтра».', opts:[{say:['Pirmãdienį.','Antrãdienį.','Trečiãdienį.','Ketvirtãdienį.','Penktãdienį.','Rytój.'], next:'d'}], err:[{re:/(pirm|antr|tre[cč]i|ketvirt|penkt)adienis/, tip:'Когда? — винительный падеж: pirmãdienis → pirmãdienį («в понедельник»).'}], note:'Kadà? → винительный падеж: pirmãdienį — «в понедельник».', dis:['pirmãdienis']},
 d:{npc:'Geraĩ. Devìntą vãlandą. Tiñka?', ru:'Хорошо. В девять часов. Подходит?', task:'Согласитесь или попросите позже.', opts:[{say:['Taĩp, tiñka.','Tiñka.','Taĩp.'], next:'f'},{say:['Nè. Ar̃ gãlima vėliaũ?','Ar̃ gãlima vėliaũ?','Gãlima vėliaũ?'], next:'e'}], dis:['Nè']},
 e:{npc:'Geraĩ, dešim̃tą vãlandą.', ru:'Хорошо, в десять часов.', task:'Скажите, что подходит.', opts:[{say:['Taĩp, tiñka.','Tiñka, ãčiū.','Tiñka.'], next:'f'}]},
 f:{npc:'Užrašiaũ. Ikì pasimãtymo!', ru:'Записала. До свидания!', task:'Поблагодарите и попрощайтесь.', opts:[{say:['Ãčiū, ikì pasimãtymo!','Ikì pasimãtymo!','Ãčiū!'], next:null}]}
}},

{id:'stotis', t:'Stotyjè', ru:'Автовокзал: билет', icon:'bus', who:'Kasininkė', start:'a', steps:{
 a:{npc:'Lãbas. Kur̃ važiúojate?', ru:'Здравствуйте. Куда едете?', task:'Попросите один билет до Каунаса (или Тракай, Клайпеды).', opts:[{say:['Víeną bìlietą į Kaũną, prašaũ.','Bìlietą į Kaũną.','Į Kaũną, prašaũ.','Į Kaũną.'], next:'b'},{say:['Víeną bìlietą į Trakùs, prašaũ.','Į Trakùs.'], next:'b'},{say:['Víeną bìlietą į Klaipė́dą, prašaũ.','Į Klaipė́dą.'], next:'b'}], err:[{re:/(^| )[iį] (kaunas|klaip[eė]da|trakai)/, tip:'Куда? — į + винительный падеж: Kaũnas → į Kaũną, Klaipė́da → į Klaipė́dą, Trakaĩ → į Trakùs.'}], note:'Į + винительный — «куда»: į Kaũną. Как в русском «в Каунас».', dis:['Kaũnas']},
 b:{npc:'Į víeną pùsę ar̃ į abì pusès?', ru:'В одну сторону или туда и обратно?', task:'Выберите.', opts:[{say:['Į víeną pùsę.','Víeną pùsę.'], next:'c'},{say:['Į abì pusès.','Abì pusès.'], next:'c'}]},
 c:{npc:'Prãšom. Septynì eũrai.', ru:'Пожалуйста. Семь евро.', task:'Спросите, когда отправляется автобус.', opts:[{say:['Kadà išvỹksta autobùsas?','Kadà autobùsas?'], next:'d'}], dis:['Kur̃']},
 d:{npc:'Dešim̃tą vãlandą.', ru:'В десять часов.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū labaĩ!','Labaĩ ãčiū!'], next:null}]}
}},

{id:'apie', t:'Apiẽ savè', ru:'Экзамен: рассказ о себе', icon:'talk', who:'Egzaminúotoja', start:'a', steps:{
 a:{npc:'Labà dienà. Kaĩp jū́sų var̃das?', ru:'Добрый день. Как вас зовут?', task:'Представьтесь.', opts:[{say:['Màno var̃das *.','Àš esù *.'], next:'b'}], dis:['Àš']},
 b:{npc:'Kur̃ jū̃s gyvẽnate?', ru:'Где вы живёте?', task:'Скажите, в каком городе вы живёте.', opts:[{say:['Àš gyvenù Vìlniuje.','Gyvenù Vìlniuje.'], next:'c'},{say:['Àš gyvenù Kaunè.','Gyvenù Kaunè.'], next:'c'},{say:['Àš gyvenù Klaipė́doje.','Gyvenù Klaipė́doje.'], next:'c'}], err:[{re:/gyvenu (vilnius|kaunas|klaip[eė]da)/, tip:'Где? — местный падеж: Vìlnius → Vìlniuje, Kaũnas → Kaunè, Klaipė́da → Klaipė́doje.'}], dis:['Vìlnius']},
 c:{npc:'Ar̃ tùrite šeĩmą?', ru:'У вас есть семья?', task:'Скажите, кто у вас есть: сын, дочь, муж или жена.', opts:[{say:['Taĩp, turiù sū́nų.','Turiù sū́nų.','Taĩp, turiù sū́nų ir dùkterį.'], next:'d'},{say:['Taĩp, turiù dùkterį.','Turiù dùkterį.'], next:'d'},{say:['Taĩp, turiù výrą.','Turiù výrą.'], next:'d'},{say:['Taĩp, turiù žmõną.','Turiù žmõną.'], next:'d'}], err:[{re:/turiu (sunus|s[uū]n[uū]s|dukte|dukt[eė]|vyras|[zž]mona)/, tip:'Что имею? — винительный падеж: sūnùs → sū́nų, duktė̃ → dùkterį, výras → výrą, žmonà → žmõną.'}], note:'Turė́ti + винительный: turiù sū́nų — «у меня есть сын» (дословно «имею сына»).', dis:['sūnùs']},
 d:{npc:'Ką̃ mė́gstate veĩkti laisvãlaikiu?', ru:'Что вы любите делать в свободное время?', task:'Скажите, что любите читать или гулять.', opts:[{say:['Mė́gstu skaitýti.','Àš mė́gstu skaitýti.'], next:'e'},{say:['Mė́gstu váikščioti.','Àš mė́gstu váikščioti.'], next:'e'}], note:'Mė́gstu + инфинитив: mė́gstu skaitýti — «люблю читать».', dis:['skaitaũ']},
 e:{npc:'Kodė̃l mókotės lietùvių kalbõs?', ru:'Почему вы учите литовский язык?', task:'Скажите, что живёте в Литве или хотите говорить по-литовски.', opts:[{say:['Nes àš gyvenù Lietuvojè.','Àš gyvenù Lietuvojè.','Nes gyvenù Lietuvojè.'], next:'f'},{say:['Nóriu kalbė́ti lietùviškai.','Nes nóriu kalbė́ti lietùviškai.'], next:'f'}], err:[{re:/gyvenu lietuva/, tip:'Где? — местный падеж: Lietuvà → Lietuvojè («в Литве»).'}], dis:['Lietuvà']},
 f:{npc:'Labaĩ geraĩ! Ãčiū.', ru:'Очень хорошо! Спасибо.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū jùms!','Ãčiū labaĩ!'], next:null}]}
}},

{id:'kelias', t:'Kaĩp nueĩti?', ru:'Прохожий: как дойти до вокзала', icon:'arrow', who:'Praeĩvis', start:'a', steps:{
 a:{npc:'Lãbas. Ar̃ galiù jùms padė́ti?', ru:'Здравствуйте. Могу вам помочь?', task:'Спросите, как дойти до вокзала.', opts:[{say:['Kaĩp nueĩti ikì stotiẽs?','Atsiprašaũ, kaĩp nueĩti ikì stotiẽs?','Kur̃ yrà stotìs?'], next:'b'}], err:[{re:/iki stotis/, tip:'После ikì — родительный падеж: stotìs → ikì stotiẽs.'}], note:'Ikì + родительный: ikì stotiẽs — «до вокзала».', dis:['stotìs']},
 b:{npc:'Eĩkite tiẽsiai, paskuĩ pasùkite į kaĩrę.', ru:'Идите прямо, потом поверните налево.', task:'Спросите, далеко ли это.', opts:[{say:['Ar̃ tolì?','Ar̃ tai tolì?','Tolì?'], next:'c'}], dis:['artì']},
 c:{npc:'Nè, netolì. Peñkios minùtės pėsčiomìs.', ru:'Нет, недалеко. Пять минут пешком.', task:'Поблагодарите за помощь.', opts:[{say:['Ãčiū ùž pagálbą!','Labaĩ ãčiū!','Ãčiū!'], next:null}], err:[{re:/uz pagalbos/, tip:'ùž + винительный: ùž pagálbą.'}]}
}},

{id:'drabuziai', t:'Drabùžių parduotùvėje', ru:'Магазин одежды: размер и примерка', icon:'basket', who:'Pardavė́ja', start:'a', steps:{
 a:{npc:'Labà dienà! Kuõ galiù padė́ti?', ru:'Добрый день! Чем могу помочь?', task:'Скажите, что ищете тёплый свитер.', opts:[{say:['Íeškau šil̃to megztìnio.','Íeškau megztìnio.'], next:'b'}], err:[{re:/ieskau (siltas )?megztinis/, tip:'ieškóti + родительный: megztìnis → megztìnio, šil̃tas → šil̃to.'}], note:'Ieškóti (искать) + родительный падеж: íeškau megztìnio.', dis:['megztìnis']},
 b:{npc:'Kóks jū́sų dỹdis?', ru:'Какой у вас размер?', task:'Назовите размер: S, M или L.', opts:[{say:['Màno dỹdis S.'], next:'c'},{say:['Màno dỹdis M.'], next:'c'},{say:['Màno dỹdis L.'], next:'c'}]},
 c:{npc:'Štaĩ, prašaũ. Šìtas megztìnis labaĩ šil̃tas.', ru:'Вот, пожалуйста. Этот свитер очень тёплый.', task:'Спросите, можно ли примерить.', opts:[{say:['Ar̃ galiù pasimatúoti?','Ar̃ gãlima pasimatúoti?','Gãlima pasimatúoti?'], next:'d'}]},
 d:{npc:'Žìnoma. Na, kaĩp? Tiñka?', ru:'Конечно. Ну как? Подходит?', task:'Скажите, что слишком большой, и спросите поменьше.', opts:[{say:['Per̃ dìdelis. Ar̃ tùrite mažèsnį?','Ar̃ tùrite mažèsnį?','Per̃ dìdelis.'], next:'e'}], dis:['dìdelis']},
 e:{npc:'Prašaũ, štaĩ mažèsnis.', ru:'Пожалуйста, вот поменьше.', task:'Скажите, что возьмёте этот.', opts:[{say:['Im̃siu šìtą.','Im̃siu šìtą, ãčiū.','Geraĩ, im̃siu.'], next:null}]}
}},

{id:'butas', t:'Bùto núoma', ru:'Звонок по объявлению о квартире', icon:'home', who:'Šeiminiñkė', start:'a', steps:{
 a:{npc:'Klausaũ.', ru:'Слушаю.', task:'Поздоровайтесь и скажите, что звоните по объявлению.', opts:[{say:['Labà dienà, skam̃binu dė̃l skelbìmo.','Lãbas, skam̃binu dė̃l skelbìmo.','Skam̃binu dė̃l skelbìmo.','Skam̃binu dė̃l bùto.'], next:'b'}], err:[{re:/del skelbimas/, tip:'dė̃l + родительный: skelbìmas → dė̃l skelbìmo.'}], dis:['skelbìmas']},
 b:{npc:'Taĩp, bùtas dár laĩsvas.', ru:'Да, квартира ещё свободна.', task:'Спросите, сколько стоит аренда.', opts:[{say:['Kíek kainúoja núoma?','Kíek kainúoja?','Kokià káina?'], next:'c'}]},
 c:{npc:'Šešì šimtaĩ eũrų per̃ mė́nesį.', ru:'Шестьсот евро в месяц.', task:'Спросите, включены ли коммунальные платежи.', opts:[{say:['Ar̃ mókesčiai įskaičiúoti?','Sù mókesčiais?'], next:'d'}]},
 d:{npc:'Nè, mókesčiai atskiraĩ.', ru:'Нет, платежи отдельно.', task:'Спросите, когда можно посмотреть квартиру.', opts:[{say:['Kadà galiù apžiūrė́ti?','Kadà gãlima apžiūrė́ti?','Ar̃ galiù apžiūrė́ti rytój?'], next:'e'}]},
 e:{npc:'Rytój peñktą vãlandą. Tiñka?', ru:'Завтра в пять часов. Подходит?', task:'Согласитесь и попрощайтесь до завтра.', opts:[{say:['Tiñka, ãčiū! Ikì rytójaus!','Taĩp, tiñka. Ikì rytójaus!','Tiñka.'], next:null}]}
}},

{id:'bankas', t:'Bánke', ru:'Банк: открыть счёт', icon:'clip', who:'Bánko darbúotoja', start:'a', steps:{
 a:{npc:'Labà dienà. Kuõ galiù padė́ti?', ru:'Добрый день. Чем могу помочь?', task:'Скажите, что хотите открыть счёт.', opts:[{say:['Norė́čiau atsidarýti są́skaitą.','Nóriu atsidarýti są́skaitą.'], next:'b'}], note:'Norė́čiau + инфинитив — вежливая просьба.', dis:['Nóriu']},
 b:{npc:'Jū́sų dokumèntą, prašaũ.', ru:'Ваш документ, пожалуйста.', task:'Скажите: «Вот мой паспорт» (или вид на жительство).', opts:[{say:['Štaĩ màno pãsas.','Štaĩ pãsas.','Prašaũ, štaĩ màno pãsas.'], next:'c'},{say:['Štaĩ màno leidìmas gyvénti.','Štaĩ leidìmas gyvénti.'], next:'c'}]},
 c:{npc:'Ãčiū. Kortẽlė bùs põ saváitės.', ru:'Спасибо. Карта будет через неделю.', task:'Спросите, где банкомат.', opts:[{say:['Kur̃ yrà bankomãtas?','Kur̃ bankomãtas?'], next:'d'}]},
 d:{npc:'Priẽ dùrų, kairėjè.', ru:'У двери, слева.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Labaĩ ãčiū!','Ãčiū labaĩ!'], next:null}]}
}},

{id:'pastas', t:'Paštè', ru:'Почта: отправить посылку', icon:'basket', who:'Pãšto darbúotoja', start:'a', steps:{
 a:{npc:'Lãbas. Kuõ galiù padė́ti?', ru:'Здравствуйте. Чем могу помочь?', task:'Скажите, что хотите отправить посылку.', opts:[{say:['Norė́čiau išsių̃sti siuntinį.','Nóriu išsių̃sti siuntinį.'], next:'b'}], err:[{re:/siuntinys/, tip:'Отправить что? — винительный: siuntinỹs → siuntinį.'}], dis:['siuntinỹs']},
 b:{npc:'Kur̃ sių̃site?', ru:'Куда отправляете?', task:'Скажите: в Латвию или в Польшу.', opts:[{say:['Į Lãtviją.','Į Lãtviją, prašaũ.'], next:'c'},{say:['Į Lénkiją.','Į Lénkiją, prašaũ.'], next:'c'}], note:'Į + винительный: Lãtvija → į Lãtviją.'},
 c:{npc:'Čià rašýkite ãdresą. Kíek svẽria?', ru:'Здесь напишите адрес. Сколько весит?', task:'Скажите: два килограмма.', opts:[{say:['Dù kilogrãmai.','Manaũ, dù kilogrãmai.'], next:'d'}]},
 d:{npc:'Dvýlika eũrų.', ru:'Двенадцать евро.', task:'Спросите, когда посылка придёт.', opts:[{say:['Kadà ateĩs?','Kadà siuntinỹs ateĩs?'], next:'e'}]},
 e:{npc:'Põ trijų̃ dienų̃.', ru:'Через три дня.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Labaĩ ãčiū!','Ãčiū, ikì!'], next:null}]}
}},

{id:'gydytojas', t:'Pas gýdytoją', ru:'Врач: симптомы', icon:'cross', who:'Gýdytoja', start:'a', steps:{
 a:{npc:'Labà dienà. Kuõ skùndžiatės?', ru:'Добрый день. На что жалуетесь?', task:'Скажите, что плохо себя чувствуете.', opts:[{say:['Jaučiúosi blogaĩ.','Blogaĩ jaučiúosi.','Mán blõga.'], next:'b'}]},
 b:{npc:'Kàs skaũda?', ru:'Что болит?', task:'Скажите, что болит горло.', opts:[{say:['Mán skaũda gérklę.','Skaũda gérklę.'], next:'c'}], err:[{re:/^a[sš] skauda/, tip:'Не «àš», а «mán»: mán skaũda… — «у меня болит».'}], note:'Mán skaũda + винительный: gerklė̃ → gérklę.'},
 c:{npc:'Ar̃ tùrite temperatū̃ros?', ru:'У вас есть температура?', task:'Скажите: да, есть температура.', opts:[{say:['Taĩp, turiù temperatū̃ros.','Taĩp, turiù.','Taĩp.'], next:'d'}], err:[{re:/turiu temperat[uū]r[aą]( |$|\.)/, tip:'Turiù + родительный: temperatūrà → temperatū̃ros.'}]},
 d:{npc:'Nuõ kadà?', ru:'С каких пор?', task:'Скажите: уже три дня (или со вчерашнего дня).', opts:[{say:['Jaũ trỹs dienàs.','Trỹs dienàs.'], next:'e'},{say:['Nuõ vãkar.'], next:'e'}]},
 e:{npc:'Išrašýsiu recèptą. Gérkite põ víeną tablètę trìs kartùs per̃ diẽną.', ru:'Я выпишу рецепт. Пейте по одной таблетке три раза в день.', task:'Поблагодарите врача.', opts:[{say:['Ãčiū, gýdytoja!','Ãčiū!','Labaĩ ãčiū!'], next:null}]}
}},

{id:'telefonas', t:'Telefonù', ru:'Телефон: позвать директора', icon:'talk', who:'Sekretõrė', start:'a', steps:{
 a:{npc:'Alió, klausaũ.', ru:'Алло, слушаю.', task:'Поздоровайтесь и представьтесь: «Это …».', opts:[{say:['Labà dienà, čià *.','Lãbas, čià *.','Čià *.'], next:'b'}], note:'По телефону «это Ольга» — čià Olga.'},
 b:{npc:'Labà dienà. Kuõ galiù padė́ti?', ru:'Добрый день. Чем могу помочь?', task:'Спросите, можно ли поговорить с директором.', opts:[{say:['Ar̃ galiù kalbė́ti sù dirèktoriumi?','Ar̃ gãlima sù dirèktoriumi?'], next:'c'}], err:[{re:/su direktorius/, tip:'sù + творительный: dirèktorius → sù dirèktoriumi.'}], dis:['dirèktorius']},
 c:{npc:'Jõ dabar̃ nėrà. Ar̃ gãlite perskam̃binti vėliaũ?', ru:'Его сейчас нет. Можете перезвонить позже?', task:'Скажите, что перезвоните позже.', opts:[{say:['Taĩp, perskam̃binsiu vėliaũ.','Geraĩ, perskam̃binsiu.','Perskam̃binsiu vėliaũ.'], next:'d'}], err:[{re:/perskambinu/, tip:'«Перезвоню» — будущее время: perskam̃binsiu.'}]},
 d:{npc:'Geraĩ. Vìso gẽro!', ru:'Хорошо. Всего доброго!', task:'Попрощайтесь.', opts:[{say:['Vìso gẽro!','Ikì pasimãtymo!','Ãčiū, ikì!'], next:null}]}
}},

{id:'migracija', t:'Migrãcijos tarnýboje', ru:'Миграционная служба: продление ВНЖ', icon:'clip', who:'Specialìstė', start:'a', steps:{
 a:{npc:'Labà dienà. Kuõ galiù padė́ti?', ru:'Добрый день. Чем могу помочь?', task:'Скажите, что хотите продлить вид на жительство.', opts:[{say:['Norė́čiau pratę̃sti leidìmą gyvénti.','Nóriu pratę̃sti leidìmą gyvénti.'], next:'b'}], err:[{re:/leidimas/, tip:'Продлить что? — винительный: leidìmas → leidìmą.'}], dis:['leidìmas']},
 b:{npc:'Ar̃ užsiregistrãvote?', ru:'Вы записывались заранее?', task:'Ответьте, что да.', opts:[{say:['Taĩp, užsiregistravaũ.','Taĩp.'], next:'c'}]},
 c:{npc:'Geraĩ. Užpìldykite prãšymą.', ru:'Хорошо. Заполните заявление.', task:'Спросите, какие документы нужны.', opts:[{say:['Kokių̃ dokumèntų reĩkia?','Kokių̃ dokumèntų dár reĩkia?'], next:'d'}], err:[{re:/kokie dokumentai/, tip:'reĩkia + родительный: kokių̃ dokumèntų.'}]},
 d:{npc:'Pãso ir núotraukos.', ru:'Паспорт и фотография.', task:'Спросите, сколько времени это займёт.', opts:[{say:['Kíek laĩko tai trùks?','Kíek laĩko trùks?'], next:'e'}]},
 e:{npc:'Ikì keturių̃ mė́nesių.', ru:'До четырёх месяцев.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Labaĩ ãčiū!','Ãčiū, vìso gẽro!'], next:null}]}
}},

{id:'oras', t:'Apiẽ órą', ru:'Сосед: погода и выходные', icon:'talk', who:'Kaimýnas', start:'a', steps:{
 a:{npc:'Lãbas! Kóks šiañdien šáltas óras!', ru:'Привет! Какая сегодня холодная погода!', task:'Согласитесь: да, холодно и идёт дождь.', opts:[{say:['Taĩp, šálta ir lỹja.','Taĩp, šálta.','Taĩp, lỹja.'], next:'b'}]},
 b:{npc:'Bèt rytój bùs šilčiaũ. Ką̃ veĩkėte saváitgalį?', ru:'Но завтра будет теплее. Что вы делали на выходных?', task:'Расскажите: были на даче, собирали грибы или смотрели фильм.', opts:[{say:['Buvaũ sodýboje.','Bùvome sodýboje.'], next:'c'},{say:['Grybavaũ miškè.'], next:'c'},{say:['Žiūrė́jau fìlmą.'], next:'c'}], err:[{re:/buvau sodyba/, tip:'Где? — местный падеж: sodýba → sodýboje.'},{re:/(esu|esame) sodyboje/, tip:'Это было на выходных — нужно прошедшее время: buvaũ.'}], note:'Прошедшее время: buvaũ — «я был(а)», bùvome — «мы были».'},
 c:{npc:'Puikù! Ar̃ bùvo smagù?', ru:'Отлично! Было весело?', task:'Скажите, что было очень весело.', opts:[{say:['Taĩp, bùvo labaĩ smagù.','Labaĩ smagù.','Taĩp.'], next:'d'}]},
 d:{npc:'Na, gerõs dienõs!', ru:'Ну, хорошего дня!', task:'Ответьте: спасибо, вам тоже.', opts:[{say:['Ãčiū, jùms taĩp pàt!','Ir̃ jùms!','Ãčiū!'], next:null}]}
}},

{id:'darbas', t:'Apiẽ dárbą', ru:'Экзамен: рассказ о работе', icon:'user', who:'Egzaminúotoja', start:'a', steps:{
 a:{npc:'Kuõ jū̃s dìrbate?', ru:'Кем вы работаете?', task:'Назовите профессию: учитель(ница), инженер или пенсионер(ка).', opts:[{say:['Àš dìrbu mókytoja.','Dìrbu mókytoja.','Àš dìrbu mókytoju.','Dìrbu mókytoju.'], next:'b'},{say:['Àš dìrbu inžiniẽriumi.','Dìrbu inžiniẽriumi.'], next:'b'},{say:['Àš esù peñsininkė.','Àš esù peñsininkas.','Esù peñsininkė.','Esù peñsininkas.'], next:'b'}], err:[{re:/dirbu (mokytojas|in[zž]inierius)/, tip:'Кем? — творительный падеж: mókytojas → mókytoju, inžiniẽrius → inžiniẽriumi.'}], note:'Dìrbu + творительный: dìrbu mókytoja — «работаю учительницей».', dis:['mókytojas']},
 b:{npc:'Kur̃ jū̃s dìrbate arbà dìrbote?', ru:'Где вы работаете или работали?', task:'Скажите: в школе, в больнице или в офисе.', opts:[{say:['Dìrbu mokỹkloje.','Dìrbau mokỹkloje.','Anksčiaũ dìrbau mokỹkloje.'], next:'c'},{say:['Dìrbu ligóninėje.','Dìrbau ligóninėje.'], next:'c'},{say:['Dìrbu biurè.','Dìrbau biurè.'], next:'c'}], err:[{re:/(mokykla|ligonin[eė]|biuras)( |$|\.)/, tip:'Где? — местный падеж: mokyklà → mokỹkloje, ligóninė → ligóninėje, biùras → biurè.'}]},
 c:{npc:'Ar̃ jùms patiñka jū́sų dárbas?', ru:'Вам нравится ваша работа?', task:'Ответьте.', opts:[{say:['Taĩp, mán patiñka màno dárbas.','Taĩp, patiñka.','Labaĩ patiñka.'], next:'d'},{say:['Nè, nepatiñka.'], next:'d'}], err:[{re:/^a[sš] patinka/, tip:'Нравится кому? — mán patiñka.'}]},
 d:{npc:'Ãčiū. Labaĩ geraĩ.', ru:'Спасибо. Очень хорошо.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū jùms!'], next:null}]}
}},

{id:'sventes', t:'Šveñtės ir svečiaĩ', ru:'Подруга: день рождения', icon:'cup', who:'Draũgė', start:'a', steps:{
 a:{npc:'Lãbas! Šiañdien màno gimtãdienis!', ru:'Привет! Сегодня мой день рождения!', task:'Поздравьте и пожелайте здоровья.', opts:[{say:['Sù gimtãdieniu! Linkiù sveikãtos!','Sù gimtãdieniu!','Sù gimtãdieniu! Linkiù láimės!'], next:'b'}], err:[{re:/linkiu sveikata/, tip:'linkė́ti + родительный: sveikatà → sveikãtos.'}], dis:['sveikatà']},
 b:{npc:'Ãčiū! Kviečiù tavè į svečiùs šeštãdienį.', ru:'Спасибо! Приглашаю тебя в гости в субботу.', task:'Поблагодарите за приглашение.', opts:[{say:['Ãčiū ùž kvietìmą!','Ãčiū, ateĩsiu!'], next:'c'}]},
 c:{npc:'Puikù! Ateĩk septiñtą vãlandą.', ru:'Отлично! Приходи в семь часов.', task:'Спросите, что принести.', opts:[{say:['Ką̃ atsinèšti?','Ką̃ mán atsinèšti?'], next:'d'}]},
 d:{npc:'Niẽko nereĩkia! Tiesióg ateĩk.', ru:'Ничего не нужно! Просто приходи.', task:'Скажите: хорошо, до субботы!', opts:[{say:['Geraĩ, ikì šeštãdienio!','Ikì šeštãdienio!','Geraĩ!'], next:null}], err:[{re:/iki [sš]e[sš]tadienis/, tip:'ikì + родительный: šeštãdienis → ikì šeštãdienio.'}]}
}}

],

/* картинки-подсказки: слово без ударений=эмодзи */
emoji: 'šuo=🐶 katė=🐱 arklys=🐴 karvė=🐮 kiaulė=🐷 avis=🐑 ožka=🐐 paukštis=🐦 višta=🐔 gaidys=🐓 antis=🦆 pelė=🐭 kiškis=🐰 triušis=🐇 lapė=🦊 vilkas=🐺 meška=🐻 bitė=🐝 uodas=🦟 žuvis=🐟 voverė=🐿️ bebras=🦫 šernas=🐗 elnias=🦌 banginis=🐋 delfinas=🐬 ryklys=🦈 liūtas=🦁 tigras=🐯 dramblys=🐘 beždžionė=🐒 žirafa=🦒 kupranugaris=🐫 vėžlys=🐢 varlė=🐸 gyvatė=🐍 krokodilas=🐊 pelėda=🦉 erelis=🦅 gulbė=🦢 papūga=🦜 drugelis=🦋 skruzdėlė=🐜 voras=🕷️ sraigė=🐌 ežys=🦔 ruonis=🦭 duona=🍞 pienas=🥛 kava=☕ arbata=🍵 sūris=🧀 sviestas=🧈 mėsa=🥩 kiaušinis=🥚 obuolys=🍎 bulvė=🥔 druska=🧂 sriuba=🍲 pyragas=🥧 morka=🥕 svogūnas=🧅 česnakas=🧄 pomidoras=🍅 agurkas=🥒 grybas=🍄 kriaušė=🍐 bananas=🍌 apelsinas=🍊 citrina=🍋 vynuogės=🍇 braškės=🍓 vyšnia=🍒 mėlynės=🫐 arbūzas=🍉 melionas=🍈 ananasas=🍍 persikas=🍑 kivis=🥝 baklažanas=🍆 kukurūzas=🌽 saldainis=🍬 šokoladas=🍫 ledai=🍨 tortas=🎂 sausainis=🍪 medus=🍯 salotos=🥗 sumuštinis=🥪 alus=🍺 vynas=🍷 blynai=🥞 ryžiai=🍚 kruasanas=🥐 spurga=🍩 krevetė=🦐 šampanas=🍾 riešutai=🥜 peilis=🔪 šaukštas=🥄 namas=🏠 lova=🛏️ kėdė=🪑 sofa=🛋️ durys=🚪 langas=🪟 raktas=🔑 lempa=💡 veidrodis=🪞 dušas=🚿 vonia=🛁 tualetas=🚽 televizorius=📺 kompiuteris=💻 telefonas=📱 muilas=🧼 kibiras=🪣 šluota=🧹 žirklės=✂️ plaktukas=🔨 baterija=🔋 dėžė=📦 kamuolys=⚽ balionas=🎈 lėlė=🪆 varpas=🔔 pjūklas=🪚 kirvis=🪓 kopėčios=🪜 laikrodis=⌚ žadintuvas=⏰ kempinė=🧽 mašina=🚗 autobusas=🚌 troleibusas=🚎 traukinys=🚆 taksi=🚕 dviratis=🚲 lėktuvas=✈️ laivas=🚢 sunkvežimis=🚚 motociklas=🏍️ traktorius=🚜 sraigtasparnis=🚁 paspirtukas=🛴 šviesoforas=🚦 lagaminas=🧳 žemėlapis=🗺️ kompasas=🧭 palapinė=⛺ degalinė=⛽ saulė=☀️ lietus=🌧️ sniegas=❄️ vėjas=💨 debesis=☁️ rūkas=🌫️ žaibas=⚡ vaivorykštė=🌈 mėnulis=🌙 žvaigždė=⭐ medis=🌳 miškas=🌲 gėlė=🌸 rožė=🌹 tulpė=🌷 kalnas=⛰️ jūra=🌊 lapas=🍃 ugnis=🔥 ledas=🧊 žemė=🌍 saulėgrąža=🌻 sala=🏝️ laužas=🏕️ akmuo=🪨 akis=👁️ ausis=👂 nosis=👃 burna=👄 ranka=✋ koja=🦵 dantis=🦷 širdis=❤️ liežuvis=👅 plaukai=💇 kaulas=🦴 smegenys=🧠 plaučiai=🫁 raumuo=💪 pėda=🦶 ašara=💧 barzda=🧔 kepurė=🧢 šalikas=🧣 pirštinės=🧤 kelnės=👖 suknelė=👗 marškiniai=👔 paltas=🧥 kojinės=🧦 batai=👞 sportbačiai=👟 akiniai=👓 skėtis=☂️ kuprinė=🎒 žiedas=💍 šortai=🩳 kaklaraištis=👔 karūna=👑 rankinė=👜 skrybėlė=👒 gydytojas=👨‍⚕️ gydytoja=👩‍⚕️ policininkas=👮 virėjas=👨‍🍳 mokytojas=👨‍🏫 mokytoja=👩‍🏫 ūkininkas=👨‍🌾 statybininkas=👷 kirpėja=💇‍♀️ ugniagesys=👨‍🚒 studentas=👨‍🎓 kūdikis=👶 berniukas=👦 mergaitė=👧 senelis=👴 senelė=👵 šeima=👨‍👩‍👧 nuotaka=👰 ligoninė=🏥 mokykla=🏫 bankas=🏦 paštas=🏤 viešbutis=🏨 bažnyčia=⛪ pilis=🏰 fontanas=⛲ gamykla=🏭 stadionas=🏟️ tiltas=🌉 vaistai=💊 tabletė=💊 termometras=🌡️ pleistras=🩹 švirkštas=💉 knyga=📖 pieštukas=✏️ laiškas=✉️ laikraštis=📰 pinigai=💶 kortelė=💳 krepšelis=🧺 vežimėlis=🛒 dovana=🎁 eglutė=🎄 žvakė=🕯️ puokštė=💐 fejerverkas=🎆 muzika=🎵 gitara=🎸 pianinas=🎹 smuikas=🎻 būgnas=🥁 futbolas=⚽ krepšinis=🏀 tenisas=🎾 tinklinis=🏐 šachmatai=♟️ slidės=🎿 pačiūžos=⛸️ medalis=🏅 teatras=🎭 kinas=🎬 fotoaparatas=📷 nuotrauka=🖼️ kalendorius=📅 pasas=🛂 raštas=📄 robotas=🤖 vėliava=🚩 kryžius=✝️ angelas=👼 siūlai=🧵 adata=🪡 miegoti=😴 verkti=😢 juoktis=😂 pykti=😠 bėgti=🏃 plaukti=🏊 eiti=🚶 valgyti=🍽️ gerti=🥤 rašyti=✍️ skaityti=📖 dainuoti=🎤 šokti=💃 skambinti=📞 vairuoti=🚗 žvejoti=🎣 megzti=🧶 piešti=🎨 žiūrėti=👀 klausytis=🎧 karšta=🥵 šalta=🥶 linksmas=😄 liūdnas=😢 piktas=😡 meilė=❤️ idėja=💡 raudonas=🔴 geltonas=🟡 žalias=🟢 mėlynas=🔵 juodas=⚫ baltas=⚪ rudas=🟤 oranžinis=🟠 violetinis=🟣',

topics: [
/* Слова дописываются только в конец темы: номер слова в теме — это id его карточки. */
 {id:'labas', t:'Pasisveĩkinimas', ru:'Приветствия и вежливость', lvl:'A1', words:[
  ['Lãbas','привет'],['Labà dienà','добрый день'],['Lãbas rýtas','доброе утро'],['Lãbas vãkaras','добрый вечер'],['Labãnakt','спокойной ночи'],
  ['Ãčiū','спасибо'],['Prašaũ','пожалуйста (прошу)'],['Atsiprašaũ','извините'],['Taĩp','да'],['Nè','нет'],['Ikì pasimãtymo','до свидания'],
  ['Vìso gẽro','всего доброго'],['Malonù susipažìnti','приятно познакомиться'],['Kaĩp sẽkasi?','как дела?'],['Geraĩ','хорошо'],['Puikù','отлично'],
  ['Nežinaũ','не знаю'],['Nesuprantù','не понимаю'],['Gãlite pakartóti?','можете повторить?'],['Lėčiaũ, prašaũ','медленнее, пожалуйста'],
  ['Sveikì','здравствуйте'],['Sudiẽ','пока, до свидания'],['Ikì rytójaus','до завтра'],['Labaĩ ãčiū','большое спасибо'],['Nėrà ùž ką̃','не за что'],
  ['Gerõs keliõnės!','счастливого пути!'],['Skanaũs!','приятного аппетита!'],['Ar̃ gãlima?','можно?'],['žìnoma','конечно'],['gál','может быть'],
  ['Atléiskite','простите'],['Neblogaĩ','неплохо'],['Blogaĩ','плохо'],['põnas','господин'],['ponià','госпожа']]},
 {id:'seima', t:'Šeimà', ru:'Семья', lvl:'A1', words:[
  ['šeimà','семья'],['mamà','мама'],['tė̃tis','папа'],['mótina','мать'],['tė́vas','отец'],['tėvaĩ','родители'],['sūnùs','сын'],['duktė̃','дочь'],
  ['brólis','брат'],['sesuõ','сестра'],['výras','муж'],['žmonà','жена'],['vaĩkas','ребёнок'],['vaikaĩ','дети'],['anū̃kas','внук'],['anū̃kė','внучка'],
  ['senẽlis','дедушка'],['senẽlė','бабушка'],['giminė̃','родня, родственник'],['dė̃dė','дядя'],['tetà','тётя'],['pùsbrolis','двоюродный брат'],
  ['pùsseserė','двоюродная сестра'],['úošvis','тесть, свёкор'],['úošvė','тёща, свекровь'],['žéntas','зять'],['martì','невестка'],
  ['kū̃dikis','младенец'],['berniùkas','мальчик'],['mergáitė','девочка'],['móteris','женщина'],['žmogùs','человек'],['žmónės','люди'],
  ['vaikìnas','парень'],['merginà','девушка'],['draũgas','друг'],['draũgė','подруга'],['kaimýnas','сосед'],['kaimýnė','соседка'],
  ['pažį́stamas','знакомый'],['vẽdęs','женат'],['ištekė́jusi','замужем'],['išsiskýręs','разведён'],['našlỹs','вдовец'],['našlė̃','вдова'],
  ['ámžius','возраст'],['gimtãdienis','день рождения'],['vestùvės','свадьба'],['var̃das','имя'],['pavardė̃','фамилия'],['sutuoktìnis','супруг'],
  ['dvyniaĩ','близнецы'],
  ['paauglỹs','подросток'],['suáugęs','взрослый'],['sẽnis','старик'],['močiùtė','бабуля'],['pãmotė','мачеха'],['patė́vis','отчим'],
  ['našláitis','сирота'],['jaunìkis','жених'],['núotaka','невеста'],['sántuoka','брак'],['skyrýbos','развод'],['krikštỹnos','крестины'],
  ['láidotuvės','похороны'],['vaikỹstė','детство'],['jaunỹstė','молодость'],['senãtvė','старость'],['kartà','поколение'],['sváinis','свояк, шурин'],
  ['gimináitis','родственник'],['gimináitė','родственница'],['bičiùlis','приятель']]},
 {id:'skaiciai', t:'Skaĩčiai', ru:'Числа', lvl:'A1', words:[
  ['víenas','один'],['dù','два'],['trỹs','три'],['keturì','четыре'],['penkì','пять'],['šešì','шесть'],['septynì','семь'],['aštuonì','восемь'],
  ['devynì','девять'],['dẽšimt','десять'],['vienúolika','одиннадцать'],['dvìdešimt','двадцать'],['šim̃tas','сто'],['tū́kstantis','тысяча'],
  ['eũras','евро'],['nùlis','ноль'],['dvýlika','двенадцать'],['trýlika','тринадцать'],['keturiólika','четырнадцать'],['penkiólika','пятнадцать'],
  ['šešiólika','шестнадцать'],['septyniólika','семнадцать'],['aštuoniólika','восемнадцать'],['devyniólika','девятнадцать'],['trìsdešimt','тридцать'],
  ['kẽturiasdešimt','сорок'],['peñkiasdešimt','пятьдесят'],['šẽšiasdešimt','шестьдесят'],['septýniasdešimt','семьдесят'],
  ['aštúoniasdešimt','восемьдесят'],['devýniasdešimt','девяносто'],['milijõnas','миллион'],['pìrmas','первый'],['añtras','второй'],
  ['trẽčias','третий'],['ketvir̃tas','четвёртый'],['peñktas','пятый'],['šẽštas','шестой'],['septiñtas','седьмой'],['aštuñtas','восьмой'],
  ['deviñtas','девятый'],['dešim̃tas','десятый'],['pùsė','половина'],['ceñtas','цент'],['kíek?','сколько?'],['skaĩčius','число'],['nùmeris','номер']]},
 {id:'laikas', t:'Laĩkas', ru:'Время и дни недели', lvl:'A1', words:[
  ['pirmãdienis','понедельник'],['antrãdienis','вторник'],['trečiãdienis','среда'],['ketvirtãdienis','четверг'],['penktãdienis','пятница'],
  ['šeštãdienis','суббота'],['sekmãdienis','воскресенье'],['šiañdien','сегодня'],['rytój','завтра'],['vãkar','вчера'],['dabar̃','сейчас'],
  ['dienà','день'],['saváitė','неделя'],['mė́nuo','месяц'],['mẽtai','год'],['valandà','час'],['saũsis','январь'],['vasãris','февраль'],
  ['kóvas','март'],['balañdis','апрель'],['gegužė̃','май'],['biržẽlis','июнь'],['líepa','июль'],['rugpjū́tis','август'],['rugsė́jis','сентябрь'],
  ['spãlis','октябрь'],['lãpkritis','ноябрь'],['grúodis','декабрь'],['pavãsaris','весна'],['vãsara','лето'],['ruduõ','осень'],['žiemà','зима'],
  ['rýtas','утро'],['vãkaras','вечер'],['naktìs','ночь'],['pópietė','время после обеда'],['vidùrdienis','полдень'],['vidùrnaktis','полночь'],
  ['minùtė','минута'],['sekùndė','секунда'],['ùžvakar','позавчера'],['porýt','послезавтра'],['saváitgalis','выходные'],['datà','дата'],
  ['kalendõrius','календарь'],['laĩkrodis','часы'],['ankstì','рано'],['vėlaĩ','поздно'],['greĩtai','быстро, скоро'],['dažnaĩ','часто'],
  ['kar̃tais','иногда'],['visadà','всегда'],['niekadà','никогда'],['retaĩ','редко'],['priẽš','до; назад (о времени)'],['põ','после'],
  ['kadà?','когда?'],['Kíek valandų̃?','который час?'],['atóstogos','отпуск, каникулы'],['ketvir̃tis','четверть'],['pùsvalandis','полчаса'],
  ['mẽtų laĩkas','время года'],['praeitìs','прошлое'],['ateitìs','будущее'],['šį̃ryt','сегодня утром'],['šįvãkar','сегодня вечером'],
  ['šiẽmet','в этом году'],['pérnai','в прошлом году']]},
 {id:'maistas', t:'Maĩstas', ru:'Еда и напитки', lvl:'A1', words:[
  ['dúona','хлеб'],['píenas','молоко'],['kavà','кофе'],['arbatà','чай'],['vanduõ','вода'],['sùltys','сок'],['sū́ris','сыр'],
  ['svíestas','сливочное масло'],['mėsà','мясо'],['žuvìs','рыба'],['kiaušìnis','яйцо'],['obuolỹs','яблоко'],['bùlvė','картофель'],['cùkrus','сахар'],
  ['druskà','соль'],['sriubà','суп'],['pyrãgas','пирог'],['batònas','батон'],['bandẽlė','булочка'],['grietìnė','сметана'],['varškė̃','творог'],
  ['jogùrtas','йогурт'],['kefỹras','кефир'],['dešrà','колбаса'],['kum̃pis','ветчина'],['vištíena','курятина'],['kiaulíena','свинина'],
  ['jautíena','говядина'],['vištà','курица'],['rỹžiai','рис'],['makarõnai','макароны'],['kruõpos','крупа'],['grìkiai','гречка'],['mìltai','мука'],
  ['aliẽjus','растительное масло'],['pipìrai','перец (молотый)'],['daržóvės','овощи'],['vaĩsiai','фрукты'],['morkà','морковь'],['kopū̃stas','капуста'],
  ['svogū̃nas','лук'],['česnãkas','чеснок'],['pomidòras','помидор'],['agur̃kas','огурец'],['burokė̃lis','свёкла'],['grỹbas','гриб'],
  ['kriáušė','груша'],['banãnas','банан'],['apelsìnas','апельсин'],['citrinà','лимон'],['vỹnuogės','виноград'],['brãškės','клубника'],
  ['úogos','ягоды'],['saldaĩnis','конфета'],['šokolãdas','шоколад'],['ledaĩ','мороженое'],['tòrtas','торт'],['sausaĩnis','печенье'],['medùs','мёд'],
  ['uogiẽnė','варенье'],['kõšė','каша'],['salõtos','салат'],['sumuštìnis','бутерброд'],['cepelìnai','цеппелины'],['šaltìbarščiai','холодный борщ'],
  ['alùs','пиво'],['vỹnas','вино'],['girà','квас'],['pùsryčiai','завтрак'],['piẽtūs','обед'],['vakariẽnė','ужин'],['val̃gis','блюдо, еда'],
  ['lėkštė̃','тарелка'],['puodẽlis','чашка'],['stiklìnė','стакан'],['šakùtė','вилка'],['peĩlis','нож'],['šáukštas','ложка'],['bùtelis','бутылка'],
  ['skanùs','вкусный'],['álkanas','голодный'],['válgyti','есть, кушать'],['gérti','пить'],['vìrti','варить'],['kèpti','печь, жарить'],
  ['gamìnti','готовить'],['meniù','меню'],['padavė́jas','официант'],['kavìnė','кафе'],['restorãnas','ресторан'],['są́skaita','счёт'],
  ['kotlètas','котлета'],['kepsnỹs','жаркое, стейк'],['dešrẽlė','сосиска'],['pãdažas','соус'],['majonèzas','майонез'],['garstỹčios','горчица'],
  ['ãctas','уксус'],['príeskoniai','специи'],['krãpai','укроп'],['petrãžolės','петрушка'],['slyvà','слива'],['vyšnià','вишня'],['aviẽtė','малина'],
  ['mėlỹnės','черника'],['riešutaĩ','орехи'],['arbū̃zas','арбуз'],['kiaušiniẽnė','яичница'],['blỹnai','блины'],
  ['minerãlinis vanduõ','минеральная вода'],['gazúotas','газированный'],['ištrõškęs','испытывающий жажду'],['sótus','сытый'],['pòrcija','порция'],
  ['riekė̃','ломоть хлеба'],['trupinỹs','крошка'],['grietinė̃lė','сливки'],['taukaĩ','жир, сало'],['lašiniaĩ','сало'],['kalakutíena','индюшатина'],
  ['avíena','баранина'],['lašišà','лосось'],['sil̃kė','селёдка'],['ménkė','треска'],['kárpis','карп'],['lydekà','щука'],['krevètė','креветка'],
  ['pupẽlė','фасолина'],['žìrnis','горошина'],['kukurū̃zas','кукуруза'],['ridìkas','редис'],['moliū̃gas','тыква'],['cukìnija','кабачок'],
  ['baklažãnas','баклажан'],['pãprika','сладкий перец'],['per̃sikas','персик'],['abrikòsas','абрикос'],['meliònas','дыня'],['ananãsas','ананас'],
  ['mandarìnas','мандарин'],['datùlė','финик'],['razinà','изюминка'],['serbeñtas','смородина'],['agrãstas','крыжовник'],['spañguolė','клюква'],
  ['gérvuogė','ежевика'],['žémuogė','земляника'],['migdõlas','миндаль'],['cinamònas','корица'],['vanìlė','ваниль'],['mėtà','мята'],
  ['spùrga','пончик'],['želė̃','желе'],['kompòtas','компот'],['limonãdas','лимонад'],['kakavà','какао'],['degtìnė','водка'],['konjãkas','коньяк'],
  ['šampãnas','шампанское'],['kùgelis','картофельная запеканка'],['sultinỹs','бульон'],['bar̃ščiai','борщ'],['ùžkandis','закуска'],
  ['deser̃tas','десерт'],['pãtiekalas','блюдо'],['maĩstas','еда'],['gė́rimas','напиток'],['skõnis','вкус'],['kvãpas','запах'],['apetìtas','аппетит'],
  ['dietà','диета'],['vegetãras','вегетарианец']]},
 {id:'miestas', t:'Miẽstas', ru:'Город и транспорт', lvl:'A1', words:[
  ['miẽstas','город'],['gãtvė','улица'],['namaĩ','дом (жильё)'],['bùtas','квартира'],['kambarỹs','комната'],['parduotùvė','магазин'],
  ['váistinė','аптека'],['ligóninė','больница'],['stotìs','вокзал, станция'],['autobùsas','автобус'],['traukinỹs','поезд'],['bìlietas','билет'],
  ['į kaĩrę','налево'],['į dẽšinę','направо'],['tiẽsiai','прямо'],['čià','здесь'],['teñ','там'],['kur̃?','где? куда?'],['ceñtras','центр'],
  ['aikštė̃','площадь'],['tìltas','мост'],['ùpė','река'],['párkas','парк'],['bažnýčia','церковь'],['muziẽjus','музей'],['teãtras','театр'],
  ['kìnas','кино'],['bibliotekà','библиотека'],['mokyklà','школа'],['universitètas','университет'],['pãštas','почта'],['bánkas','банк'],
  ['polìcija','полиция'],['viẽšbutis','гостиница'],['tur̃gus','рынок'],['prekýbos ceñtras','торговый центр'],['sánkryža','перекрёсток'],
  ['šalìgatvis','тротуар'],['šviesofòras','светофор'],['pérėja','пешеходный переход'],['kam̃pas','угол'],['nãmas','дом (здание)'],
  ['pãstatas','здание'],['rajònas','район'],['káimas','деревня'],['sóstinė','столица'],['ãdresas','адрес'],['šalià','рядом'],['tolì','далеко'],
  ['artì','близко'],['netolì','недалеко'],['príešais','напротив'],['ùž','за'],['žemė́lapis','карта'],
  ['alė́ja','аллея'],['skvèras','сквер'],['fontãnas','фонтан'],['úostas','порт'],['kãpinės','кладбище'],['vienuolýnas','монастырь'],
  ['kãtedra','кафедральный собор'],['cer̃kvė','православная церковь'],['sinagogà','синагога'],['koplyčià','часовня'],['rõtušė','ратуша'],
  ['kepyklà','пекарня'],['mė̃sinė','мясной магазин'],['knygýnas','книжный магазин'],['kiòskas','киоск'],['sándėlis','склад'],
  ['prokuratūrà','прокуратура'],['príemiestis','пригород'],['miestẽlis','городок'],['prospèktas','проспект'],['sker̃sgatvis','переулок'],
  ['žíedas','кольцо'],['tùnelis','тоннель'],['súolas','скамья'],['gyvéntojas','житель'],['praeĩvis','прохожий'],['vaĩras','руль'],
  ['ìškaba','вывеска'],['rodỹklė','стрелка, указатель'],['pakraštỹs','окраина'],['apýlinkė','окрестность, округ']]},
 {id:'namai', t:'Namaĩ', ru:'Дом и квартира', lvl:'A1', words:[
  ['virtùvė','кухня'],['miegamàsis','спальня'],['svetaĩnė','гостиная'],['vonià','ванна, ванная'],['tualètas','туалет'],['príeškambaris','прихожая'],
  ['balkònas','балкон'],['korìdorius','коридор'],['aũkštas','этаж'],['láiptai','лестница'],['lìftas','лифт'],['dùrys','дверь'],['lángas','окно'],
  ['síena','стена'],['griñdys','пол'],['lùbos','потолок'],['stógas','крыша'],['kiẽmas','двор'],['sõdas','сад'],['garãžas','гараж'],['rūsỹs','подвал'],
  ['stãlas','стол'],['kėdė̃','стул'],['lóva','кровать'],['spìnta','шкаф'],['sofà','диван'],['fòtelis','кресло'],['lentýna','полка'],
  ['véidrodis','зеркало'],['lémpa','лампа'],['kìlimas','ковёр'],['užúolaidos','шторы'],['pagálvė','подушка'],['añtklodė','одеяло'],
  ['pavéikslas','картина'],['šaldytùvas','холодильник'],['virỹklė','плита'],['órkaitė','духовка'],['skalbìmo mašinà','стиральная машина'],
  ['indãplovė','посудомоечная машина'],['púodas','кастрюля'],['keptùvė','сковорода'],['virdulỹs','чайник'],['dùšas','душ'],['kriauklė̃','раковина'],
  ['muĩlas','мыло'],['rañkšluostis','полотенце'],['šampū̃nas','шампунь'],['televìzorius','телевизор'],['kompiùteris','компьютер'],['rãktas','ключ'],
  ['šìldymas','отопление'],['elektrà','электричество'],['dùjos','газ'],['núoma','аренда'],['núomininkas','арендатор, жилец'],['šeiminiñkas','хозяин'],
  ['mókesčiai','платежи, налоги'],['dviejų̃ kambarių̃ bùtas','двухкомнатная квартира'],['bal̃dai','мебель'],
  ['komunãliniai mókesčiai','коммунальные платежи'],['núomos sutartìs','договор аренды'],['ùžstatas','залог'],['skaitìklis','счётчик'],
  ['láiptinė','подъезд'],['spynà','замок'],['šìldyti','греть, отапливать'],['vėdìnti','проветривать'],['daugiabùtis','многоквартирный дом'],
  ['sodýba','усадьба, дача'],
  ['židinỹs','камин'],['krósnis','печь'],['radiãtorius','радиатор'],['čiáupas','кран'],['vam̃zdis','труба'],['sleñkstis','порог'],
  ['rañkena','ручка (двери)'],['tvorà','забор'],['var̃tai','ворота'],['terasà','терраса'],['palė́pė','мансарда'],['pastógė','чердак, кров'],
  ['plytẽlė','плитка'],['plytà','кирпич'],['tapètai','обои'],['dažaĩ','краска'],['parkètas','паркет'],['komodà','комод'],['stálčius','ящик стола'],
  ['spintẽlė','шкафчик'],['staliùkas','столик'],['taburètė','табурет'],['čiužinỹs','матрас'],['paklõdė','простыня'],['ùžvalkalas','наволочка'],
  ['pãtalynė','постельное бельё'],['stáltiesė','скатерть'],['šviestùvas','светильник'],['jungìklis','выключатель'],['kištùkas','вилка (электр.)'],
  ['rozètė','розетка'],['ventiliãtorius','вентилятор'],['įkurtùvės','новоселье'],['kaimynỹstė','соседство'],['tvarkà','порядок'],
  ['netvarkà','беспорядок']]},
 {id:'kunas', t:'Kū́nas', ru:'Тело', lvl:'A1', words:[
  ['kū́nas','тело'],['véidas','лицо'],['akìs','глаз'],['ausìs','ухо'],['nósis','нос'],['burnà','рот'],['lū́pos','губы'],['plaukaĩ','волосы'],
  ['kãklas','шея'],['pečiaĩ','плечи'],['rankà','рука'],['pir̃štas','палец'],['nùgara','спина'],['krūtìnė','грудь'],['kója','нога'],['kẽlis','колено'],
  ['pėdà','стопа'],['širdìs','сердце'],['skrañdis','желудок'],['óda','кожа'],['káulas','кость'],['liežùvis','язык (орган)'],['alkū́nė','локоть'],
  ['kaktà','лоб'],['smãkras','подбородок'],['barzdà','борода'],['ū̃sai','усы'],
  ['smẽgenys','мозг'],['káukolė','череп'],['añtakis','бровь'],['blakstíena','ресница'],['vyzdỹs','зрачок'],['skrúostas','щека'],
  ['žandìkaulis','челюсть'],['dañtenos','дёсны'],['gomurỹs','нёбо'],['plaũčiai','лёгкие'],['kẽpenys','печень'],['ìnkstas','почка'],['raumuõ','мышца'],
  ['ner̃vas','нерв'],['kraujãgyslė','сосуд'],['venà','вена'],['sąnarỹs','сустав'],['stùburas','позвоночник'],['šónkaulis','ребро'],['petỹs','плечо'],
  ['ríešas','запястье'],['délnas','ладонь'],['kùmštis','кулак'],['nykštỹs','большой палец'],['nãgas','ноготь'],['šlaunìs','бедро'],
  ['kul̃nas','пятка'],['juosmuõ','талия'],['klùbas','бедро; клуб'],['raukšlė̃','морщина'],['ãšara','слеза'],['prãkaitas','пот'],['bal̃sas','голос'],
  ['regà','зрение'],['klausà','слух']]},
 {id:'kasdiena', t:'Màno dienà', ru:'Мой день', lvl:'A1', words:[
  ['kéltis','вставать'],['praũstis','умываться'],['valýtis dantìs','чистить зубы'],['máudytis','купаться'],['reñgtis','одеваться'],
  ['šukúotis','причёсываться'],['pusryčiáuti','завтракать'],['pietáuti','обедать'],['vakarieniáuti','ужинать'],['eĩti','идти'],['važiúoti','ехать'],
  ['grį̃žti','возвращаться'],['ilsė́tis','отдыхать'],['miegóti','спать'],['atsibùsti','проснуться'],['gul̃ti','ложиться'],['tvarkýti','убирать'],
  ['pláuti','мыть'],['skal̃bti','стирать'],['lýginti','гладить'],['siur̃bti','пылесосить'],['pir̃kti','покупать'],['žiūrė́ti','смотреть'],
  ['klausýtis','слушать'],['skam̃binti','звонить'],['rašýti','писать'],['láukti','ждать'],['išeĩti','выйти, уйти'],['ateĩti','прийти'],
  ['sėdė́ti','сидеть'],['stovė́ti','стоять'],['gulė́ti','лежать'],['kasdiẽn','каждый день'],['rytè','утром'],['vakarè','вечером'],['nãktį','ночью'],
  ['diẽną','днём'],['paskuĩ','потом'],['pirmiáusia','сначала'],
  ['atsikélti','встать'],['pabùsti','проснуться'],['snáusti','дремать'],['sapnúoti','видеть сон'],['sãpnas','сон (сновидение)'],['miẽgas','сон'],
  ['džiovìnti','сушить'],['šlúostyti','вытирать'],['šlúoti','подметать'],['valýti','чистить'],['klóti','стелить'],['láistyti','поливать'],
  ['šérti','кормить (животных)'],['vedžióti','водить, выгуливать'],['budė́ti','дежурить'],['į́protis','привычка'],['rū̃pestis','забота'],
  ['pareigà','обязанность'],['žadintùvas','будильник']]},
 {id:'veiksmazodziai', t:'Veiksmãžodžiai', ru:'Главные глаголы', lvl:'A1', words:[
  ['bū́ti','быть'],['turė́ti','иметь'],['norė́ti','хотеть'],['galė́ti','мочь'],['reikė́ti','быть нужным'],['mokė́ti','уметь; платить'],
  ['žinóti','знать'],['supràsti','понимать'],['manýti','думать, полагать'],['galvóti','думать'],['matýti','видеть'],['girdė́ti','слышать'],
  ['sakýti','говорить, сказать'],['kláusti','спрашивать'],['atsakýti','отвечать'],['prašýti','просить'],['dúoti','давать'],['im̃ti','брать'],
  ['nèšti','нести'],['dė́ti','класть'],['ràsti','найти'],['ieškóti','искать'],['pradė́ti','начинать'],['baĩgti','заканчивать'],['darýti','делать'],
  ['padė́ti','помочь'],['mė́gti','любить (что-то делать)'],['mylė́ti','любить (кого-то)'],['patìkti','нравиться'],['atidarýti','открыть'],
  ['uždarýti','закрыть'],['mókyti','учить (кого-то)'],['pamir̃šti','забыть'],['prisimiñti','вспомнить'],['keĩsti','менять'],['sių̃sti','посылать'],
  ['gáuti','получать'],['pardúoti','продать'],['kainúoti','стоить'],['kviẽsti','приглашать'],['susitìkti','встретиться'],
  ['lankýti','навещать, посещать'],['keliáuti','путешествовать'],['bė́gti','бежать'],['vairúoti','водить (машину)'],['skrìsti','лететь'],
  ['plaũkti','плыть'],['dainúoti','петь'],['šókti','танцевать'],['žaĩsti','играть'],['piẽšti','рисовать'],['juõktis','смеяться'],['ver̃kti','плакать'],
  ['tikė́ti','верить'],['tikė́tis','надеяться'],['bijóti','бояться'],['jaũstis','чувствовать себя'],['pãsakoti','рассказывать'],
  ['áiškinti','объяснять'],['ródyti','показывать'],['naudóti','использовать'],['pìldyti','заполнять'],['pasirašýti','подписать'],
  ['užsisakýti','заказать'],['registrúotis','записаться'],['sustóti','остановиться'],['pérsėsti','пересесть'],['išlìpti','выйти (из транспорта)'],
  ['įlìpti','сесть (в транспорт)']]},
 {id:'drabuziai', t:'Drabùžiai ir spálvos', ru:'Одежда и цвета', lvl:'A1', words:[
  ['drabùžiai','одежда'],['marškiniaĩ','рубашка'],['palaidìnė','блузка'],['megztìnis','свитер'],['kélnės','брюки'],['džìnsai','джинсы'],
  ['sijõnas','юбка'],['suknẽlė','платье'],['švar̃kas','пиджак'],['páltas','пальто'],['striùkė','куртка'],['kostiùmas','костюм'],['kepùrė','шапка'],
  ['šãlikas','шарф'],['pir̃štinės','перчатки'],['bãtai','обувь, ботинки'],['kójinės','носки'],['šlepẽtės','тапочки'],['dir̃žas','ремень'],
  ['kaklãraištis','галстук'],['rañkinė','сумочка'],['krepšỹs','сумка'],['kuprìnė','рюкзак'],['skė̃tis','зонт'],['dỹdis','размер'],
  ['matúotis','примерять'],['vilkė́ti','быть одетым (в)'],['avė́ti','быть обутым (в)'],['spalvà','цвет'],['báltas','белый'],['júodas','чёрный'],
  ['raudónas','красный'],['geltónas','жёлтый'],['žãlias','зелёный'],['mė́lynas','синий'],['rùdas','коричневый'],['pìlkas','серый'],
  ['rõžinis','розовый'],['violètinis','фиолетовый'],['oránžinis','оранжевый'],['žýdras','голубой'],
  ['skrybėlė̃','шляпа'],['kailiniaĩ','шуба'],['liemẽnė','жилет'],['gòlfas','водолазка'],['šòrtai','шорты'],['liemenė̃lė','бюстгальтер'],
  ['pižamà','пижама'],['chalãtas','халат'],['pãdas','подошва'],['apýkaklė','воротник'],['rankóvė','рукав'],['kišẽnė','карман'],['sagà','пуговица'],
  ['užtrauktùkas','молния'],['siū́las','нитка'],['audinỹs','ткань'],['mẽdvilnė','хлопок'],['vìlna','шерсть'],['lìnas','лён'],['šil̃kas','шёлк'],
  ['káilis','мех'],['aũskaras','серьга'],['apýrankė','браслет'],['grandinė̃lė','цепочка'],['madà','мода'],['madìngas','модный'],
  ['langúotas','клетчатый'],['dryžúotas','полосатый'],['márgas','пёстрый'],['spalvótas','цветной'],['auksìnis','золотой'],['sidabrìnis','серебряный'],
  ['ãtspalvis','оттенок'],['áuksas','золото'],['sidãbras','серебро'],['sandãlas','сандалия']]},
 {id:'pirkiniai', t:'Pirkiniaĩ', ru:'Покупки и деньги', lvl:'A1', words:[
  ['pinigaĩ','деньги'],['káina','цена'],['brangùs','дорогой'],['pigùs','дешёвый'],['núolaida','скидка'],['kasà','касса'],['kãsininkė','кассирша'],
  ['pardavė́jas','продавец'],['pirkė́jas','покупатель'],['krepšẽlis','корзинка'],['vežimė̃lis','тележка'],['maišẽlis','пакет'],['čèkis','чек'],
  ['kortẽlė','карточка'],['grąžà','сдача'],['kilogrãmas','килограмм'],['grãmas','грамм'],['lìtras','литр'],['pakuõtė','упаковка'],['dėžùtė','коробка'],
  ['gãbalas','кусок'],['prẽkė','товар'],['pirkinỹs','покупка'],['atidarýta','открыто'],['uždarýta','закрыто'],['dárbo laĩkas','часы работы'],
  ['eilė̃','очередь'],['dár','ещё'],['vìskas','всё'],['tìk','только'],['daũg','много'],['mažaĩ','мало'],['trùputį','немного'],
  ['Kíek kainúoja?','сколько стоит?'],['Ar̃ gãlima mokė́ti kortelè?','можно заплатить картой?'],['Norė́čiau','я бы хотел(а)'],
  ['prekýbininkas','торговец'],['prekýba','торговля'],['reklamà','реклама'],['vitrinà','витрина'],['kvìtas','квитанция'],['garántija','гарантия'],
  ['kokýbė','качество'],['kiẽkis','количество'],['svarstỹklės','весы'],['sver̃ti','взвешивать; весить'],['mãtas','мера'],['mètras','метр'],
  ['centimètras','сантиметр'],['pusañtro','полтора'],['porà','пара'],['tùzinas','дюжина'],['nemókamas','бесплатный'],['riñktis','выбирать'],
  ['grąžìnti','вернуть (вещь)'],['tìkti','подходить'],['banknòtas','банкнота'],['monetà','монета'],['skolà','долг'],['pãjamos','доходы'],
  ['ìšlaidos','расходы'],['tur̃tas','богатство, имущество'],['pel̃nas','прибыль'],['kredìtas','кредит']]},
 {id:'transportas', t:'Transpòrtas', ru:'Транспорт и поездки', lvl:'A1', words:[
  ['mašinà','машина'],['automobìlis','автомобиль'],['troleibùsas','троллейбус'],['taksì','такси'],['dvìratis','велосипед'],['lėktùvas','самолёт'],
  ['laĩvas','корабль'],['stotẽlė','остановка'],['óro úostas','аэропорт'],['autobùsų stotìs','автовокзал'],['perònas','перрон'],
  ['kẽlias','дорога, путь'],['keliõnė','поездка, путешествие'],['bagãžas','багаж'],['lagamìnas','чемодан'],['tvarkãraštis','расписание'],
  ['išvykìmas','отправление'],['atvykìmas','прибытие'],['vairúotojas','водитель'],['keleĩvis','пассажир'],['vietà','место'],['įėjìmas','вход'],
  ['išėjìmas','выход'],['kontroliẽrius','контролёр'],['vairúotojo pažymė́jimas','водительские права'],['degalìnė','заправка'],
  ['stovė́jimo aikštẽlė','парковка'],['kam̃štis','пробка'],['pėsčiomìs','пешком'],['vėlúoti','опаздывать'],['atvažiúoti','приехать'],
  ['išvažiúoti','уехать'],
  ['suñkvežimis','грузовик'],['motocìklas','мотоцикл'],['mopèdas','мопед'],['trãktorius','трактор'],['kéltas','паром'],['váltis','лодка'],
  ['sraigtãsparnis','вертолёт'],['vagònas','вагон'],['kupė̃','купе'],['pilòtas','пилот'],['padangà','шина'],['rãtas','колесо'],
  ['varìklis','двигатель'],['stãbdis','тормоз'],['stabdýti','тормозить'],['sėdỹnė','сиденье'],['benzìnas','бензин'],['dyzelìnas','дизель'],
  ['degalaĩ','топливо'],['greĩtis','скорость'],['pléntas','шоссе'],['tãkas','тропа'],['pósūkis','поворот'],['eĩsmas','движение'],['avãrija','авария'],
  ['baudà','штраф'],['vairãvimas','вождение'],['maršrùtas','маршрут'],['atstùmas','расстояние'],['kilomètras','километр'],['pavėlúoti','опоздать'],
  ['nusiléisti','приземлиться, спуститься'],['pakìlti','взлететь, подняться'],['pasùkti','повернуть'],['pravažiúoti','проехать'],
  ['nuvažiúoti','доехать'],['lìpti','лезть, подниматься']]},
 {id:'oras', t:'Óras ir gamtà', ru:'Погода и природа', lvl:'A1', words:[
  ['óras','погода; воздух'],['sáulė','солнце'],['lietùs','дождь'],['sniẽgas','снег'],['vė́jas','ветер'],['debesìs','облако'],['rū̃kas','туман'],
  ['áudra','буря'],['perkū́nija','гроза'],['žaĩbas','молния'],['šal̃tis','мороз, холод'],['kar̃štis','жара'],['láipsnis','градус'],['šil̃ta','тепло'],
  ['šálta','холодно'],['káršta','жарко'],['vėsù','прохладно'],['lỹja','идёт дождь'],['sniñga','идёт снег'],['šviẽčia sáulė','светит солнце'],
  ['saulė́ta','солнечно'],['debesúota','облачно'],['órų prognòzė','прогноз погоды'],['gamtà','природа'],['mẽdis','дерево'],['mìškas','лес'],
  ['gėlė̃','цветок'],['žolė̃','трава'],['jū́ra','море'],['ẽžeras','озеро'],['kálnas','гора'],['pajū́ris','побережье'],['paplūdimỹs','пляж'],
  ['dangùs','небо'],['žvaigždė̃','звезда'],['mėnùlis','луна'],['žẽmė','земля'],['akmuõ','камень'],['lãpas','лист'],['laũkas','поле'],['salà','остров'],
  ['krušà','град'],['pūgà','метель'],['lẽdas','лёд'],['šer̃kšnas','иней'],['šalnà','заморозок'],['rasà','роса'],['balà','лужа'],
  ['vaivórykštė','радуга'],['griaustìnis','гром'],['uragãnas','ураган'],['pótvynis','наводнение'],['sausrà','засуха'],['drėgmė̃','влажность'],
  ['drė́gnas','влажный'],['klìmatas','климат'],['saulė́lydis','закат'],['saulė́tekis','восход'],['aušrà','заря'],['tamsà','темнота'],
  ['šviesà','свет'],['šešė́lis','тень'],['lýti','идти (о дожде)'],['snìgti','идти (о снеге)'],['šálti','замерзать'],['tir̃pti','таять'],
  ['šviẽsti','светить'],['pū̃sti','дуть'],['upẽlis','ручей'],['tvenkinỹs','пруд'],['pélkė','болото'],['krañtas','берег'],['kopà','дюна'],
  ['bangà','волна'],['smė̃lis','песок'],['žvỹras','гравий'],['dirvà','почва'],['píeva','луг'],['kalvà','холм'],['slė̃nis','долина'],['uolà','скала'],
  ['krioklỹs','водопад'],['dykumà','пустыня'],['pasáulis','мир'],['saulė́grąža','подсолнух'],['ą́žuolas','дуб'],['béržas','берёза'],['pušìs','сосна'],
  ['ẽglė','ель'],['klẽvas','клён'],['kaštõnas','каштан'],['glúosnis','ива'],['šakà','ветка'],['šaknìs','корень'],['krū́mas','куст'],['rõžė','роза'],
  ['tùlpė','тюльпан'],['ramùnė','ромашка'],['lelijà','лилия'],['sãmanos','мох'],['giñtaras','янтарь'],['ugnìs','огонь'],['dū́mas','дым']]},
 {id:'zodeliai', t:'Žodẽliai', ru:'Местоимения и маленькие слова', lvl:'A1', words:[
  ['àš','я'],['tù','ты'],['jìs','он'],['jì','она'],['mẽs','мы'],['jū̃s','вы'],['jiẽ','они (м.)'],['jõs','они (ж.); её'],['màno','мой, моя'],
  ['tàvo','твой'],['jõ','его'],['mū́sų','наш'],['jū́sų','ваш'],['jų̃','их'],['sàvo','свой'],['šìtas','этот'],['tàs','тот'],['kàs?','кто? что?'],
  ['kóks?','какой?'],['kurìs?','который?'],['kodė̃l?','почему?'],['kaĩp?','как?'],['kienõ?','чей?'],['ìš kur̃?','откуда?'],['ir̃','и'],['bèt','но'],
  ['arbà','или'],['todė̃l','поэтому'],['nès','потому что'],['jéigu','если'],['kàd','что (союз), чтобы'],['ar̃','ли (в вопросе)'],['labaĩ','очень'],
  ['ir̃gi','тоже'],['taĩp pàt','также'],['jaũ','уже'],['galbū́t','возможно'],['visì','все'],['niẽkas','никто, ничто'],['kažkàs','кто-то, что-то'],
  ['kartù','вместе'],['namiẽ','дома'],['namõ','домой'],['vidujè','внутри'],['laukè','на улице, снаружи'],['viršujè','наверху'],['apačiojè','внизу'],
  ['kairėjè','слева'],['dešinėjè','справа'],['sù','с'],['bè','без'],['į̃','в (куда)'],['añt','на'],['priẽ','у, возле'],['pàs','к (кому), у (кого)'],
  ['apiẽ','о, про'],['per̃','через'],['tar̃p','между'],
  ['kiekvíenas','каждый'],['jóks','никакой'],['kaĩ','когда (союз)'],['kõl','пока'],['nórs','хотя'],['tačiaũ','однако'],['õ','а'],['taĩgi','итак'],
  ['dė̃l','из-за, ради'],['nuõ','от'],['pagal̃','согласно'],['viẽtoj','вместо'],['vir̃š','над'],['išskýrus','кроме'],['pàts','сам'],['tóks','такой'],
  ['šìs','этот'],['anàs','тот'],['abù','оба'],['kelì','несколько'],['kẽletas','несколько'],['daũgelis','многие'],['tar̃si','будто'],
  ['lýg','как будто'],['negù','чем'],['jùk','ведь']]},
 {id:'daiktai', t:'Daiktaĩ', ru:'Вещи вокруг', lvl:'A1', words:[
  ['dáiktas','вещь'],['pinigìnė','кошелёк'],['žìrklės','ножницы'],['ãdata','иголка'],['siū́lai','нитки'],['šiùkšlės','мусор'],
  ['šiukšliãdėžė','мусорное ведро'],['šlúota','метла'],['kìbiras','ведро'],['skùduras','тряпка'],['plaktùkas','молоток'],['vinìs','гвоздь'],
  ['lempùtė','лампочка'],['degtùkai','спички'],['batèrija','батарейка'],['laĩdas','провод'],['krovìklis','зарядное устройство'],['maĩšas','мешок'],
  ['dėžė̃','ящик, коробка'],['nósinė','носовой платок'],['servetė̃lė','салфетка'],['dantų̃ pastà','зубная паста'],['šepetỹs','щётка'],
  ['šùkos','расчёска'],['kvepalaĩ','духи'],['žaĩslas','игрушка'],['vazà','ваза'],['termomètras','градусник'],['kamuolỹs','мяч'],
  ['rankinùkas','дамская сумочка'],['pòrtfelis','портфель'],['degtùkas','спичка'],['žiebtuvė̃lis','зажигалка'],['cigarètė','сигарета'],
  ['pelenìnė','пепельница'],['pelenaĩ','пепел'],['lygintùvas','утюг'],['siurblỹs','пылесос'],['kempìnė','губка'],['skalbiniaĩ','бельё (стирка)'],
  ['klijaĩ','клей'],['júosta','лента'],['vė̃liava','флаг'],['var̃pas','колокол'],['ritinỹs','рулон'],['grandìnė','цепь'],['spyruõklė','пружина'],
  ['lėlė̃','кукла'],['baliònas','воздушный шар'],['statulà','статуя'],['metãlas','металл'],['geležìs','железо'],['pliẽnas','сталь'],['vãris','медь'],
  ['stìklas','стекло'],['medíena','древесина'],['gumà','резина'],['akumuliãtorius','аккумулятор'],['ausìnės','наушники']]},
 {id:'as', t:'Apiẽ savè', ru:'О себе (к экзамену)', lvl:'A2', words:[
  ['dárbas','работа'],['dìrbti','работать'],['gyvénti','жить'],['kalbė́ti','говорить'],['lietùviškai','по-литовски'],['rùsiškai','по-русски'],
  ['mókytis','учиться'],['kursaĩ','курсы'],['laisvãlaikis','свободное время'],['mė́gstu','я люблю (мне нравится)'],['skaitýti','читать'],
  ['váikščioti','гулять'],['Lietuvà','Литва'],['Màno var̃das…','меня зовут…'],['Àš gyvenù Vìlniuje','я живу в Вильнюсе'],['gyvẽnimas','жизнь'],
  ['gimiaũ','я родился (родилась)'],['atvažiavaũ','я приехал(а)'],['patiñka','нравится'],['nepatiñka','не нравится'],
  ['gimtàsis miẽstas','родной город'],['specialýbė','специальность'],['pómėgis','хобби'],
  ['kilmė̃','происхождение'],['gimtìnė','родина'],['tėvỹnė','отечество'],['tautà','народ'],['piliẽtis','гражданин'],['pabė́gėlis','беженец'],
  ['svajõnė','мечта'],['tìkslas','цель'],['plãnas','план'],['interèsas','интерес'],['tãlentas','талант'],['biogrãfija','биография'],
  ['svajóti','мечтать'],['domė́tis','интересоваться'],['pasíekti','достичь']]},
 {id:'zmogus', t:'Žmogùs', ru:'Внешность и характер', lvl:'A2', words:[
  ['áukštas','высокий'],['žẽmas','низкий'],['stóras','толстый'],['plónas','тонкий, худой'],['líeknas','стройный'],['gražùs','красивый'],
  ['jáunas','молодой'],['sẽnas','старый'],['ū̃gis','рост'],['svõris','вес'],['tamsùs','тёмный'],['šviesùs','светлый'],['ìlgas','длинный'],
  ['trum̃pas','короткий'],['garbanótas','кудрявый'],['akiniaĩ','очки'],['gẽras','хороший, добрый'],['blõgas','плохой'],['liñksmas','весёлый'],
  ['liū̃dnas','грустный'],['malonùs','приятный'],['mandagùs','вежливый'],['protìngas','умный'],['kvaĩlas','глупый'],['draũgiškas','дружелюбный'],
  ['ramùs','спокойный'],['tingùs','ленивый'],['darbštùs','трудолюбивый'],['sąžinìngas','честный'],['kantrùs','терпеливый'],['drąsùs','смелый'],
  ['nervìngas','нервный'],['rim̃tas','серьёзный'],['įdomùs','интересный'],['nuobodùs','скучный'],['kuklùs','скромный'],['stiprùs','сильный'],
  ['sil̃pnas','слабый'],['laimìngas','счастливый'],
  ['ìšvaizda','внешность'],['charãkteris','характер'],['žìlas','седой'],['plìkas','лысый'],['strãzdana','веснушка'],['žvil̃gsnis','взгляд'],
  ['šỹpsena','улыбка'],['šypsótis','улыбаться'],['figūrà','фигура'],['atsargùs','осторожный'],['atsakìngas','ответственный'],
  ['punktualùs','пунктуальный'],['tvarkìngas','аккуратный'],['smalsùs','любопытный'],['drovùs','застенчивый'],['nuoširdùs','искренний'],
  ['dosnùs','щедрый'],['šykštùs','скупой'],['godùs','жадный'],['savanaũdis','эгоист'],['išdidùs','гордый'],['švelnùs','нежный'],
  ['gríežtas','строгий'],['pìktas','злой'],['žiaurùs','жестокий'],['išmintìngas','мудрый'],['gudrùs','хитрый'],['talentìngas','талантливый'],
  ['energìngas','энергичный'],['aktyvùs','активный'],['pasyvùs','пассивный'],['optimìstas','оптимист'],['melãgis','лжец'],['tinginỹs','лентяй'],
  ['dìdvyris','герой'],['víenišas','одинокий'],['keĩstas','странный'],['juokìngas','смешной'],['įžymùs','знаменитый'],['populiarùs','популярный']]},
 {id:'sveikata', t:'Sveikatà', ru:'Здоровье', lvl:'A2', words:[
  ['gýdytojas','врач'],['vaĩstai','лекарства'],['registratūrà','регистратура'],['galvà','голова'],['pil̃vas','живот'],['gerklė̃','горло'],
  ['dantìs','зуб'],['temperatūrà','температура'],['Mán skaũda gálvą','у меня болит голова'],['sergù','я болею'],['Pasveĩkite!','выздоравливайте!'],
  ['ligà','болезнь'],['slogà','насморк'],['kosulỹs','кашель'],['grìpas','грипп'],['péršalimas','простуда'],['skaũsmas','боль'],['recèptas','рецепт'],
  ['tablètė','таблетка'],['greitóji pagálba','скорая помощь'],['pagálba','помощь'],['slaugýtoja','медсестра'],['odontològas','стоматолог'],
  ['poliklìnika','поликлиника'],['draudìmas','страховка'],['siuntìmas','направление'],['vizìtas','приём, визит'],['sir̃gti','болеть (быть больным)'],
  ['skaudė́ti','болеть (о части тела)'],['gýdyti','лечить'],['pasveĩkti','выздороветь'],['sveĩkas','здоровый'],['ligónis','больной'],
  ['pavar̃gęs','уставший'],['aler̃gija','аллергия'],['spaudìmas','давление'],['kraũjas','кровь'],['tyrìmas','анализ, обследование'],['žaizdà','рана'],
  ['lū̃žis','перелом'],['Mán blõga','мне плохо'],
  ['infèkcija','инфекция'],['vìrusas','вирус'],['baktèrija','бактерия'],['anginà','ангина'],['bronchìtas','бронхит'],['astmà','астма'],
  ['diabètas','диабет'],['vėžỹs','рак'],['insùltas','инсульт'],['infárktas','инфаркт'],['hipertònija','гипертония'],['migrenà','мигрень'],
  ['nẽmiga','бессонница'],['vémti','рвать (тошнота)'],['čiáudėti','чихать'],['kósėti','кашлять'],['svaĩgti','кружиться (о голове)'],
  ['niežė́ti','чесаться'],['tìnti','отекать'],['kraujúoti','кровоточить'],['nudègti','обжечься'],['nudegìmas','ожог'],['mėlỹnė','синяк; черника'],
  ['tvar̃stis','повязка'],['pléistras','пластырь'],['tẽpalas','мазь'],['sìrupas','сироп'],['lašaĩ','капли'],['vitamìnas','витамин'],
  ['antibiòtikas','антибиотик'],['vakcinà','вакцина'],['skiẽpas','прививка'],['skiẽpyti','делать прививку'],['švir̃kštas','шприц'],
  ['injèkcija','укол'],['operãcija','операция'],['chirùrgas','хирург'],['okulìstas','окулист'],['kardiològas','кардиолог'],['pediãtras','педиатр'],
  ['psichològas','психолог'],['psichiãtras','психиатр'],['váistininkas','фармацевт'],['pacieñtas','пациент'],['palatà','палата'],
  ['reñtgenas','рентген'],['protèzas','протез'],['gìpsas','гипс'],['diagnòzė','диагноз'],['simptòmas','симптом'],['sveĩkti','выздоравливать'],
  ['slaugýti','ухаживать (за больным)'],['mirtìs','смерть'],['nėštùmas','беременность'],['nėščià','беременная'],['gim̃dymas','роды'],
  ['neįgalùs','с инвалидностью'],['ãklas','слепой'],['kur̃čias','глухой'],['sanatòrija','санаторий'],['masãžas','массаж']]},
 {id:'darbas', t:'Dárbas', ru:'Работа и профессии', lvl:'A2', words:[
  ['profèsija','профессия'],['darbúotojas','работник'],['darbdavỹs','работодатель'],['vadõvas','руководитель'],['kolegà','коллега'],
  ['į́monė','предприятие, фирма'],['biùras','офис'],['gamyklà','завод'],['atlýginimas','зарплата'],['algà','зарплата'],['sutartìs','договор'],
  ['pãreigos','обязанности, должность'],['bedar̃bis','безработный'],['peñsija','пенсия'],['peñsininkas','пенсионер'],['skelbìmas','объявление'],
  ['gyvẽnimo aprãšymas','резюме'],['pókalbis','собеседование, беседа'],['patirtìs','опыт'],['išsilãvinimas','образование'],['pértrauka','перерыв'],
  ['susirinkìmas','собрание'],['užduotìs','задание'],['mókytojas','учитель'],['mókytoja','учительница'],['gýdytoja','врач (женщина)'],
  ['inžiniẽrius','инженер'],['programúotojas','программист'],['virė́jas','повар'],['pardavė́ja','продавщица'],['buhálteris','бухгалтер'],
  ['statýbininkas','строитель'],['elèktrikas','электрик'],['santèchnikas','сантехник'],['kirpė́ja','парикмахер'],['áuklė','няня'],
  ['valýtoja','уборщица'],['ū́kininkas','фермер'],['polìcininkas','полицейский'],['téisininkas','юрист'],['vertė́jas','переводчик'],
  ['studeñtas','студент'],['moksleĩvis','школьник'],['dirèktorius','директор'],['sekretõrė','секретарь'],['muzikántas','музыкант'],
  ['uždìrbti','зарабатывать'],
  ['darbóvietė','место работы'],['darbiniñkas','рабочий'],['vadýbininkas','менеджер'],['ekonomìstas','экономист'],['mókslininkas','учёный'],
  ['žurnalìstas','журналист'],['rašýtojas','писатель'],['daĩlininkas','художник'],['ãktorius','актёр'],['daininiñkas','певец'],
  ['fotogrãfas','фотограф'],['architèktas','архитектор'],['mechãnikas','механик'],['dažýtojas','маляр'],['stãlius','столяр'],['siuvė́jas','портной'],
  ['kepė́jas','пекарь'],['sárgas','сторож'],['ugniagesỹs','пожарный'],['kareĩvis','солдат'],['kariniñkas','офицер'],['kùnigas','священник'],
  ['teisė́jas','судья'],['advokãtas','адвокат'],['notãras','нотариус'],['polìtikas','политик'],['ver̃slininkas','предприниматель'],
  ['ver̃slas','бизнес'],['prãmonė','промышленность'],['žvejỹs','рыбак'],['medžiótojas','охотник'],['bibliotèkininkas','библиотекарь'],
  ['sociãlinis','социальный'],['kvalifikãcija','квалификация'],['karjerà','карьера'],['stãžas','стаж'],['pamainà','смена'],
  ['komandiruõtė','командировка'],['projèktas','проект'],['atãskaita','отчёт'],['pósėdis','заседание'],['streĩkas','забастовка'],
  ['įdárbinti','трудоустроить'],['atléisti','уволить; простить'],['samdýti','нанимать'],['vadováuti','руководить'],['kùrti','создавать'],
  ['remontúoti','ремонтировать'],['specialìstas','специалист'],['ãmatas','ремесло'],['nedárbas','безработица'],['pašalpà','пособие'],
  ['prèmija','премия'],['kandidãtas','кандидат'],['konkùrsas','конкурс'],['į́rankis','инструмент']]},
 {id:'mokslas', t:'Mókslas', ru:'Учёба', lvl:'A2', words:[
  ['pamokà','урок'],['klãsė','класс'],['daržẽlis','детский сад'],['egzãminas','экзамен'],['tèstas','тест'],['pažymỹs','оценка'],
  ['kalbà','язык (речь)'],['žõdis','слово'],['sakinỹs','предложение'],['kláusimas','вопрос'],['atsãkymas','ответ'],['klaidà','ошибка'],
  ['knygà','книга'],['są́siuvinis','тетрадь'],['žodýnas','словарь'],['tušinùkas','ручка'],['pieštùkas','карандаш'],['põpierius','бумага'],
  ['lentà','доска'],['namų̃ dárbai','домашнее задание'],['tèkstas','текст'],['pratìmas','упражнение'],['taisỹklė','правило'],
  ['gramãtika','грамматика'],['tarìmas','произношение'],['mokinỹs','ученик'],['dė́stytojas','преподаватель'],['kartóti','повторять'],
  ['išmókti','выучить'],['išlaikýti egzãminą','сдать экзамен'],
  ['mókslas','наука, учёба'],['švietìmas','образование'],['gimnãzija','гимназия'],['kolègija','колледж'],['fakultètas','факультет'],
  ['paskaità','лекция'],['seminãras','семинар'],['diplòmas','диплом'],['pažymė́jimas','удостоверение'],['matemãtika','математика'],
  ['fìzika','физика'],['chèmija','химия'],['biològija','биология'],['istòrija','история'],['geogrãfija','география'],['literatūrà','литература'],
  ['dailė̃','изобразительное искусство'],['raĩdė','буква'],['abėcė̃lė','алфавит'],['skiemuõ','слог'],['gar̃sas','звук'],['bal̃sis','гласный'],
  ['príebalsis','согласный'],['liñksnis','падеж'],['veiksmãžodis','глагол'],['daiktãvardis','существительное'],['bū̃dvardis','прилагательное'],
  ['skaĩtvardis','числительное'],['į́vardis','местоимение'],['príeveiksmis','наречие'],['galū́nė','окончание'],['príešdėlis','приставка'],
  ['vienãskaita','единственное число'],['daugìskaita','множественное число'],['asmuõ','лицо, персона'],['laĩkas','время'],['kablẽlis','запятая'],
  ['tãškas','точка'],['reikšmė̃','значение'],['vertìmas','перевод'],['ver̃sti','переводить'],['pastráipa','абзац'],['pùslapis','страница'],
  ['skỹrius','глава, отделение'],['vadovė̃lis','учебник'],['pratýbos','практические занятия'],['rašinỹs','сочинение'],['diktántas','диктант'],
  ['eilė́raštis','стихотворение'],['pãsaka','сказка'],['apsãkymas','рассказ'],['romãnas','роман'],['trintùkas','ластик'],['kreidà','мел'],
  ['skaičiuotùvas','калькулятор'],['sprę́sti','решать'],['ruõšti','готовить'],['studijúoti','учиться (в вузе)'],['dė́styti','преподавать'],
  ['pavyzdỹs','пример'],['atmintìs','память'],['žìnios','знания; новости']]},
 {id:'laisvalaikis', t:'Laisvãlaikis', ru:'Отдых и хобби', lvl:'A2', words:[
  ['spòrtas','спорт'],['fùtbolas','футбол'],['krepšìnis','баскетбол'],['tènisas','теннис'],['plaukìmas','плавание'],['bėgìmas','бег'],
  ['žvejýba','рыбалка'],['grybáuti','собирать грибы'],['uogáuti','собирать ягоды'],['dar̃žas','огород'],['mùzika','музыка'],['dainà','песня'],
  ['koncèrtas','концерт'],['fìlmas','фильм'],['spektãklis','спектакль'],['parodà','выставка'],['žurnãlas','журнал'],['laĩkraštis','газета'],
  ['žaidìmas','игра'],['kõrtos','карты'],['šachmãtai','шахматы'],['núotrauka','фотография'],['fotografúoti','фотографировать'],
  ['ekskùrsija','экскурсия'],['ìšvyka','поездка (за город)'],['pasiváikščiojimas','прогулка'],['treniruõtė','тренировка'],['spòrto salė̃','спортзал'],
  ['baseĩnas','бассейн'],['stadiònas','стадион'],['kománda','команда'],['rungtỹnės','матч'],['laimė́ti','выиграть'],['pralaimė́ti','проиграть'],
  ['mègzti','вязать'],['siū́ti','шить'],['gróti','играть (на инструменте)'],['gitarà','гитара'],['pianìnas','пианино'],['póilsis','отдых'],
  ['smuĩkas','скрипка'],['akordeònas','аккордеон'],['bū̃gnas','барабан'],['kañklės','канклес (литовские гусли)'],['chòras','хор'],
  ['orkèstras','оркестр'],['òpera','опера'],['balètas','балет'],['scenà','сцена'],['žiūrõvas','зритель'],['ãktorė','актриса'],
  ['režisiẽrius','режиссёр'],['seriãlas','сериал'],['komèdija','комедия'],['tragèdija','трагедия'],['dramà','драма'],['detektỹvas','детектив'],
  ['tapýti','писать красками'],['skulptūrà','скульптура'],['mẽnas','искусство'],['mẽnininkas','художник, артист'],['šõkis','танец'],
  ['šokė́jas','танцор'],['būrẽlis','кружок (занятия)'],['bãras','бар'],['pirtìs','баня'],['žỹgis','поход'],['žvejóti','рыбачить'],
  ['medžióti','охотиться'],['medžiõklė','охота'],['kolèkcija','коллекция'],['rinkinỹs','набор'],['mankštà','зарядка'],['tinklìnis','волейбол'],
  ['rañkinis','гандбол'],['slidinė́ti','кататься на лыжах'],['pačiū́žos','коньки'],['čiuõžti','кататься на коньках'],['čiuožyklà','каток'],
  ['rõgės','сани'],['bòksas','бокс'],['varžýbos','соревнования'],['pérgalė','победа'],['čempiònas','чемпион'],['medãlis','медаль'],
  ['trèneris','тренер'],['spòrtininkas','спортсмен'],['į́vartis','гол'],['rekòrdas','рекорд'],['nérti','нырять; вязать'],
  ['fotoaparãtas','фотоаппарат'],['kãmera','камера'],['siuvinė́ti','вышивать'],['mįslė̃','загадка'],['pókštas','шутка'],['juokáuti','шутить'],
  ['anekdòtas','анекдот'],['pramogà','развлечение'],['slìdė','лыжа']]},
 {id:'istaigos', t:'Į́staigos', ru:'Учреждения и документы', lvl:'A2', words:[
  ['į́staiga','учреждение'],['dokumèntas','документ'],['pãsas','паспорт'],['asmeñs tapatýbės kortẽlė','ID-карта'],
  ['leidìmas gyvénti','вид на жительство'],['leidìmas','разрешение'],['prãšymas','заявление'],['anketà','анкета'],['pãrašas','подпись'],
  ['gimìmo datà','дата рождения'],['pilietýbė','гражданство'],['tautýbė','национальность'],['šeimìnė padėtìs','семейное положение'],
  ['gyvẽnamoji vietà','место жительства'],['deklarúoti','декларировать (место жительства)'],['migrãcija','миграционная служба'],
  ['savivaldýbė','самоуправление'],['seniūnijà','староство'],['teĩsmas','суд'],['ambasadà','посольство'],['konsultãcija','консультация'],
  ['langẽlis','окошко'],['ter̃minas','срок'],['galióti','быть действительным'],['pratę̃sti','продлить'],['pateĩkti','подать'],
  ['užpìldyti','заполнить'],['kòpija','копия'],['pažymà','справка'],['mókestis','сбор, налог'],['sumokė́ti','заплатить'],
  ['pervedìmas','перевод (денег)'],['bankomãtas','банкомат'],['paskolà','кредит'],['láiškas','письмо'],['siuntinỹs','посылка'],['vókas','конверт'],
  ['žénklas','знак; марка'],['gavė́jas','получатель'],['siuntė́jas','отправитель'],['pãšto kòdas','почтовый индекс'],
  ['elektròninis pãštas','электронная почта'],['asmeñs kòdas','личный код'],['kirpyklà','парикмахерская'],['remòntas','ремонт'],['taisýti','чинить'],
  ['sugèsti','сломаться'],['sugẽdęs','сломанный'],['méistras','мастер'],['užsãkymas','заказ'],
  ['įstãtymas','закон'],['téisė','право'],['pareiškìmas','заявление'],['skuñdas','жалоба'],['añtspaudas','печать'],['blánkas','бланк'],
  ['draũsti','запрещать; страховать'],['léisti','разрешать; пускать'],['uždraũsti','запретить'],['patvìrtinti','подтвердить'],['įteĩkti','вручить'],
  ['išdúoti','выдать'],['priimamàsis','приёмная'],['tarnáutojas','служащий'],['tarnýba','служба'],['departameñtas','департамент'],
  ['registrúoti','регистрировать'],['atsisakýti','отказаться'],['sprendìmas','решение'],['liùdijimas','свидетельство'],['liùdytojas','свидетель'],
  ['paramà','поддержка'],['palū́kanos','проценты (банк.)'],['iñdėlis','вклад'],['sántaupos','сбережения'],['įgaliójimas','доверенность'],
  ['pãštininkas','почтальон'],['valýtojas','чистильщик'],['vagìs','вор'],['võgti','красть'],['vagỹstė','кража'],['nusikaltìmas','преступление'],
  ['kalė́jimas','тюрьма']]},
 {id:'telefonas', t:'Telefònas ir internètas', ru:'Телефон и интернет', lvl:'A2', words:[
  ['telefònas','телефон'],['žinùtė','сообщение'],['skambùtis','звонок'],['internètas','интернет'],['slaptãžodis','пароль'],['ekrãnas','экран'],
  ['programė̃lė','приложение'],['núoroda','ссылка'],['įkráuti','зарядить'],['Alió!','алло!'],['Paláukite','подождите'],['perskam̃binti','перезвонить'],
  ['atsių̃sti','прислать'],['parašýti','написать'],
  ['klaviatūrà','клавиатура'],['spausdintùvas','принтер'],['spáusdinti','печатать'],['fáilas','файл'],['ãplankas','папка'],['naršỹklė','браузер'],
  ['paieškà','поиск'],['ryšỹs','связь'],['tiñklas','сеть'],['signãlas','сигнал'],['mygtùkas','кнопка'],['spáusti','нажимать'],['įjùngti','включить'],
  ['išjùngti','выключить'],['įrašýti','записать'],['ištrìnti','стереть, удалить'],['paskyrà','аккаунт'],['vartótojas','пользователь'],
  ['atnaũjinti','обновить'],['kopijúoti','копировать'],['ròbotas','робот'],['technològija','технология'],['príetaisas','прибор'],
  ['įrenginỹs','устройство'],['elektrònika','электроника'],['pranešìmas','сообщение, доклад'],['pranèšti','сообщить']]},
 {id:'keliones', t:'Keliõnės', ru:'Путешествия и гостиница', lvl:'A2', words:[
  ['rezervãcija','бронь'],['turìstas','турист'],['gìdas','гид'],['suvenỹras','сувенир'],['pilìs','замок (крепость)'],['senãmiestis','старый город'],
  ['bókštas','башня'],['pamiñklas','памятник'],['pasíenis','пограничная зона'],['muĩtinė','таможня'],['vizà','виза'],['valiutà','валюта'],
  ['palapìnė','палатка'],['stovyklà','лагерь'],['atostogáuti','отдыхать в отпуске'],['nakvóti','ночевать'],['užsakýti','заказать, забронировать'],
  ['atšaũkti','отменить'],['kryptìs','направление'],['pasiklýsti','заблудиться'],['są́rašas','список'],
  ['keliáutojas','путешественник'],['bendrãbutis','общежитие'],['nakvýnė','ночлег'],['apžiūrė́ti','осмотреть'],['įžymýbė','достопримечательность'],
  ['griuvė̃siai','руины'],['piliãkalnis','городище'],['dvãras','усадьба, двор'],['rū́mai','дворец'],['panoramà','панорама'],['vaĩzdas','вид'],
  ['pakrántė','побережье'],['kuròrtas','курорт'],['atvirùkas','открытка'],['kontineñtas','континент'],['Ãzija','Азия'],['Ãfrika','Африка'],
  ['vandenýnas','океан'],['pusiãsalis','полуостров'],['krovinỹs','груз'],['núotykis','приключение']]},
 {id:'sventes', t:'Šveñtės', ru:'Праздники', lvl:'A2', words:[
  ['šveñtė','праздник'],['Kalė̃dos','Рождество'],['Kū̃čios','Сочельник'],['Velýkos','Пасха'],['Naujíeji mẽtai','Новый год'],['Jõninės','Иванов день'],
  ['dovanà','подарок'],['svéikinimas','поздравление'],['Sù gimtãdieniu!','с днём рождения!'],['Linksmų̃ Kalė̃dų!','весёлого Рождества!'],
  ['Sù šveñtėmis!','с праздником!'],['svẽčias','гость'],['vakarė̃lis','вечеринка'],['púokštė','букет'],['žvãkė','свеча'],['eglùtė','ёлка'],
  ['margùtis','пасхальное яйцо'],['laisvãdienis','выходной день'],['švę̃sti','праздновать'],['dovanóti','дарить'],['sveĩkinti','поздравлять'],
  ['puotà','пир'],['pókylis','бал, банкет'],['váišės','угощение'],['vaišìnti','угощать'],['jubiliẽjus','юбилей'],['sukaktìs','годовщина'],
  ['kvietìmas','приглашение'],['pakviẽsti','пригласить'],['aplankýti','навестить'],['staigmenà','сюрприз'],['káukė','маска'],['vainìkas','венок'],
  ['linkė́jimas','пожелание'],['Ùžgavėnės','Масленица'],['Vė̃linės','День поминовения'],['meduõlis','пряник'],['šveñtinis','праздничный'],
  ['iškilmìngas','торжественный'],['papuõšti','украсить'],['puõšti','украшать']]},
 {id:'salys', t:'Šãlys ir kal̃bos', ru:'Страны и языки', lvl:'A2', words:[
  ['šalìs','страна'],['valstýbė','государство'],['Lãtvija','Латвия'],['Èstija','Эстония'],['Lénkija','Польша'],['Vokietijà','Германия'],
  ['Rùsija','Россия'],['Ukrainà','Украина'],['Baltarùsija','Беларусь'],['Ánglija','Англия'],['Prancūzijà','Франция'],['Švèdija','Швеция'],
  ['Amèrika','Америка'],['Euròpa','Европа'],['ùžsienis','заграница'],['lietùvis','литовец'],['lietùvė','литовка'],['rùsas','русский (м.)'],
  ['rùsė','русская'],['ukrainiẽtis','украинец'],['lietùvių kalbà','литовский язык'],['rùsų kalbà','русский язык'],['ánglų kalbà','английский язык'],
  ['ángliškai','по-английски'],['vókiškai','по-немецки'],['gimtóji kalbà','родной язык'],['kìlęs ìš','родом из'],
  ['Súomija','Финляндия'],['Norvègija','Норвегия'],['Dãnija','Дания'],['Ispãnija','Испания'],['Itãlija','Италия'],['Portugãlija','Португалия'],
  ['Graĩkija','Греция'],['Áustrija','Австрия'],['Šveicãrija','Швейцария'],['Bel̃gija','Бельгия'],['Olándija','Голландия'],['Čèkija','Чехия'],
  ['Slovãkija','Словакия'],['Veñgrija','Венгрия'],['Rumùnija','Румыния'],['Bulgãrija','Болгария'],['Tur̃kija','Турция'],['Grùzija','Грузия'],
  ['Armė́nija','Армения'],['Kìnija','Китай'],['Japònija','Япония'],['Ìndija','Индия'],['Kanadà','Канада'],['Austrãlija','Австралия'],
  ['Aĩrija','Ирландия'],['Škòtija','Шотландия'],['lãtvis','латыш'],['èstas','эстонец'],['lénkas','поляк'],['vókietis','немец'],
  ['prancū̃zas','француз'],['ánglas','англичанин'],['itãlas','итальянец'],['ispãnas','испанец'],['baltarùsis','белорус'],['žỹdas','еврей'],
  ['amerikiẽtis','американец'],['japònas','японец'],['prancū̃ziškai','по-французски'],['lénkiškai','по-польски'],['užsieniẽtis','иностранец']]},
 {id:'jausmai', t:'Jausmaĩ', ru:'Чувства', lvl:'A2', words:[
  ['jaũsmas','чувство'],['džiaũgsmas','радость'],['méilė','любовь'],['báimė','страх'],['pỹktis','злость'],['láimė','счастье'],['nẽrimas','тревога'],
  ['strèsas','стресс'],['pavar̃gti','устать'],['džiaũgtis','радоваться'],['pỹkti','сердиться'],['nerimáuti','волноваться'],
  ['ilgė́tis','скучать (по кому-то)'],
  ['núotaika','настроение'],['džiaugsmìngas','радостный'],['liūdesỹs','грусть'],['liūdė́ti','грустить'],['viltìs','надежда'],
  ['pasitikė́ti','доверять'],['pavỹdas','зависть, ревность'],['pavydė́ti','завидовать'],['gė́da','стыд'],['kaltė̃','вина'],['kal̃tas','виноватый'],
  ['gaĩla','жаль'],['nustèbti','удивиться'],['núostaba','удивление'],['išsigą̃sti','испугаться'],['ramýbė','покой'],['malonùmas','удовольствие'],
  ['pagarbà','уважение'],['ger̃bti','уважать'],['neapýkanta','ненависть'],['nekę̃sti','ненавидеть'],['dėkìngas','благодарный'],
  ['nusivìlti','разочароваться'],['aistrà','страсть'],['jautrùs','чувствительный'],['abejõnė','сомнение'],['abejóti','сомневаться'],
  ['drąsà','смелость'],['kantrýbė','терпение']]},
 {id:'gyvunai', t:'Gyvū̃nai', ru:'Животные', lvl:'A2', words:[
  ['gyvū̃nas','животное'],['šuõ','собака'],['katė̃','кошка'],['arklỹs','лошадь'],['kárvė','корова'],['kiaũlė','свинья'],['avìs','овца'],
  ['ožkà','коза'],['paũkštis','птица'],['gaidỹs','петух'],['ántis','утка'],['žąsìs','гусь'],['pelė̃','мышь'],['kìškis','заяц'],['lãpė','лиса'],
  ['vil̃kas','волк'],['meškà','медведь'],['bríedis','лось'],['stìrna','косуля'],['gañdras','аист'],['várna','ворона'],['bìtė','пчела'],['mùsė','муха'],
  ['úodas','комар'],
  ['šuniùkas','щенок'],['kačiùkas','котёнок'],['ėriùkas','ягнёнок'],['viščiùkas','цыплёнок'],['triùšis','кролик'],['žiurkė́nas','хомяк'],
  ['žiùrkė','крыса'],['voverė̃','белка'],['bẽbras','бобёр'],['šérnas','кабан'],['élnias','олень'],['stum̃bras','зубр'],['lū́šis','рысь'],
  ['rúonis','тюлень'],['delfìnas','дельфин'],['bangìnis','кит'],['ryklỹs','акула'],['liū̃tas','лев'],['tìgras','тигр'],['dramblỹs','слон'],
  ['beždžiõnė','обезьяна'],['žirafà','жираф'],['kupranugãris','верблюд'],['vėžlỹs','черепаха'],['varlė̃','лягушка'],['gyvãtė','змея'],['žaltỹs','уж'],
  ['dríežas','ящерица'],['krokodìlas','крокодил'],['žvìrblis','воробей'],['gegùtė','кукушка'],['pelė́da','сова'],['erẽlis','орёл'],
  ['gul̃bė','лебедь'],['žuvė́dra','чайка'],['kregždė̃','ласточка'],['lakštiñgala','соловей'],['papūgà','попугай'],['genỹs','дятел'],['vãbalas','жук'],
  ['drugẽlis','бабочка'],['skruzdėlė̃','муравей'],['vóras','паук'],['vapsvà','оса'],['érkė','клещ'],['uodegà','хвост'],['spar̃nas','крыло'],
  ['lẽtena','лапа'],['rãgas','рог'],['plùnksna','перо'],['lìzdas','гнездо'],['nar̃vas','клетка'],['veterinãras','ветеринар'],['lóti','лаять'],
  ['ką́sti','кусать'],['gélti','жалить']]},
 {id:'budvardziai', t:'Bū̃dvardžiai', ru:'Какой? Прилагательные', lvl:'A2', words:[
  ['dìdelis','большой'],['mãžas','маленький'],['naũjas','новый'],['švarùs','чистый'],['nešvarùs','грязный'],['pur̃vinas','испачканный'],
  ['sunkùs','тяжёлый, трудный'],['leñgvas','лёгкий'],['greĩtas','быстрый'],['lė̃tas','медленный'],['kárštas','горячий'],['šáltas','холодный'],
  ['šil̃tas','тёплый'],['platùs','широкий'],['siaũras','узкий'],['tùščias','пустой'],['pìlnas','полный'],['saũsas','сухой'],['šlãpias','мокрый'],
  ['mìnkštas','мягкий'],['kíetas','твёрдый'],['saldùs','сладкий'],['rūgštùs','кислый'],['sūrùs','солёный'],['kartùs','горький'],['šviẽžias','свежий'],
  ['tylùs','тихий'],['triukšmìngas','шумный'],['patogùs','удобный'],['svarbùs','важный'],['sudėtìngas','сложный'],['pàprastas','простой'],
  ['teisìngas','правильный'],['laĩsvas','свободный'],['ùžimtas','занятый'],['ãtviras','открытый'],['pavojìngas','опасный'],['saugùs','безопасный'],
  ['turtìngas','богатый'],['neturtìngas','бедный'],['gývas','живой'],['míelas','милый, дорогой'],['vìsas','весь'],['panašùs','похожий'],
  ['skirtìngas','разный'],['tìkras','настоящий'],['bū́tinas','обязательный'],['pagrindìnis','главный'],['ar̃timas','близкий'],['tólimas','далёкий'],
  ['kìtas','другой; следующий'],['praė̃jęs','прошлый'],
  ['gilùs','глубокий'],['seklùs','мелкий (неглубокий)'],['tiesùs','прямой'],['kreĩvas','кривой'],['apvalùs','круглый'],['bùkas','тупой'],
  ['lýgus','ровный; равный'],['slidùs','скользкий'],['rẽtas','редкий'],['tánkus','густой'],['dãžnas','частый'],['vienódas','одинаковый'],
  ['įvairùs','разнообразный'],['paskutìnis','последний'],['vidutìnis','средний'],['beñdras','общий'],['ãtskiras','отдельный'],['privatùs','частный'],
  ['viẽšas','публичный'],['oficialùs','официальный'],['viẽtinis','местный'],['tautìnis','национальный'],['šiuolaikìnis','современный'],
  ['senóvinis','старинный'],['ypatìngas','особенный'],['puikùs','отличный'],['nuostabùs','чудесный'],['baisùs','ужасный'],
  ['bjaurùs','отвратительный'],['naudìngas','полезный'],['kenksmìngas','вредный'],['reikalìngas','нужный'],['gãlimas','возможный'],
  ['neįmãnomas','невозможный'],['áiškus','ясный'],['tikslùs','точный'],['staigùs','внезапный'],['ilgalaĩkis','долговременный'],
  ['laĩkinas','временный'],['nuolatìnis','постоянный'],['ankstývas','ранний'],['vėlývas','поздний'],['dabartìnis','нынешний'],['bū́simas','будущий'],
  ['stiklìnis','стеклянный'],['medìnis','деревянный'],['mūrìnis','каменный (дом)'],['metalìnis','металлический'],['elektrìnis','электрический'],
  ['natūralùs','натуральный'],['dirbtìnis','искусственный'],['didžiùlis','огромный'],['mažýtis','крошечный'],['galìngas','мощный'],
  ['garsùs','громкий; известный'],['ryškùs','яркий'],['blìzgantis','блестящий'],['mãtomas','видимый'],['teĩgiamas','положительный'],
  ['neĩgiamas','отрицательный']]},
 {id:'prieveiksmiai', t:'Kaĩp? Kadà? Kur̃?', ru:'Как? Когда? Наречия', lvl:'A2', words:[
  ['lėtaĩ','медленно'],['gar̃siai','громко'],['tyliaĩ','тихо'],['áiškiai','ясно, понятно'],['teisingaĩ','правильно'],['atskiraĩ','отдельно'],
  ['bevéik','почти'],['visái','совсем'],['ganà','довольно'],['per̃ daũg','слишком много'],['šíek tíek','немного'],['ýpač','особенно'],
  ['tikraĩ','действительно, точно'],['bū́tinai','обязательно'],['turbū́t','наверное'],['tikriáusiai','скорее всего'],['vìs dár','всё ещё'],
  ['nebè','больше не'],['vė̃l','снова'],['ìš kar̃to','сразу'],['tuõj','сейчас, скоро'],['neseniaĩ','недавно'],['seniaĩ','давно'],
  ['kõl kas','пока что'],['tadà','тогда'],['anksčiaũ','раньше'],['vėliaũ','позже'],['pagaliaũ','наконец'],['ìš pradžių̃','сначала'],['kitaĩp','иначе'],
  ['kažkur̃','где-то'],['niẽkur','нигде'],['visur̃','везде'],
  ['ilgaĩ','долго'],['staigà','вдруг'],['lengvaĩ','легко'],['suñkiai','тяжело, трудно'],['gražiaĩ','красиво'],['puĩkiai','отлично'],
  ['linksmaĩ','весело'],['nuõlat','постоянно'],['paprastaĩ','обычно'],['netrùkus','вскоре'],['kasmẽt','каждый год'],['kasnãkt','каждую ночь'],
  ['antraĩp','иначе'],['aukštỹn','вверх'],['žemỹn','вниз'],['pirmỹn','вперёд'],['atgal̃','назад'],['tiesióg','просто'],['apliñk','вокруг'],
  ['kitur̃','в другом месте'],['kažkadà','когда-то'],['kažkaĩp','как-то'],['kažkodė̃l','почему-то'],['niẽkaip','никак'],['perpùs','пополам'],
  ['pakañkamai','достаточно'],['daugiaũ','больше'],['geriaũ','лучше'],['blogiaũ','хуже'],['labiáusiai','больше всего'],['beñt','хотя бы'],
  ['nètgi','даже'],['nèt','даже'],['võs','едва'],['víen','лишь'],['šìtaip','вот так'],['štaĩ','вот'],['bejè','кстати'],['dejà','к сожалению'],
  ['tiesà','правда'],['saváime','само собой'],['týčia','нарочно'],['netýčia','нечаянно'],['véltui','напрасно'],['bū́tent','именно'],
  ['maždaũg','примерно']]},
 {id:'veiksmazodziai2', t:'Daugiaũ veiksmãžodžių', ru:'Ещё глаголы', lvl:'A2', words:[
  ['statýti','строить; ставить'],['áugti','расти'],['augìnti','растить, выращивать'],['gìmti','родиться'],['mir̃ti','умереть'],['tàpti','стать'],
  ['lìkti','остаться'],['palìkti','оставить'],['pamèsti','потерять'],['sutìkti','встретить; согласиться'],['kalbė́tis','разговаривать'],
  ['giñčytis','спорить'],['padėkóti','поблагодарить'],['atsiprašýti','извиниться'],['pasiū́lyti','предложить'],['pasiriñkti','выбрать'],
  ['nusprę́sti','решить'],['planúoti','планировать'],['ruõštis','готовиться'],['tìkrinti','проверять'],['skaičiúoti','считать'],
  ['taupýti','копить, экономить'],['išléisti','потратить; выпустить'],['skõlinti','одалживать'],['núomoti','сдавать в аренду'],
  ['išsinúomoti','снять (жильё)'],['kráustytis','переезжать'],['sténgtis','стараться'],['priim̃ti','принять'],['siū́lyti','предлагать'],
  ['apsireñgti','одеться'],['nusireñgti','раздеться'],['užmìgti','заснуть'],['paválgyti','поесть'],['atnèšti','принести'],['vèžti','везти'],
  ['atvèžti','привезти'],['pakélti','поднять'],['nukrìsti','упасть'],['susižeĩsti','пораниться'],['pailsė́ti','отдохнуть'],
  ['pasiváikščioti','прогуляться'],['pasakýti','сказать'],['pakláusti','спросить'],['pérskaityti','прочитать'],['išgérti','выпить'],
  ['nupir̃kti','купить'],['pamatýti','увидеть'],['išgir̃sti','услышать'],['papãsakoti','рассказать'],['užsirašýti','записать(ся)'],
  ['pakeĩsti','поменять'],['sutvarkýti','убрать, привести в порядок'],['išpláuti','вымыть'],['paskam̃binti','позвонить'],['išvỹkti','уехать'],
  ['atvỹkti','прибыть'],['sugrį̃žti','вернуться'],['užeĩti','зайти'],['praeĩti','пройти'],['péreiti','перейти'],
  ['apsistóti','остановиться (в гостинице)'],['linkė́ti','желать'],['skubė́ti','спешить'],['spė́ti','успеть; угадать'],['trùkti','длиться'],
  ['prasidė́ti','начаться'],['baĩgtis','закончиться'],
  ['aptar̃ti','обсудить'],['atidė́ti','отложить'],['atim̃ti','отнять'],['atlìkti','выполнить'],['atródyti','выглядеть, казаться'],
  ['atsiràsti','появиться'],['atsitìkti','случиться'],['áuklėti','воспитывать'],['bandýti','пробовать'],['bendráuti','общаться'],
  ['bučiúoti','целовать'],['dègti','гореть'],['dalyváuti','участвовать'],['dalýti','делить'],['deñgti','накрывать'],['didė́ti','увеличиваться'],
  ['mažė́ti','уменьшаться'],['diñgti','исчезнуть'],['drebė́ti','дрожать'],['el̃gtis','вести себя'],['gą̃sdinti','пугать'],['gélbėti','спасать'],
  ['gìnti','защищать'],['griáuti','разрушать'],['griẽbti','хватать'],['griū́ti','падать, рушиться'],['įeĩti','войти'],['įvỹkti','состояться'],
  ['išmèsti','выбросить'],['išnỹkti','исчезнуть'],['ištìrti','исследовать'],['išver̃sti','перевести'],['judė́ti','двигаться'],['jùngti','соединять'],
  ['kabė́ti','висеть'],['kabìnti','вешать'],['káltinti','обвинять'],['kìlti','подниматься, возникать'],['klýsti','ошибаться'],['krìsti','падать'],
  ['kráuti','грузить'],['laikýti','держать'],['laikýtis','держаться'],['lį̃sti','лезть'],['láužyti','ломать'],['liẽsti','трогать'],
  ['mainýti','менять'],['matúoti','измерять'],['melúoti','врать'],['mèsti','бросать'],['mùšti','бить'],['nagrinė́ti','рассматривать'],
  ['naikìnti','уничтожать'],['nustóti','перестать'],['nutìkti','случиться'],['paáiškinti','объяснить'],['padarýti','сделать'],
  ['pabaĩgti','закончить'],['pagáuti','поймать'],['pagẽrinti','улучшить'],['pajùsti','почувствовать'],['paprašýti','попросить'],
  ['pasiródyti','появиться'],['pastebė́ti','заметить'],['pastatýti','построить'],['pavỹkti','удаться'],['pérduoti','передать'],
  ['praràsti','потерять'],['pridė́ti','добавить'],['priklausýti','принадлежать, зависеть'],['pripažìnti','признать'],['privalė́ti','быть обязанным'],
  ['rė̃kti','кричать'],['rem̃ti','поддерживать'],['réikšti','означать'],['rìšti','связывать'],['rizikúoti','рисковать'],['rū́pintis','заботиться'],
  ['rūpė́ti','беспокоить'],['sáugoti','охранять, беречь'],['sèkti','следить'],['sémti','черпать'],['skélbti','объявлять'],
  ['skìrti','назначать, уделять'],['skìrtis','отличаться, расставаться'],['slė̃pti','прятать'],['slė̃ptis','прятаться'],['stebė́ti','наблюдать'],
  ['stóti','вставать'],['stùmti','толкать'],['sùkti','крутить'],['suteĩkti','предоставить'],['suválgyti','съесть'],['svarstýti','обсуждать'],
  ['šaũkti','звать, кричать'],['šokinė́ti','прыгать'],['tarnáuti','служить'],['tar̃ti','произносить'],['teigtì','утверждать'],['tę̃sti','продолжать'],
  ['tìrti','исследовать'],['tráukti','тянуть'],['trukdýti','мешать'],['tylė́ti','молчать'],['úostyti','нюхать'],['užim̃ti','занять'],
  ['užmùšti','убить'],['vadìnti','называть'],['valdýti','управлять'],['vartóti','употреблять'],['vèsti','вести; жениться'],
  ['vỹkti','происходить; ехать'],['výti','гнать'],['žadė́ti','обещать'],['žymė́ti','отмечать']]},
 {id:'virtuve', t:'Virtùvė', ru:'Кухня и рецепты', lvl:'A2', words:[
  ['dañgtis','крышка'],['sámtis','половник'],['lentẽlė','дощечка'],['dubuõ','миска'],['padė̃klas','поднос'],['ąsõtis','кувшин'],['taurė̃','бокал'],
  ['kavinùkas','кофейник'],['ter̃mosas','термос'],['stiklaĩnis','банка'],['kamščiãtraukis','штопор'],['prijuõstė','фартук'],['fòlija','фольга'],
  ['liepsnà','пламя'],['garaĩ','пар'],['tešlà','тесто'],['miẽlės','дрожжи'],['į́daras','начинка'],['žiùpsnis','щепотка'],
  ['pjáustyti','резать (кусочками)'],['pjáuti','резать'],['lùpti','чистить (кожуру)'],['skùsti','чистить; брить'],['maišýti','мешать'],
  ['pìlti','лить, наливать'],['ber̃ti','сыпать'],['tèpti','мазать'],['plàkti','взбивать'],['troškìnti','тушить'],['rūkýti','курить; коптить'],
  ['sū́dyti','солить'],['sáldinti','подслащивать'],['ragáuti','пробовать на вкус'],['atvė́sti','остыть'],['sudẽginti','сжечь'],
  ['pašìldyti','подогреть'],['šáldyti','замораживать'],['aštrùs','острый'],['prė́skas','пресный'],['riebùs','жирный'],['líesas','худой, постный'],
  ['sultìngas','сочный'],['kẽptas','жареный, печёный'],['vìrtas','варёный']]},
 {id:'sodas', t:'Sõdas ir̃ dar̃žas', ru:'Сад и огород', lvl:'A2', words:[
  ['sõdininkas','садовник'],['šil̃tnamis','теплица'],['lýsvė','грядка'],['sė́kla','семя'],['sodìnti','сажать'],['sė́ti','сеять'],['ravė́ti','полоть'],
  ['kàsti','копать'],['grė́bti','грести'],['skìnti','рвать, срывать'],['riñkti','собирать'],['genė́ti','обрезать (ветки)'],['trę̃šti','удобрять'],
  ['kastùvas','лопата'],['grėblỹs','грабли'],['laistytùvas','лейка'],['žarnà','шланг; кишка'],['kir̃vis','топор'],['pjū́klas','пила'],
  ['rẽplės','плоскогубцы'],['atsuktùvas','отвёртка'],['var̃žtas','винт, болт'],['kópėčios','лестница (приставная)'],['vir̃vė','верёвка'],
  ['der̃lius','урожай'],['pìktžolė','сорняк'],['obelìs','яблоня'],['šulinỹs','колодец'],['tvártas','хлев'],['málkos','дрова'],['anglìs','уголь'],
  ['láužas','костёр'],['hamãkas','гамак'],['avilỹs','улей'],['sraĩgė','улитка'],['kirmėlė̃','червяк'],['kùrmis','крот'],['ežỹs','ёж']]},
 {id:'visuomene', t:'Visúomenė ir̃ Lietuvà', ru:'Общество и Литва', lvl:'A2', words:[
  ['visúomenė','общество'],['vyriausýbė','правительство'],['prezideñtas','президент'],['seĩmas','парламент'],['minìstras','министр'],
  ['premjèras','премьер'],['mèras','мэр'],['pártija','партия'],['rinkìmai','выборы'],['balsúoti','голосовать'],['rinkė́jas','избиратель'],
  ['konstitùcija','конституция'],['demokrãtija','демократия'],['respùblika','республика'],['nepriklausomýbė','независимость'],['láisvė','свобода'],
  ['lygýbė','равенство'],['teisingùmas','справедливость'],['hìmnas','гимн'],['hèrbas','герб'],['sim̃bolis','символ'],['valdžià','власть'],
  ['polìtika','политика'],['ekonòmika','экономика'],['kultūrà','культура'],['tradìcija','традиция'],['paprotỹs','обычай'],['pãveldas','наследие'],
  ['kunigáikštis','князь'],['kunigaikštỹstė','княжество'],['karãlius','король'],['karalíenė','королева'],['mū̃šis','битва'],['kãras','война'],
  ['taikà','мир'],['ármija','армия'],['kariúomenė','войско'],['príešas','враг'],['są́junga','союз'],['narỹs','член'],['susitarìmas','соглашение'],
  ['apskritìs','округ, уезд'],['seniū̃nas','староста'],['bendrúomenė','община'],['mažumà','меньшинство'],['daugumà','большинство'],
  ['relìgija','религия'],['tikė́jimas','вера'],['katalìkas','католик'],['stačiãtikis','православный'],['maldà','молитва'],['mel̃stis','молиться'],
  ['diẽvas','бог'],['ángelas','ангел'],['šventàsis','святой'],['krỹžius','крест'],['mìšios','месса'],['pópiežius','папа римский'],
  ['výskupas','епископ'],['žinià','весть'],['naujíena','новость'],['žiniãsklaida','СМИ'],['spaudà','пресса'],['rãdijas','радио'],
  ['televìzija','телевидение'],['laidà','передача'],['į́vykis','событие'],['neláimė','несчастье'],['gaĩsras','пожар'],['aukà','жертва'],
  ['protèstas','протест'],['kovà','борьба'],['kovóti','бороться'],['problemà','проблема'],['savanõris','волонтёр'],['labdarà','благотворительность'],
  ['aukóti','жертвовать'],['aplinkà','окружающая среда'],['taršà','загрязнение'],['ãtliekos','отходы'],['rūšiúoti','сортировать'],
  ['ener̃gija','энергия']]},
 {id:'mintys', t:'Miñtys', ru:'Мысли и понятия', lvl:'A2', words:[
  ['mintìs','мысль'],['idė́ja','идея'],['núomonė','мнение'],['fãktas','факт'],['mẽlas','ложь'],['priežastìs','причина'],['rezultãtas','результат'],
  ['pradžià','начало'],['pabaigà','конец'],['vidurỹs','середина'],['dalìs','часть'],['visumà','целое'],['eilùtė','строка'],['skìrtumas','разница'],
  ['galimýbė','возможность'],['są́lyga','условие'],['bū̃das','способ'],['príemonė','средство'],['bū́sena','состояние'],['padėtìs','положение'],
  ['situãcija','ситуация'],['ãtvejis','случай'],['dalỹkas','дело, предмет'],['reĩkalas','дело'],['temà','тема'],['turinỹs','содержание'],
  ['pavadìnimas','название'],['rū́šis','вид, сорт'],['tìpas','тип'],['aũkštis','высота'],['plõtis','ширина'],['il̃gis','длина'],['gỹlis','глубина'],
  ['fòrma','форма'],['lìnija','линия'],['kvadrãtas','квадрат'],['trìkampis','треугольник'],['šiáurė','север'],['rytaĩ','восток'],['vakaraĩ','запад'],
  ['šónas','бок'],['viršùs','верх'],['apačià','низ'],['vidùs','внутренность'],['ìšorė','наружность'],['krãštas','край; страна'],['gãlas','конец'],
  ['jėgà','сила'],['sėkmė̃','успех, удача'],['nesėkmė̃','неудача'],['pavõjus','опасность'],['saugùmas','безопасность'],['rìzika','риск'],
  ['pažangà','прогресс'],['pókytis','изменение'],['plėtrà','развитие'],['póreikis','потребность'],['nóras','желание'],['sántykis','отношение'],
  ['gañdas','слух (сплетня)'],['paslaptìs','тайна'],['stebùklas','чудо'],['likìmas','судьба'],['laikótarpis','период'],['akìmirka','мгновение'],
  ['šim̃tmetis','столетие'],['dešim̃tmetis','десятилетие'],['etãpas','этап'],['trukmė̃','длительность'],['sumà','сумма'],['vidur̃kis','среднее'],
  ['pròcentas','процент'],['trẽčdalis','треть'],['víenetas','единица'],['krūvà','куча'],['grùpė','группа'],['są́voka','понятие'],['prasmė̃','смысл'],
  ['patarìmas','совет'],['patar̃ti','советовать'],['įspė́ti','предупредить'],['pasiū́lymas','предложение'],['pãžadas','обещание'],
  ['įsãkymas','приказ'],['pastabà','замечание'],['gìrti','хвалить'],['krìtika','критика'],['giñčas','спор'],['tylà','тишина'],['triùkšmas','шум']]}
],

/* Таблицы форм для тренажёра окончаний. Существительные: падежи kas, ko, kam, ką, kuo, kur (ед. и мн. ч.)
   по таблицам Викисловаря (с типом ударения), сверено со словарём DLKŽ. Глаголы: àš, tù, jìs, mẽs, jū̃s. */
forms: {
nouns: [
{"lt": "výras", "ru": "муж", "t": "-as", "g": "m", "sg": ["výras", "výro", "výrui", "výrą", "výru", "výre"], "pl": ["výrai", "výrų", "výrams", "výrus", "výrais", "výruose"]},
{"lt": "draũgas", "ru": "друг", "t": "-as", "g": "m", "sg": ["draũgas", "draũgo", "draũgui", "draũgą", "draugù", "draugè"], "pl": ["draugaĩ", "draugų̃", "draugáms", "draugùs", "draugaĩs", "drauguosè"]},
{"lt": "miẽstas", "ru": "город", "t": "-as", "g": "m", "sg": ["miẽstas", "miẽsto", "miẽstui", "miẽstą", "miestù", "miestè"], "pl": ["miẽstai", "miẽstų", "miẽstams", "miestùs", "miẽstais", "miẽstuose"]},
{"lt": "autobùsas", "ru": "автобус", "t": "-as", "g": "m", "sg": ["autobùsas", "autobùso", "autobùsui", "autobùsą", "autobusù", "autobusè"], "pl": ["autobùsai", "autobùsų", "autobùsams", "autobusùs", "autobùsais", "autobùsuose"]},
{"lt": "dárbas", "ru": "работа", "t": "-as", "g": "m", "sg": ["dárbas", "dárbo", "dárbui", "dárbą", "dárbu", "darbè"], "pl": ["darbaĩ", "darbų̃", "darbáms", "dárbus", "darbaĩs", "darbuosè"]},
{"lt": "nãmas", "ru": "дом", "t": "-as", "g": "m", "sg": ["nãmas", "nãmo", "nãmui", "nãmą", "namù", "namè"], "pl": ["namaĩ", "namų̃", "namáms", "namùs", "namaĩs", "namuosè"]},
{"lt": "vaĩkas", "ru": "ребёнок", "t": "-as", "g": "m", "sg": ["vaĩkas", "vaĩko", "vaĩkui", "vaĩką", "vaikù", "vaikè"], "pl": ["vaikaĩ", "vaikų̃", "vaikáms", "vaikùs", "vaikaĩs", "vaikuosè"]},
{"lt": "bìlietas", "ru": "билет", "t": "-as", "g": "m", "sg": ["bìlietas", "bìlieto", "bìlietui", "bìlietą", "bìlietu", "bìliete"], "pl": ["bìlietai", "bìlietų", "bìlietams", "bìlietus", "bìlietais", "bìlietuose"]},
{"lt": "gýdytojas", "ru": "врач", "t": "-as", "g": "m", "sg": ["gýdytojas", "gýdytojo", "gýdytojui", "gýdytoją", "gýdytoju", "gýdytojuje"], "pl": ["gýdytojai", "gýdytojų", "gýdytojams", "gýdytojus", "gýdytojais", "gýdytojuose"]},
{"lt": "mókytojas", "ru": "учитель", "t": "-as", "g": "m", "sg": ["mókytojas", "mókytojo", "mókytojui", "mókytoją", "mókytoju", "mókytojuje"], "pl": ["mókytojai", "mókytojų", "mókytojams", "mókytojus", "mókytojais", "mókytojuose"]},
{"lt": "brólis", "ru": "брат", "t": "-is", "g": "m", "sg": ["brólis", "brólio", "bróliui", "brólį", "bróliu", "brólyje"], "pl": ["bróliai", "brólių", "bróliams", "brólius", "bróliais", "bróliuose"]},
{"lt": "žõdis", "ru": "слово", "t": "-is", "g": "m", "sg": ["žõdis", "žõdžio", "žõdžiui", "žõdį", "žodžiù", "žõdyje"], "pl": ["žõdžiai", "žõdžių", "žõdžiams", "žodžiùs", "žõdžiais", "žõdžiuose"]},
{"lt": "kambarỹs", "ru": "комната", "t": "-ys", "g": "m", "sg": ["kambarỹs", "kam̃bario", "kam̃bariui", "kam̃barį", "kam̃bariu", "kambaryjè"], "pl": ["kambariaĩ", "kambarių̃", "kambariáms", "kam̃barius", "kambariaĩs", "kambariuosè"]},
{"lt": "obuolỹs", "ru": "яблоко", "t": "-ys", "g": "m", "sg": ["obuolỹs", "óbuolio", "óbuoliui", "óbuolį", "óbuoliu", "obuolyjè"], "pl": ["obuoliaĩ", "obuolių̃", "obuoliáms", "óbuolius", "obuoliaĩs", "obuoliuosè"]},
{"lt": "sūnùs", "ru": "сын", "t": "-us", "g": "m", "sg": ["sūnùs", "sūnaũs", "sū́nui", "sū́nų", "sūnumì", "sūnujè"], "pl": ["sū́nūs", "sūnų̃", "sūnùms", "sū́nus", "sūnumìs", "sūnuosè"]},
{"lt": "dúona", "ru": "хлеб", "t": "-a", "g": "f", "sg": ["dúona", "dúonos", "dúonai", "dúoną", "dúona", "dúonoje"], "pl": null},
{"lt": "kavà", "ru": "кофе", "t": "-a", "g": "f", "sg": ["kavà", "kavõs", "kãvai", "kãvą", "kavà", "kavojè"], "pl": null},
{"lt": "knygà", "ru": "книга", "t": "-a", "g": "f", "sg": ["knygà", "knỹgos", "knỹgai", "knỹgą", "knygà", "knỹgoje"], "pl": ["knỹgos", "knỹgų", "knỹgoms", "knygàs", "knỹgomis", "knỹgose"]},
{"lt": "dienà", "ru": "день", "t": "-a", "g": "f", "sg": ["dienà", "dienõs", "diẽnai", "diẽną", "dienà", "dienojè"], "pl": ["diẽnos", "dienų̃", "dienóms", "dienàs", "dienomìs", "dienosè"]},
{"lt": "galvà", "ru": "голова", "t": "-a", "g": "f", "sg": ["galvà", "galvõs", "gálvai", "gálvą", "gálva", "galvojè"], "pl": ["gálvos", "galvų̃", "galvóms", "gálvas", "galvomìs", "galvosè"]},
{"lt": "mamà", "ru": "мама", "t": "-a", "g": "f", "sg": ["mamà", "mamõs", "mãmai", "mãmą", "mamà", "mamojè"], "pl": ["mãmos", "mamų̃", "mamóms", "mamàs", "mamomìs", "mamosè"]},
{"lt": "mokyklà", "ru": "школа", "t": "-a", "g": "f", "sg": ["mokyklà", "mokỹklos", "mokỹklai", "mokỹklą", "mokyklà", "mokỹkloje"], "pl": ["mokỹklos", "mokỹklų", "mokỹkloms", "mokyklàs", "mokỹklomis", "mokỹklose"]},
{"lt": "parduotùvė", "ru": "магазин", "t": "-ė", "g": "f", "sg": ["parduotùvė", "parduotùvės", "parduotùvei", "parduotùvę", "parduotuvè", "parduotùvėje"], "pl": ["parduotùvės", "parduotùvių", "parduotùvėms", "parduotuvès", "parduotùvėmis", "parduotùvėse"]},
{"lt": "gãtvė", "ru": "улица", "t": "-ė", "g": "f", "sg": ["gãtvė", "gãtvės", "gãtvei", "gãtvę", "gatvè", "gãtvėje"], "pl": ["gãtvės", "gãtvių", "gãtvėms", "gatvès", "gãtvėmis", "gãtvėse"]},
{"lt": "váistinė", "ru": "аптека", "t": "-ė", "g": "f", "sg": ["váistinė", "váistinės", "váistinei", "váistinę", "váistine", "váistinėje"], "pl": ["váistinės", "váistinių", "váistinėms", "váistines", "váistinėmis", "váistinėse"]},
{"lt": "saváitė", "ru": "неделя", "t": "-ė", "g": "f", "sg": ["saváitė", "saváitės", "saváitei", "saváitę", "saváite", "saváitėje"], "pl": ["saváitės", "saváičių", "saváitėms", "saváites", "saváitėmis", "saváitėse"]},
{"lt": "kortẽlė", "ru": "карточка", "t": "-ė", "g": "f", "sg": ["kortẽlė", "kortẽlės", "kortẽlei", "kortẽlę", "kortelè", "kortẽlėje"], "pl": ["kortẽlės", "kortẽlių", "kortẽlėms", "kortelès", "kortẽlėmis", "kortẽlėse"]},
{"lt": "mergáitė", "ru": "девочка", "t": "-ė", "g": "f", "sg": ["mergáitė", "mergáitės", "mergáitei", "mergáitę", "mergáite", "mergáitėje"], "pl": ["mergáitės", "mergáičių", "mergáitėms", "mergáites", "mergáitėmis", "mergáitėse"]},
{"lt": "stotìs", "ru": "вокзал, станция", "t": "-is (ж.)", "g": "f", "sg": ["stotìs", "stotiẽs", "stõčiai", "stõtį", "stotimì", "stotyjè"], "pl": ["stõtys", "stočių̃", "stotìms", "stotìs", "stotimìs", "stotysè"]},
{"lt": "sesuõ", "ru": "сестра", "t": "особое", "g": "f", "sg": ["sesuõ", "seser̃s", "sẽseriai", "sẽserį", "seserimì", "seseryjè"], "pl": ["sẽserys", "seserų̃", "seserìms", "sẽseris", "seserimìs", "seserysè"]},
{"lt": "duktė̃", "ru": "дочь", "t": "особое", "g": "f", "sg": ["duktė̃", "dukter̃s", "dùkteriai", "dùkterį", "dukterimì", "dukteryjè"], "pl": ["dùkterys", "dukterų̃", "dukterìms", "dùkteris", "dukterimìs", "dukterysè"]},
{"lt": "bùtas", "ru": "квартира", "t": "-as", "g": "m", "sg": ["bùtas", "bùto", "bùtui", "bùtą", "butù", "butè"], "pl": ["bùtai", "bùtų", "bùtams", "butùs", "bùtais", "bùtuose"]},
{"lt": "pãsas", "ru": "паспорт", "t": "-as", "g": "m", "sg": ["pãsas", "pãso", "pãsui", "pãsą", "pasù", "pasè"], "pl": ["pasaĩ", "pasų̃", "pasáms", "pasùs", "pasaĩs", "pasuosè"]},
{"lt": "lángas", "ru": "окно", "t": "-as", "g": "m", "sg": ["lángas", "lángo", "lángui", "lángą", "lángu", "langè"], "pl": ["langaĩ", "langų̃", "langáms", "lángus", "langaĩs", "languosè"]},
{"lt": "stãlas", "ru": "стол", "t": "-as", "g": "m", "sg": ["stãlas", "stãlo", "stãlui", "stãlą", "stalù", "stalè"], "pl": ["stalaĩ", "stalų̃", "staláms", "stalùs", "stalaĩs", "staluosè"]},
{"lt": "tė́vas", "ru": "отец", "t": "-as", "g": "m", "sg": ["tė́vas", "tė́vo", "tė́vui", "tė́vą", "tė́vu", "tėvè"], "pl": ["tėvaĩ", "tėvų̃", "tėváms", "tė́vus", "tėvaĩs", "tėvuosè"]},
{"lt": "laĩkas", "ru": "время", "t": "-as", "g": "m", "sg": ["laĩkas", "laĩko", "laĩkui", "laĩką", "laikù", "laikè"], "pl": ["laikaĩ", "laikų̃", "laikáms", "laikùs", "laikaĩs", "laikuosè"]},
{"lt": "kẽlias", "ru": "дорога", "t": "-as", "g": "m", "sg": ["kẽlias", "kẽlio", "kẽliui", "kẽlią", "keliù", "kelyjè"], "pl": ["keliaĩ", "kelių̃", "keliáms", "keliùs", "keliaĩs", "keliuosè"]},
{"lt": "mẽdis", "ru": "дерево", "t": "-is", "g": "m", "sg": ["mẽdis", "mẽdžio", "mẽdžiui", "mẽdį", "medžiù", "mẽdyje"], "pl": ["mẽdžiai", "mẽdžių", "mẽdžiams", "medžiùs", "mẽdžiais", "mẽdžiuose"]},
{"lt": "traukinỹs", "ru": "поезд", "t": "-ys", "g": "m", "sg": ["traukinỹs", "tráukinio", "tráukiniui", "tráukinį", "tráukiniu", "traukinyjè"], "pl": ["traukiniaĩ", "traukinių̃", "traukiniáms", "tráukinius", "traukiniaĩs", "traukiniuosè"]},
{"lt": "peĩlis", "ru": "нож", "t": "-is", "g": "m", "sg": ["peĩlis", "peĩlio", "peĩliui", "peĩlį", "peiliù", "peĩlyje"], "pl": ["peĩliai", "peĩlių", "peĩliams", "peiliùs", "peĩliais", "peĩliuose"]},
{"lt": "tur̃gus", "ru": "рынок", "t": "-us", "g": "m", "sg": ["tur̃gus", "tur̃gaus", "tur̃gui", "tur̃gų", "tur̃gumi", "tur̃guje"], "pl": ["tur̃gūs", "tur̃gų", "tur̃gums", "turgùs", "tur̃gumis", "tur̃guose"]},
{"lt": "mašinà", "ru": "машина", "t": "-a", "g": "f", "sg": ["mašinà", "mašìnos", "mašìnai", "mašìną", "mašinà", "mašìnoje"], "pl": ["mašìnos", "mašìnų", "mašìnoms", "mašinàs", "mašìnomis", "mašìnose"]},
{"lt": "rankà", "ru": "рука", "t": "-a", "g": "f", "sg": ["rankà", "rañkos", "rañkai", "rañką", "rankà", "rañkoje"], "pl": ["rañkos", "rañkų", "rañkoms", "rankàs", "rañkomis", "rañkose"]},
{"lt": "kója", "ru": "нога", "t": "-a", "g": "f", "sg": ["kója", "kójos", "kójai", "kóją", "kója", "kójoje"], "pl": ["kójos", "kójų", "kójoms", "kójas", "kójomis", "kójose"]},
{"lt": "šeimà", "ru": "семья", "t": "-a", "g": "f", "sg": ["šeimà", "šeimõs", "šeĩmai", "šeĩmą", "šeimà", "šeimojè"], "pl": ["šeĩmos", "šeimų̃", "šeimóms", "šeimàs", "šeimomìs", "šeimosè"]},
{"lt": "vietà", "ru": "место", "t": "-a", "g": "f", "sg": ["vietà", "viẽtos", "viẽtai", "viẽtą", "vietà", "viẽtoje"], "pl": ["viẽtos", "viẽtų", "viẽtoms", "vietàs", "viẽtomis", "viẽtose"]},
{"lt": "žmonà", "ru": "жена", "t": "-a", "g": "f", "sg": ["žmonà", "žmonõs", "žmónai", "žmóną", "žmóna", "žmonojè"], "pl": ["žmónos", "žmonų̃", "žmonóms", "žmónas", "žmonomìs", "žmonosè"]},
{"lt": "kėdė̃", "ru": "стул", "t": "-ė", "g": "f", "sg": ["kėdė̃", "kėdė̃s", "kė̃dei", "kė̃dę", "kėdè", "kėdėjè"], "pl": ["kė̃dės", "kėdžių̃", "kėdė́ms", "kėdès", "kėdėmìs", "kėdėsè"]},
{"lt": "ùpė", "ru": "река", "t": "-ė", "g": "f", "sg": ["ùpė", "ùpės", "ùpei", "ùpę", "upè", "ùpėje"], "pl": ["ùpės", "ùpių", "ùpėms", "upès", "ùpėmis", "ùpėse"]},
{"lt": "virtùvė", "ru": "кухня", "t": "-ė", "g": "f", "sg": ["virtùvė", "virtùvės", "virtùvei", "virtùvę", "virtuvè", "virtùvėje"], "pl": ["virtùvės", "virtùvių", "virtùvėms", "virtuvès", "virtùvėmis", "virtùvėse"]},
{"lt": "pavardė̃", "ru": "фамилия", "t": "-ė", "g": "f", "sg": ["pavardė̃", "pavardė̃s", "pãvardei", "pãvardę", "pãvarde", "pavardėjè"], "pl": ["pãvardės", "pavardžių̃", "pavardė́ms", "pãvardes", "pavardėmìs", "pavardėsè"]},
{"lt": "akìs", "ru": "глаз", "t": "-is (ж.)", "g": "f", "sg": ["akìs", "akiẽs", "ãkiai", "ãkį", "akimì", "akyjè"], "pl": ["ãkys", "akių̃", "akìms", "akìs", "akimìs", "akysè"]},
{"lt": "naktìs", "ru": "ночь", "t": "-is (ж.)", "g": "f", "sg": ["naktìs", "naktiẽs", "nãkčiai", "nãktį", "naktimì", "naktyjè"], "pl": ["nãktys", "nakčių̃", "naktìms", "naktìs", "naktimìs", "naktysè"]},
{"lt": "móteris", "ru": "женщина", "t": "особое", "g": "f", "sg": ["móteris", "móters", "móteriai", "móterį", "móterimi", "móteryje"], "pl": ["móterys", "móterų", "móterims", "móteris", "móterimis", "móteryse"]},
{"lt": "vanduõ", "ru": "вода", "t": "особое", "g": "m", "sg": ["vanduõ", "vandeñs", "vándeniui", "vándenį", "vándeniu", "vandenyjè"], "pl": ["vándenys", "vandenų̃", "vandenìms", "vándenis", "vandenimìs", "vandenysè"]},
{"lt": "mė́nuo", "ru": "месяц", "t": "особое", "g": "m", "sg": ["mė́nuo", "mė́nesio", "mė́nesiui", "mė́nesį", "mė́nesiu", "mė́nesyje"], "pl": ["mė́nesiai", "mė́nesių", "mė́nesiams", "mė́nesius", "mė́nesiais", "mė́nesiuose"]},
{"lt": "šuõ", "ru": "собака", "t": "особое", "g": "m", "sg": ["šuõ", "šuñs", "šùniui", "šùnį", "šuniù", "šunyjè"], "pl": ["šùnys", "šunų̃", "šunìms", "šunìs", "šunimìs", "šunysè"]},
{"lt": "dantìs", "ru": "зуб", "t": "-is", "g": "m", "sg": ["dantìs", "dantiẽs", "dañčiui", "dañtį", "dantimì", "dantyjè"], "pl": ["dañtys", "dantų̃", "dantìms", "dantìs", "dantimìs", "dantysè"]}
],
verbs: [
{"lt": "gyvénti", "ru": "жить", "pres": ["gyvenù", "gyvenì", "gyvẽna", "gyvẽname", "gyvẽnate"], "past": ["gyvenaũ", "gyvenaĩ", "gyvẽno", "gyvẽnome", "gyvẽnote"], "fut": ["gyvénsiu", "gyvénsi", "gyveñs", "gyvénsime", "gyvénsite"]},
{"lt": "dìrbti", "ru": "работать", "pres": ["dìrbu", "dìrbi", "dìrba", "dìrbame", "dìrbate"], "past": ["dìrbau", "dìrbai", "dìrbo", "dìrbome", "dìrbote"], "fut": ["dìrbsiu", "dìrbsi", "dir̃bs", "dìrbsime", "dìrbsite"]},
{"lt": "kalbė́ti", "ru": "говорить", "pres": ["kalbù", "kalbì", "kal̃ba", "kal̃bame", "kal̃bate"], "past": ["kalbė́jau", "kalbė́jai", "kalbė́jo", "kalbė́jome", "kalbė́jote"], "fut": ["kalbė́siu", "kalbė́si", "kalbė̃s", "kalbė́sime", "kalbė́site"]},
{"lt": "turė́ti", "ru": "иметь", "pres": ["turiù", "turì", "tùri", "tùrime", "tùrite"], "past": ["turė́jau", "turė́jai", "turė́jo", "turė́jome", "turė́jote"], "fut": ["turė́siu", "turė́si", "turė̃s", "turė́sime", "turė́site"]},
{"lt": "norė́ti", "ru": "хотеть", "pres": ["nóriu", "nóri", "nóri", "nórime", "nórite"], "past": ["norė́jau", "norė́jai", "norė́jo", "norė́jome", "norė́jote"], "fut": ["norė́siu", "norė́si", "norė̃s", "norė́sime", "norė́site"]},
{"lt": "galė́ti", "ru": "мочь", "pres": ["galiù", "galì", "gãli", "gãlime", "gãlite"], "past": ["galė́jau", "galė́jai", "galė́jo", "galė́jome", "galė́jote"], "fut": ["galė́siu", "galė́si", "galė̃s", "galė́sime", "galė́site"]},
{"lt": "žinóti", "ru": "знать", "pres": ["žinaũ", "žinaĩ", "žìno", "žìnome", "žìnote"], "past": ["žinójau", "žinójai", "žinójo", "žinójome", "žinójote"], "fut": ["žinósiu", "žinósi", "žinõs", "žinósime", "žinósite"]},
{"lt": "skaitýti", "ru": "читать", "pres": ["skaitaũ", "skaitaĩ", "skaĩto", "skaĩtome", "skaĩtote"], "past": ["skaičiaũ", "skaiteĩ", "skaĩtė", "skaĩtėme", "skaĩtėte"], "fut": ["skaitýsiu", "skaitýsi", "skaitỹs", "skaitýsime", "skaitýsite"]},
{"lt": "rašýti", "ru": "писать", "pres": ["rašaũ", "rašaĩ", "rãšo", "rãšome", "rãšote"], "past": ["rašiaũ", "rašeĩ", "rãšė", "rãšėme", "rãšėte"], "fut": ["rašýsiu", "rašýsi", "rašỹs", "rašýsime", "rašýsite"]},
{"lt": "matýti", "ru": "видеть", "pres": ["mataũ", "mataĩ", "mãto", "mãtome", "mãtote"], "past": ["mačiaũ", "mateĩ", "mãtė", "mãtėme", "mãtėte"], "fut": ["matýsiu", "matýsi", "matỹs", "matýsime", "matýsite"]},
{"lt": "gérti", "ru": "пить", "pres": ["geriù", "gerì", "gẽria", "gẽriame", "gẽriate"], "past": ["gė́riau", "gė́rei", "gė́rė", "gė́rėme", "gė́rėte"], "fut": ["gérsiu", "gérsi", "ger̃s", "gérsime", "gérsite"]},
{"lt": "válgyti", "ru": "есть (кушать)", "pres": ["válgau", "válgai", "válgo", "válgome", "válgote"], "past": ["válgiau", "válgei", "válgė", "válgėme", "válgėte"], "fut": ["válgysiu", "válgysi", "válgys", "válgysime", "válgysite"]},
{"lt": "eĩti", "ru": "идти", "pres": ["einù", "einì", "eĩna", "eĩname", "eĩnate"], "past": ["ėjaũ", "ėjaĩ", "ė̃jo", "ė̃jome", "ė̃jote"], "fut": ["eĩsiu", "eĩsi", "eĩs", "eĩsime", "eĩsite"]},
{"lt": "važiúoti", "ru": "ехать", "pres": ["važiúoju", "važiúoji", "važiúoja", "važiúojame", "važiúojate"], "past": ["važiavaũ", "važiavaĩ", "važiãvo", "važiãvome", "važiãvote"], "fut": ["važiúosiu", "važiúosi", "važiuõs", "važiúosime", "važiúosite"]},
{"lt": "grį̃žti", "ru": "возвращаться", "pres": ["grįžtù", "grįžtì", "grį̃žta", "grį̃žtame", "grį̃žtate"], "past": ["grįžaũ", "grįžaĩ", "grį̃žo", "grį̃žome", "grį̃žote"], "fut": ["grį̃šiu", "grį̃ši", "grį̃š", "grį̃šime", "grį̃šite"]},
{"lt": "bū́ti", "ru": "быть", "pres": ["esù", "esì", "yrà", "ẽsame", "ẽsate"], "past": ["buvaũ", "buvaĩ", "bùvo", "bùvome", "bùvote"], "fut": ["bū́siu", "bū́si", "bùs", "bū́sime", "bū́site"]},
{"lt": "mókytis", "ru": "учиться", "pres": ["mókausi", "mókaisi", "mókosi", "mókomės", "mókotės"], "past": ["mókiausi", "mókeisi", "mókėsi", "mókėmės", "mókėtės"], "fut": ["mókysiuosi", "mókysiesi", "mókysis", "mókysimės", "mókysitės"]},
{"lt": "pir̃kti", "ru": "покупать", "pres": ["perkù", "perkì", "per̃ka", "per̃kame", "per̃kate"], "past": ["pirkaũ", "pirkaĩ", "pir̃ko", "pir̃kome", "pir̃kote"], "fut": ["pir̃ksiu", "pir̃ksi", "pir̃ks", "pir̃ksime", "pir̃ksite"]},
{"lt": "gamìnti", "ru": "готовить", "pres": ["gaminù", "gaminì", "gamìna", "gamìname", "gamìnate"], "past": ["gaminaũ", "gaminaĩ", "gamìno", "gamìnome", "gamìnote"], "fut": ["gamìnsiu", "gamìnsi", "gamiñs", "gamìnsime", "gamìnsite"]},
{"lt": "láukti", "ru": "ждать", "pres": ["láukiu", "láuki", "láukia", "láukiame", "láukiate"], "past": ["láukiau", "láukei", "láukė", "láukėme", "láukėte"], "fut": ["láuksiu", "láuksi", "laũks", "láuksime", "láuksite"]},
{"lt": "supràsti", "ru": "понимать", "pres": ["suprantù", "suprantì", "suprañta", "suprañtame", "suprañtate"], "past": ["suprataũ", "suprataĩ", "suprãto", "suprãtome", "suprãtote"], "fut": ["supràsiu", "supràsi", "supràs", "supràsime", "supràsite"]},
{"lt": "mė́gti", "ru": "любить, нравиться", "pres": ["mė́gstu", "mė́gsti", "mė́gsta", "mė́gstame", "mė́gstate"], "past": ["mė́gau", "mė́gai", "mė́go", "mė́gome", "mė́gote"], "fut": ["mė́gsiu", "mė́gsi", "mė̃gs", "mė́gsime", "mė́gsite"]},
{"lt": "mylė́ti", "ru": "любить (людей)", "pres": ["mýliu", "mýli", "mýli", "mýlime", "mýlite"], "past": ["mylė́jau", "mylė́jai", "mylė́jo", "mylė́jome", "mylė́jote"], "fut": ["mylė́siu", "mylė́si", "mylė̃s", "mylė́sime", "mylė́site"]},
{"lt": "dúoti", "ru": "давать", "pres": ["dúodu", "dúodi", "dúoda", "dúodame", "dúodate"], "past": ["daviaũ", "daveĩ", "dãvė", "dãvėme", "dãvėte"], "fut": ["dúosiu", "dúosi", "duõs", "dúosime", "dúosite"]},
{"lt": "im̃ti", "ru": "брать", "pres": ["imù", "imì", "ìma", "ìmame", "ìmate"], "past": ["ėmiaũ", "ėmeĩ", "ė̃mė", "ė̃mėme", "ė̃mėte"], "fut": ["im̃siu", "im̃si", "im̃s", "im̃sime", "im̃site"]},
{"lt": "sakýti", "ru": "говорить, сказать", "pres": ["sakaũ", "sakaĩ", "sãko", "sãkome", "sãkote"], "past": ["sakiaũ", "sakeĩ", "sãkė", "sãkėme", "sãkėte"], "fut": ["sakýsiu", "sakýsi", "sakỹs", "sakýsime", "sakýsite"]},
{"lt": "darýti", "ru": "делать", "pres": ["daraũ", "daraĩ", "dãro", "dãrome", "dãrote"], "past": ["dariaũ", "dareĩ", "dãrė", "dãrėme", "dãrėte"], "fut": ["darýsiu", "darýsi", "darỹs", "darýsime", "darýsite"]},
{"lt": "žiūrė́ti", "ru": "смотреть", "pres": ["žiūriù", "žiūrì", "žiū̃ri", "žiū̃rime", "žiū̃rite"], "past": ["žiūrė́jau", "žiūrė́jai", "žiūrė́jo", "žiūrė́jome", "žiūrė́jote"], "fut": ["žiūrė́siu", "žiūrė́si", "žiūrė̃s", "žiūrė́sime", "žiūrė́site"]},
{"lt": "klausýti", "ru": "слушать", "pres": ["klausaũ", "klausaĩ", "klaũso", "klaũsome", "klaũsote"], "past": ["klausiaũ", "klauseĩ", "klaũsė", "klaũsėme", "klaũsėte"], "fut": ["klausýsiu", "klausýsi", "klausỹs", "klausýsime", "klausýsite"]},
{"lt": "skam̃binti", "ru": "звонить", "pres": ["skam̃binu", "skam̃bini", "skam̃bina", "skam̃biname", "skam̃binate"], "past": ["skam̃binau", "skam̃binai", "skam̃bino", "skam̃binome", "skam̃binote"], "fut": ["skam̃binsiu", "skam̃binsi", "skam̃bins", "skam̃binsime", "skam̃binsite"]},
{"lt": "mokė́ti", "ru": "уметь; платить", "pres": ["móku", "móki", "móka", "mókame", "mókate"], "past": ["mokė́jau", "mokė́jai", "mokė́jo", "mokė́jome", "mokė́jote"], "fut": ["mokė́siu", "mokė́si", "mokė̃s", "mokė́sime", "mokė́site"]},
{"lt": "ieškóti", "ru": "искать", "pres": ["íeškau", "íeškai", "íeško", "íeškome", "íeškote"], "past": ["ieškójau", "ieškójai", "ieškójo", "ieškójome", "ieškójote"], "fut": ["ieškósiu", "ieškósi", "ieškõs", "ieškósime", "ieškósite"]},
{"lt": "miegóti", "ru": "спать", "pres": ["miegù", "miegì", "miẽga", "miẽgame", "miẽgate"], "past": ["miegójau", "miegójai", "miegójo", "miegójome", "miegójote"], "fut": ["miegósiu", "miegósi", "miegõs", "miegósime", "miegósite"]},
{"lt": "kéltis", "ru": "вставать", "pres": ["keliúosi", "kelíesi", "kẽliasi", "kẽliamės", "kẽliatės"], "past": ["kė́liausi", "kė́leisi", "kė́lėsi", "kė́lėmės", "kė́lėtės"], "fut": ["kélsiuosi", "kélsiesi", "kel̃sis", "kélsimės", "kélsitės"]},
{"lt": "jaũstis", "ru": "чувствовать себя", "pres": ["jaučiúosi", "jautíesi", "jaũčiasi", "jaũčiamės", "jaũčiatės"], "past": ["jaučiaũsi", "jauteĩsi", "jaũtėsi", "jaũtėmės", "jaũtėtės"], "fut": ["jaũsiuosi", "jaũsiesi", "jaũsis", "jaũsimės", "jaũsitės"]},
{"lt": "prašýti", "ru": "просить", "pres": ["prašaũ", "prašaĩ", "prãšo", "prãšome", "prãšote"], "past": ["prašiaũ", "prašeĩ", "prãšė", "prãšėme", "prãšėte"], "fut": ["prašýsiu", "prašýsi", "prašỹs", "prašýsime", "prašýsite"]},
{"lt": "padė́ti", "ru": "помогать", "pres": ["pàdedu", "pàdedi", "pàdeda", "pàdedame", "pàdedate"], "past": ["padė́jau", "padė́jai", "padė́jo", "padė́jome", "padė́jote"], "fut": ["padė́siu", "padė́si", "padė̃s", "padė́sime", "padė́site"]},
{"lt": "atsakýti", "ru": "отвечать", "pres": ["atsakaũ", "atsakaĩ", "atsãko", "atsãkome", "atsãkote"], "past": ["atsakiaũ", "atsakeĩ", "atsãkė", "atsãkėme", "atsãkėte"], "fut": ["atsakýsiu", "atsakýsi", "atsakỹs", "atsakýsime", "atsakýsite"]},
{"lt": "kláusti", "ru": "спрашивать", "pres": ["kláusiu", "kláusi", "kláusia", "kláusiame", "kláusiate"], "past": ["kláusiau", "kláusei", "kláusė", "kláusėme", "kláusėte"], "fut": ["kláusiu", "kláusi", "klaũs", "kláusime", "kláusite"]},
{"lt": "nèšti", "ru": "нести", "pres": ["nešù", "nešì", "nẽša", "nẽšame", "nẽšate"], "past": ["nešiaũ", "nešeĩ", "nẽšė", "nẽšėme", "nẽšėte"], "fut": ["nèšiu", "nèši", "nèš", "nèšime", "nèšite"]},
{"lt": "vìrti", "ru": "варить", "pres": ["vérdu", "vérdi", "vérda", "vérdame", "vérdate"], "past": ["viriaũ", "vireĩ", "vìrė", "vìrėme", "vìrėte"], "fut": ["vìrsiu", "vìrsi", "vir̃s", "vìrsime", "vìrsite"]},
{"lt": "galvóti", "ru": "думать", "pres": ["galvóju", "galvóji", "galvója", "galvójame", "galvójate"], "past": ["galvójau", "galvójai", "galvójo", "galvójome", "galvójote"], "fut": ["galvósiu", "galvósi", "galvõs", "galvósime", "galvósite"]},
{"lt": "keliáuti", "ru": "путешествовать", "pres": ["keliáuju", "keliáuji", "keliáuja", "keliáujame", "keliáujate"], "past": ["keliavaũ", "keliavaĩ", "keliãvo", "keliãvome", "keliãvote"], "fut": ["keliáusiu", "keliáusi", "keliaũs", "keliáusime", "keliáusite"]},
{"lt": "pradė́ti", "ru": "начинать", "pres": ["pràdedu", "pràdedi", "pràdeda", "pràdedame", "pràdedate"], "past": ["pradė́jau", "pradė́jai", "pradė́jo", "pradė́jome", "pradė́jote"], "fut": ["pradė́siu", "pradė́si", "pradė̃s", "pradė́sime", "pradė́site"]},
{"lt": "baĩgti", "ru": "заканчивать", "pres": ["baigiù", "baigì", "baĩgia", "baĩgiame", "baĩgiate"], "past": ["baigiaũ", "baigeĩ", "baĩgė", "baĩgėme", "baĩgėte"], "fut": ["baĩgsiu", "baĩgsi", "baĩgs", "baĩgsime", "baĩgsite"]},
{"lt": "atidarýti", "ru": "открывать", "pres": ["atidaraũ", "atidaraĩ", "atidãro", "atidãrome", "atidãrote"], "past": ["atidariaũ", "atidareĩ", "atidãrė", "atidãrėme", "atidãrėte"], "fut": ["atidarýsiu", "atidarýsi", "atidarỹs", "atidarýsime", "atidarýsite"]},
{"lt": "dainúoti", "ru": "петь", "pres": ["dainúoju", "dainúoji", "dainúoja", "dainúojame", "dainúojate"], "past": ["dainavaũ", "dainavaĩ", "dainãvo", "dainãvome", "dainãvote"], "fut": ["dainúosiu", "dainúosi", "dainuõs", "dainúosime", "dainúosite"]},
{"lt": "šókti", "ru": "танцевать", "pres": ["šóku", "šóki", "šóka", "šókame", "šókate"], "past": ["šókau", "šókai", "šóko", "šókome", "šókote"], "fut": ["šóksiu", "šóksi", "šõks", "šóksime", "šóksite"]},
{"lt": "vairúoti", "ru": "водить (машину)", "pres": ["vairúoju", "vairúoji", "vairúoja", "vairúojame", "vairúojate"], "past": ["vairavaũ", "vairavaĩ", "vairãvo", "vairãvome", "vairãvote"], "fut": ["vairúosiu", "vairúosi", "vairuõs", "vairúosime", "vairúosite"]}
]
},

grammar: [
{id:'kirtis', t:'Kir̃tis', ru:'Как читать ударение', html:`
<p>В литовском ударение свободное: оно может стоять на любом слоге и может переходить с одного слога на другой в разных формах одного слова. Поэтому слова лучше сразу учить с ударением.</p>
<table><tr><th>Знак</th><th>Что значит</th><th>Пример</th></tr>
<tr><td><b class="ta">´</b> акут</td><td>Долгий слог, голос сильный в начале и падает</td><td><span class="lt">výras</span>, <span class="lt">dúona</span></td></tr>
<tr><td><b class="tc">˜</b> циркумфлекс</td><td>Долгий слог, голос нарастает к концу</td><td><span class="lt">lãbas</span>, <span class="lt">var̃das</span></td></tr>
<tr><td><b class="tg">&#96;</b> краткий</td><td>Короткий ударный гласный</td><td><span class="lt">màno</span>, <span class="lt">ikì</span></td></tr></table>
<p>Если знак стоит на согласной (<span class="lt">var̃das</span>, <span class="lt">kur̃</span>), ударение падает на всё сочетание «гласная + l, m, n, r».</p>
<p>Ударение двигается: <span class="lt">galvà</span> (голова) → <span class="lt">gálvą</span> (голову). Как в русском «голова́ → го́лову».</p>`},
{id:'linksniai', t:'Liñksniai', ru:'Семь падежей', html:`
<p>В литовском почти те же падежи, что в русском, плюс звательный. Вопросы похожи, поэтому опирайтесь на русский.</p>
<table><tr><th>Падеж</th><th>Вопрос</th><th>Пример</th><th>Когда нужен</th></tr>
<tr><td>Vardininkas</td><td><span class="lt">kas̃?</span> кто? что?</td><td><span class="lt">dúona</span></td><td>подлежащее</td></tr>
<tr><td>Kilmininkas</td><td><span class="lt">kõ?</span> кого? чего?</td><td><span class="lt">dúonos</span></td><td>«дайте хлеба», «нет», «без», «с утра» (nuõ)</td></tr>
<tr><td>Naudininkas</td><td><span class="lt">kám?</span> кому? чему?</td><td><span class="lt">dúonai</span></td><td>«мне нравится», «мне болит»</td></tr>
<tr><td>Galininkas</td><td><span class="lt">ką̃?</span> кого? что?</td><td><span class="lt">dúoną</span></td><td>«имею что», «куда» (į), «когда» (pirmãdienį)</td></tr>
<tr><td>Įnagininkas</td><td><span class="lt">kuõ?</span> кем? чем?</td><td><span class="lt">dúona</span></td><td>«с чем» (sù), «чем платить» (kortelè)</td></tr>
<tr><td>Vietininkas</td><td><span class="lt">kur̃?</span> где?</td><td><span class="lt">dúonoje</span></td><td>«где»: <span class="lt">Vìlniuje</span>, <span class="lt">aũkšte</span></td></tr>
<tr><td>Šauksmininkas</td><td>обращение</td><td><span class="lt">Onà!</span></td><td>когда зовём человека</td></tr></table>
<p><b>Окончания по типам</b> (единственное число):</p>
<table><tr><th></th><th>-as</th><th>-is</th><th>-a</th><th>-ė</th></tr>
<tr><td>кто?</td><td><span class="lt">výras</span></td><td><span class="lt">brólis</span></td><td><span class="lt">dúona</span></td><td><span class="lt">parduotùvė</span></td></tr>
<tr><td>чего?</td><td><span class="lt">výro</span></td><td><span class="lt">brólio</span></td><td><span class="lt">dúonos</span></td><td><span class="lt">parduotùvės</span></td></tr>
<tr><td>кому?</td><td><span class="lt">výrui</span></td><td><span class="lt">bróliui</span></td><td><span class="lt">dúonai</span></td><td><span class="lt">parduotùvei</span></td></tr>
<tr><td>что?</td><td><span class="lt">výrą</span></td><td><span class="lt">brólį</span></td><td><span class="lt">dúoną</span></td><td><span class="lt">parduotùvę</span></td></tr>
<tr><td>чем?</td><td><span class="lt">výru</span></td><td><span class="lt">bróliu</span></td><td><span class="lt">dúona</span></td><td><span class="lt">parduotuvè</span></td></tr>
<tr><td>где?</td><td><span class="lt">výre</span></td><td><span class="lt">brólyje</span></td><td><span class="lt">dúonoje</span></td><td><span class="lt">parduotùvėje</span></td></tr></table>
<p>Подсказка: винительный («что?») почти всегда кончается на носовую букву <b>ą, ę, į, ų</b>.</p>`},
{id:'ivardziai', t:'Į̃vardžiai', ru:'Я, ты, он…', html:`
<table><tr><th>Литовский</th><th>Русский</th><th>Литовский</th><th>Русский</th></tr>
<tr><td><span class="lt">àš</span></td><td>я</td><td><span class="lt">mẽs</span></td><td>мы</td></tr>
<tr><td><span class="lt">tù</span></td><td>ты</td><td><span class="lt">jū̃s</span></td><td>вы</td></tr>
<tr><td><span class="lt">jìs</span> / <span class="lt">jì</span></td><td>он / она</td><td><span class="lt">jiẽ</span> / <span class="lt">jõs</span></td><td>они (м. / ж.)</td></tr></table>
<p>Как и в русском, к незнакомым взрослым обращаются на <span class="lt">jū̃s</span>.</p>
<p><b>Местоимения меняются по падежам</b>, как «я — мне — меня»:</p>
<table><tr><th>кто?</th><th>кому?</th><th>кого?</th></tr>
<tr><td><span class="lt">àš</span> я</td><td><span class="lt">mán</span> мне</td><td><span class="lt">manè</span> меня</td></tr>
<tr><td><span class="lt">tù</span> ты</td><td><span class="lt">táu</span> тебе</td><td><span class="lt">tavè</span> тебя</td></tr>
<tr><td><span class="lt">jìs</span> он</td><td><span class="lt">jám</span> ему</td><td><span class="lt">jį̃</span> его</td></tr>
<tr><td><span class="lt">jì</span> она</td><td><span class="lt">jái</span> ей</td><td><span class="lt">ją̃</span> её</td></tr>
<tr><td><span class="lt">mẽs</span> мы</td><td><span class="lt">mùms</span> нам</td><td><span class="lt">mùs</span> нас</td></tr>
<tr><td><span class="lt">jū̃s</span> вы</td><td><span class="lt">jùms</span> вам</td><td><span class="lt">jùs</span> вас</td></tr></table>
<p><b>Кому?</b> — нравится, нужно, болит, звонить, помогать: <span class="lt">Mán patiñka</span>, <span class="lt">Mùms reĩkia</span>.<br><b>Кого?</b> — видеть, любить, знать, понимать: <span class="lt">Àš tavè mýliu</span>.</p>`},
{id:'veiksmazodziai', t:'Veiksmãžodžiai', ru:'Глаголы: настоящее время', html:`
<p>Три типа спряжения, по окончанию 3-го лица. Плюс для изучающих: <b>форма «он/она/они» одна и та же</b>.</p>
<table><tr><th></th><th>-a: gyvénti</th><th>-i: turė́ti</th><th>-o: žinóti</th></tr>
<tr><td>àš</td><td><span class="lt">gyvenù</span></td><td><span class="lt">turiù</span></td><td><span class="lt">žinaũ</span></td></tr>
<tr><td>tù</td><td><span class="lt">gyvenì</span></td><td><span class="lt">turì</span></td><td><span class="lt">žinaĩ</span></td></tr>
<tr><td>jìs, jì, jiẽ</td><td><span class="lt">gyvẽna</span></td><td><span class="lt">tùri</span></td><td><span class="lt">žìno</span></td></tr>
<tr><td>mẽs</td><td><span class="lt">gyvẽname</span></td><td><span class="lt">tùrime</span></td><td><span class="lt">žìnome</span></td></tr>
<tr><td>jū̃s</td><td><span class="lt">gyvẽnate</span></td><td><span class="lt">tùrite</span></td><td><span class="lt">žìnote</span></td></tr></table>
<p><b>Частые глаголы</b> — формы «я», «ты», «он/она/они»:</p>
<table><tr><th>глагол</th><th>àš</th><th>tù</th><th>jìs, jì, jiẽ</th></tr>
<tr><td><span class="lt">dìrbti</span> работать</td><td><span class="lt">dìrbu</span></td><td><span class="lt">dìrbi</span></td><td><span class="lt">dìrba</span></td></tr>
<tr><td><span class="lt">kalbė́ti</span> говорить</td><td><span class="lt">kalbù</span></td><td><span class="lt">kalbì</span></td><td><span class="lt">kal̃ba</span></td></tr>
<tr><td><span class="lt">norė́ti</span> хотеть</td><td><span class="lt">nóriu</span></td><td><span class="lt">nóri</span></td><td><span class="lt">nóri</span></td></tr>
<tr><td><span class="lt">galė́ti</span> мочь</td><td><span class="lt">galiù</span></td><td><span class="lt">galì</span></td><td><span class="lt">gãli</span></td></tr>
<tr><td><span class="lt">skaitýti</span> читать</td><td><span class="lt">skaitaũ</span></td><td><span class="lt">skaitaĩ</span></td><td><span class="lt">skaĩto</span></td></tr>
<tr><td><span class="lt">gérti</span> пить</td><td><span class="lt">geriù</span></td><td><span class="lt">gerì</span></td><td><span class="lt">gẽria</span></td></tr>
<tr><td><span class="lt">eĩti</span> идти</td><td><span class="lt">einù</span></td><td><span class="lt">einì</span></td><td><span class="lt">eĩna</span></td></tr>
<tr><td><span class="lt">mókytis</span> учиться</td><td><span class="lt">mókausi</span></td><td><span class="lt">mókaisi</span></td><td><span class="lt">mókosi</span></td></tr></table>
<p>«Мы» и «вы» строятся от формы «он»: <span class="lt">dìrba → dìrbame, dìrbate</span>; <span class="lt">skaĩto → skaĩtome, skaĩtote</span>.</p>
<p>Глагол «быть»: <span class="lt">àš esù</span>, <span class="lt">tù esì</span>, <span class="lt">jìs yrà</span>, <span class="lt">mẽs ẽsame</span>, <span class="lt">jū̃s ẽsate</span>, <span class="lt">jiẽ yrà</span>. Часто его просто опускают.</p>`},
{id:'gimine', t:'Gìminė', ru:'Род: мужской и женский', html:`
<p>Среднего рода у существительных нет. Род почти всегда виден по окончанию.</p>
<table><tr><th>Мужской</th><th>Женский</th></tr>
<tr><td>-as: <span class="lt">výras</span>, <span class="lt">miẽstas</span></td><td>-a: <span class="lt">dúona</span>, <span class="lt">šeimà</span></td></tr>
<tr><td>-is, -ys: <span class="lt">brólis</span>, <span class="lt">obuolỹs</span></td><td>-ė: <span class="lt">gãtvė</span>, <span class="lt">váistinė</span></td></tr>
<tr><td>-us: <span class="lt">sūnùs</span>, <span class="lt">medùs</span></td><td>исключения: <span class="lt">sesuõ</span>, <span class="lt">duktė̃</span></td></tr></table>`},
{id:'man', t:'Mán patiñka', ru:'«Мне нравится», «у меня болит»', html:`
<p>Как и в русском, «кому?» стоит в дательном падеже:</p>
<p><span class="lt">Mán patiñka kavà.</span> — Мне нравится кофе.<br><span class="lt">Mán skaũda gálvą.</span> — У меня болит голова.<br><span class="lt">Mán reĩkia gýdytojo.</span> — Мне нужен врач.</p>
<p>После <span class="lt">reĩkia</span> (нужно) — родительный падеж: <span class="lt">gýdytojo</span>, <span class="lt">dúonos</span>.</p>`},
{id:'daugiskaita', t:'Daugiskaita', ru:'Множественное число', html:`
<p>Во множественном числе у каждого типа слов свои окончания. Главное — запомнить окончания одного слова каждого типа, остальные слова того же типа меняются так же.</p>
<table><tr><th></th><th><span class="lt">výras</span></th><th><span class="lt">brólis</span></th><th><span class="lt">knygà</span></th><th><span class="lt">parduotùvė</span></th></tr><tr><td>кто? что?</td><td><span class="lt">výrai</span></td><td><span class="lt">bróliai</span></td><td><span class="lt">knỹgos</span></td><td><span class="lt">parduotùvės</span></td></tr><tr><td>кого? чего?</td><td><span class="lt">výrų</span></td><td><span class="lt">brólių</span></td><td><span class="lt">knỹgų</span></td><td><span class="lt">parduotùvių</span></td></tr><tr><td>кому? чему?</td><td><span class="lt">výrams</span></td><td><span class="lt">bróliams</span></td><td><span class="lt">knỹgoms</span></td><td><span class="lt">parduotùvėms</span></td></tr><tr><td>кого? что?</td><td><span class="lt">výrus</span></td><td><span class="lt">brólius</span></td><td><span class="lt">knygàs</span></td><td><span class="lt">parduotuvès</span></td></tr><tr><td>кем? чем?</td><td><span class="lt">výrais</span></td><td><span class="lt">bróliais</span></td><td><span class="lt">knỹgomis</span></td><td><span class="lt">parduotùvėmis</span></td></tr><tr><td>где?</td><td><span class="lt">výruose</span></td><td><span class="lt">bróliuose</span></td><td><span class="lt">knỹgose</span></td><td><span class="lt">parduotùvėse</span></td></tr></table>
<p><b>Подсказки:</b></p><p>• «Много, нет, без» — родительный мн. ч. почти всегда на <b>-ų</b>: <span class="lt">daũg parduotùvių</span>, <span class="lt">nėrà bìlietų</span>.</p><p>• «Кому?» мн. ч. — <b>-ams</b> / <b>-oms</b> / <b>-ėms</b>: <span class="lt">draugáms</span>, <span class="lt">mamóms</span>.</p><p>• Ударение во множественном числе часто переходит на окончание: <span class="lt">vaĩkas → vaikaĩ</span>, <span class="lt">dienà → dienų̃</span>. Поэтому формы лучше учить вместе с ударением — тренажёр окончаний покажет их.</p>`},
{id:'praeitis', t:'Būtasis laikas', ru:'Прошедшее время', html:`
<p>Прошедшее время строится от формы «он/она вчера…» (3-е лицо). Она бывает двух типов: на <b>-o</b> и на <b>-ė</b>. Формы «он», «она» и «они» одинаковые.</p>
<table><tr><th></th><th><span class="lt">dìrbti</span></th><th><span class="lt">gyvénti</span></th><th><span class="lt">válgyti</span></th><th><span class="lt">matýti</span></th></tr><tr><td><span class="lt">àš</span></td><td><span class="lt">dìrbau</span></td><td><span class="lt">gyvenaũ</span></td><td><span class="lt">válgiau</span></td><td><span class="lt">mačiaũ</span></td></tr><tr><td><span class="lt">tù</span></td><td><span class="lt">dìrbai</span></td><td><span class="lt">gyvenaĩ</span></td><td><span class="lt">válgei</span></td><td><span class="lt">mateĩ</span></td></tr><tr><td><span class="lt">jìs, jì, jiẽ</span></td><td><span class="lt">dìrbo</span></td><td><span class="lt">gyvẽno</span></td><td><span class="lt">válgė</span></td><td><span class="lt">mãtė</span></td></tr><tr><td><span class="lt">mẽs</span></td><td><span class="lt">dìrbome</span></td><td><span class="lt">gyvẽnome</span></td><td><span class="lt">válgėme</span></td><td><span class="lt">mãtėme</span></td></tr><tr><td><span class="lt">jū̃s</span></td><td><span class="lt">dìrbote</span></td><td><span class="lt">gyvẽnote</span></td><td><span class="lt">válgėte</span></td><td><span class="lt">mãtėte</span></td></tr></table>
<p><b>Тип -o</b> (<span class="lt">dìrbo</span>): <span class="lt">-au, -ai, -o, -ome, -ote</span>.<br><b>Тип -ė</b> (<span class="lt">válgė</span>): <span class="lt">-iau, -ei, -ė, -ėme, -ėte</span>.</p><p>Перед <b>-iau</b> буква t становится č, d — dž: <span class="lt">mãtė → mačiaũ</span>, <span class="lt">skaĩtė → skaičiaũ</span>.</p><p>Самые нужные: <span class="lt">bùvo</span> (был) → <span class="lt">àš buvaũ</span>; <span class="lt">ė̃jo</span> (шёл) → <span class="lt">àš ėjaũ</span>.</p>`},
{id:'ateitis', t:'Būsimasis laikas', ru:'Будущее время', html:`
<p>Будущее время — самое простое. Берём неопределённую форму, убираем <b>-ti</b> и добавляем <b>-siu, -si, -s, -sime, -site</b>.</p>
<table><tr><th></th><th><span class="lt">dìrbti</span></th><th><span class="lt">kalbė́ti</span></th><th><span class="lt">važiúoti</span></th><th><span class="lt">bū́ti</span></th></tr><tr><td><span class="lt">àš</span></td><td><span class="lt">dìrbsiu</span></td><td><span class="lt">kalbė́siu</span></td><td><span class="lt">važiúosiu</span></td><td><span class="lt">bū́siu</span></td></tr><tr><td><span class="lt">tù</span></td><td><span class="lt">dìrbsi</span></td><td><span class="lt">kalbė́si</span></td><td><span class="lt">važiúosi</span></td><td><span class="lt">bū́si</span></td></tr><tr><td><span class="lt">jìs, jì, jiẽ</span></td><td><span class="lt">dir̃bs</span></td><td><span class="lt">kalbė̃s</span></td><td><span class="lt">važiuõs</span></td><td><span class="lt">bùs</span></td></tr><tr><td><span class="lt">mẽs</span></td><td><span class="lt">dìrbsime</span></td><td><span class="lt">kalbė́sime</span></td><td><span class="lt">važiúosime</span></td><td><span class="lt">bū́sime</span></td></tr><tr><td><span class="lt">jū̃s</span></td><td><span class="lt">dìrbsite</span></td><td><span class="lt">kalbė́site</span></td><td><span class="lt">važiúosite</span></td><td><span class="lt">bū́site</span></td></tr></table>
<p>Форма «он/они» — просто <b>-s</b>. Если ударение на последнем слоге, тон меняется на циркумфлекс: <span class="lt">kalbė́ti → kalbė̃s</span>, <span class="lt">važiúoti → važiuõs</span>. Исключение: <span class="lt">bū́ti → bùs</span>.</p><p>Если основа кончается на з/ж/ш, звук сливается с s: <span class="lt">grį̃žti → grį̃šiu</span>.</p>`},
{id:'kiti', t:'Kitì tipai', ru:'Другие типы существительных', html:`
<p>Кроме -as, -is, -a, -ė есть ещё несколько типов. Они встречаются реже, но среди них очень нужные слова: сын, дочь, сестра, вокзал.</p>
<table><tr><th></th><th><span class="lt">kambarỹs</span></th><th><span class="lt">sūnùs</span></th><th><span class="lt">stotìs</span></th><th><span class="lt">sesuõ</span></th><th><span class="lt">duktė̃</span></th></tr><tr><td>кто? что?</td><td><span class="lt">kambarỹs</span></td><td><span class="lt">sūnùs</span></td><td><span class="lt">stotìs</span></td><td><span class="lt">sesuõ</span></td><td><span class="lt">duktė̃</span></td></tr><tr><td>кого? чего?</td><td><span class="lt">kam̃bario</span></td><td><span class="lt">sūnaũs</span></td><td><span class="lt">stotiẽs</span></td><td><span class="lt">seser̃s</span></td><td><span class="lt">dukter̃s</span></td></tr><tr><td>кому? чему?</td><td><span class="lt">kam̃bariui</span></td><td><span class="lt">sū́nui</span></td><td><span class="lt">stõčiai</span></td><td><span class="lt">sẽseriai</span></td><td><span class="lt">dùkteriai</span></td></tr><tr><td>кого? что?</td><td><span class="lt">kam̃barį</span></td><td><span class="lt">sū́nų</span></td><td><span class="lt">stõtį</span></td><td><span class="lt">sẽserį</span></td><td><span class="lt">dùkterį</span></td></tr><tr><td>кем? чем?</td><td><span class="lt">kam̃bariu</span></td><td><span class="lt">sūnumì</span></td><td><span class="lt">stotimì</span></td><td><span class="lt">seserimì</span></td><td><span class="lt">dukterimì</span></td></tr><tr><td>где?</td><td><span class="lt">kambaryjè</span></td><td><span class="lt">sūnujè</span></td><td><span class="lt">stotyjè</span></td><td><span class="lt">seseryjè</span></td><td><span class="lt">dukteryjè</span></td></tr></table>
<p><b>-ys</b> (<span class="lt">kambarỹs</span>) похож на -is: <span class="lt">kam̃barį</span>, <span class="lt">kambaryjè</span>.<br><b>-us</b> (<span class="lt">sūnùs</span>): <span class="lt">sū́nų, sū́nui, sūnumì</span>.<br><b>-is женского рода</b> (<span class="lt">stotìs</span>): <span class="lt">stotiẽs, stõtį, stotyjè</span>.<br><b>sesuõ, duktė̃</b> меняют основу: <span class="lt">seser-, dukter-</span>.</p>`},
{id:'prielinksniai', t:'Prielìnksniai', ru:'Предлоги и падежи', html:`
<table><tr><th>Предлог</th><th>Падеж</th><th>Пример</th></tr>
<tr><td><span class="lt">sù</span> — с</td><td>творительный</td><td><span class="lt">sù píenu</span></td></tr>
<tr><td><span class="lt">bè</span> — без</td><td>родительный</td><td><span class="lt">bè píeno</span></td></tr>
<tr><td><span class="lt">į</span> — в (куда)</td><td>винительный</td><td><span class="lt">į Kaũną</span></td></tr>
<tr><td><span class="lt">ìš</span> — из</td><td>родительный</td><td><span class="lt">ìš parduotùvės</span></td></tr>
<tr><td><span class="lt">nuõ</span> — от, с</td><td>родительный</td><td><span class="lt">nuõ rýto</span></td></tr>
<tr><td><span class="lt">pas</span> — к (человеку)</td><td>винительный</td><td><span class="lt">pas gýdytoją</span></td></tr>
<tr><td><span class="lt">ikì</span> — до</td><td>родительный</td><td><span class="lt">ikì vãkaro</span></td></tr></table>
<p>«Где?» — без предлога, просто местный падеж: <span class="lt">Vìlniuje</span>, <span class="lt">parduotùvėje</span>.</p>`},

{id:'budvardziai', t:'Bū̃dvardžiai', ru:'Прилагательные: род', html:`
<p>Прилагательное согласуется с существительным, как в русском: «новый дом», «новая машина».</p>
<table><tr><th>Мужской род</th><th>Женский род</th></tr>
<tr><td><span class="lt">naũjas bùtas</span></td><td><span class="lt">naujà mašinà</span></td></tr>
<tr><td><span class="lt">gẽras draũgas</span></td><td><span class="lt">gerà draũgė</span></td></tr>
<tr><td><span class="lt">gražùs párkas</span></td><td><span class="lt">gražì gãtvė</span></td></tr>
<tr><td><span class="lt">dìdelis kambarỹs</span></td><td><span class="lt">dìdelė virtùvė</span></td></tr></table>
<p>Мужской род: -as, -us, -is. Женский: -a, -i, -ė.</p>
<p>Род иногда не совпадает с русским: <span class="lt">kambarỹs</span> (комната) — мужской, <span class="lt">obuolỹs</span> (яблоко) — мужской.</p>
<p>«Кого? Что?» — окончание с хвостиком: <span class="lt">turiù gẽrą draũgą</span>, <span class="lt">pirkaũ naũją suknẽlę</span>.</p>`},
{id:'sangrazinis', t:'Sangrąžìniai veiksmãžodžiai', ru:'Возвратные глаголы', html:`
<p>Русскому «-ся» соответствует <b>-s</b> / <b>-si</b> на конце: <span class="lt">mókytis</span> — учиться, <span class="lt">kéltis</span> — вставать, <span class="lt">jaũstis</span> — чувствовать себя.</p>
<table><tr><th></th><th>mókytis</th><th>kéltis</th></tr>
<tr><td><span class="lt">àš</span></td><td><span class="lt">mókausi</span></td><td><span class="lt">keliúosi</span></td></tr>
<tr><td><span class="lt">tù</span></td><td><span class="lt">mókaisi</span></td><td><span class="lt">kelíesi</span></td></tr>
<tr><td><span class="lt">jìs, jì, jiẽ</span></td><td><span class="lt">mókosi</span></td><td><span class="lt">kẽliasi</span></td></tr>
<tr><td><span class="lt">mẽs</span></td><td><span class="lt">mókomės</span></td><td><span class="lt">kẽliamės</span></td></tr>
<tr><td><span class="lt">jū̃s</span></td><td><span class="lt">mókotės</span></td><td><span class="lt">kẽliatės</span></td></tr></table>
<p>Если перед глаголом есть <span class="lt">ne-</span> или приставка, -si- переходит в середину: <span class="lt">nesimókau</span> (не учусь), <span class="lt">užsiregistrúoti</span> (записаться).</p>`},
{id:'liepiamoji', t:'Liepiamóji nuosaka', ru:'Просьбы: «идите», «повторите»', html:`
<p>Вежливая просьба к «вы» — окончание <b>-kite</b>. Оно ставится к основе инфинитива без -ti:</p>
<table><tr><th>Инфинитив</th><th>Просьба</th></tr>
<tr><td><span class="lt">eĩti</span> — идти</td><td><span class="lt">eĩkite</span> — идите</td></tr>
<tr><td><span class="lt">láukti</span> — ждать</td><td><span class="lt">láukite</span> — подождите</td></tr>
<tr><td><span class="lt">pakartóti</span> — повторить</td><td><span class="lt">pakartókite</span> — повторите</td></tr>
<tr><td><span class="lt">rašýti</span> — писать</td><td><span class="lt">rašýkite</span> — пишите</td></tr>
<tr><td><span class="lt">užpìldyti</span> — заполнить</td><td><span class="lt">užpìldykite</span> — заполните</td></tr></table>
<p>Если основа кончается на -k, вторая k не пишется: <span class="lt">láuk-ti → láukite</span>.</p>
<p>К «ты» — короче, на <b>-k</b>: <span class="lt">eĩk</span> (иди), <span class="lt">ateĩk</span> (приходи).</p>`},
{id:'skaitvardziai', t:'Skaĩčiai ir liñksniai', ru:'Числа и падежи', html:`
<p>После числа существительное меняет форму — почти как в русском «один рубль, два рубля, пять рублей»:</p>
<table><tr><th>Число</th><th>Форма</th><th>Пример</th></tr>
<tr><td>1, 21, 31</td><td>ед. ч.</td><td><span class="lt">víenas eũras</span></td></tr>
<tr><td>2–9, 22…</td><td>мн. ч.</td><td><span class="lt">dù eũrai</span></td></tr>
<tr><td>10–20, 30…</td><td>«чего?»</td><td><span class="lt">dẽšimt eũrų</span></td></tr></table>
<p>Женский род: <span class="lt">vienà minùtė, dvì minùtės, peñkios minùtės, dẽšimt minùčių</span>.</p>`}
]
};
