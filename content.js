/* Gintaras — учебный контент A1–A2.
   Ударения расставлены вручную по словарным нормам; перед широким использованием
   их стоит проверить у преподавателя. Знаки: ´ акут, ˜ циркумфлекс, ` краткий ударный.
   В ответах диалогов «*» — любое одно слово (имя). Регулярные выражения err
   проверяются по тексту без ударений, в нижнем регистре, с литовскими буквами и без них. */
window.CONTENT = {

chapters: [
  {t:'Kasdienýbė', ru:'Быт и знакомство', lessons:['pradzia','kaimyne','g-ivardziai','kavine','parduotuve','g-veiksmazodziai','turgus']},
  {t:'Sveikatà', ru:'Здоровье', lessons:['g-linksniai','vaistine','registratura']},
  {t:'Kelionė̃', ru:'Поездки', lessons:['g-prielinksniai','stotis']},
  {t:'Laikaĩ ir daugiskaita', ru:'Прошлое, будущее, много', lessons:['g-daugiskaita','g-kiti','g-praeitis','g-ateitis']},
  {t:'Egzãminas', ru:'К экзамену: о себе', lessons:['apie']}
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
 {lt:'Mán ìrgi!', ru:'Мне тоже!', n:'mán — мне, ìrgi — тоже.'},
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
 {lt:'Dar̃ kažkõ?', ru:'Что-нибудь ещё?', u:1},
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
 {lt:'Mán skaũda gerklę̃.', ru:'У меня болит горло.'},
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
 {lt:'Mė́gstu vaikščióti.', ru:'Я люблю гулять.'},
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
]}
],

scenes: [
{id:'kaimyne', t:'Kaimýnė', ru:'Соседка: знакомство', icon:'home', who:'Onà', start:'a', steps:{
 a:{npc:'Labà dienà!', ru:'Добрый день!', task:'Поздоровайтесь в ответ.', opts:[{say:['Labà dienà!','Lãbas!','Sveikì!'], next:'b'}], dis:['Ãčiū','Ikì']},
 b:{npc:'Àš esù Onà, jū́sų kaimýnė. Kaĩp jū́sų var̃das?', ru:'Я Она, ваша соседка. Как вас зовут?', task:'Назовите своё имя.', opts:[{say:['Màno var̃das *.','Àš esù *.'], next:'c'},{say:['Màno var̃das yrà *.'], next:'c', note:'Верно. Но обычно говорят короче, без yrà: «Màno var̃das …».'}], err:[{re:/^a[sš] vardas/, tip:'«Моё имя» — màno var̃das (màno = мой).'}], dis:['Àš','esù']},
 c:{npc:'Malonù susipažìnti!', ru:'Приятно познакомиться!', task:'Ответьте: «Мне тоже!»', opts:[{say:['Mán ìrgi!','Mán ìrgi malonù!','Ìrgi malonù!'], next:'d'}], err:[{re:/^a[sš] irgi/, tip:'«Àš ìrgi» — это «я тоже». Здесь нужно «мне тоже»: mán ìrgi. Дательный падеж, как в русском «мне».'}], dis:['Àš']},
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
 b:{npc:'Prašaũ. Dar̃ kažkõ?', ru:'Пожалуйста. Что-нибудь ещё?', task:'Попросите ещё молоко.', opts:[{say:['Ir̃ píeno, prašaũ.','Píeno, prašaũ.','Dar̃ píeno, prašaũ.','Norė́čiau píeno.'], next:'c'}], err:[{re:/(^| )pienas( |$)/, tip:'Тоже родительный падеж: píenas → píeno («молока»).'}], dis:['píenas']},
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
 a:{npc:'Labà dienà! Kuõ galiù padė́ti?', ru:'Добрый день! Чем могу помочь?', task:'Скажите, что у вас болит голова.', opts:[{say:['Mán skaũda gálvą.','Skaũda gálvą.'], next:'b'}], err:[{re:/^a[sš] skauda/, tip:'Не «àš», а «mán» (мне): mán skaũda… — дословно «мне болит».'},{re:/galva( |$)/, tip:'Болит что? — винительный падеж: galvà → gálvą.'}], note:'Mán skaũda… — «у меня болит». Что? — винительный: gálvą (голову), gerklę̃ (горло), pil̃vą (живот).', dis:['galvà','Àš']},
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
 d:{npc:'Ką̃ mė́gstate veĩkti laisvãlaikiu?', ru:'Что вы любите делать в свободное время?', task:'Скажите, что любите читать или гулять.', opts:[{say:['Mė́gstu skaitýti.','Àš mė́gstu skaitýti.'], next:'e'},{say:['Mė́gstu vaikščióti.','Àš mė́gstu vaikščióti.'], next:'e'}], note:'Mė́gstu + инфинитив: mė́gstu skaitýti — «люблю читать».', dis:['skaitaũ']},
 e:{npc:'Kodė̃l mókotės lietùvių kalbõs?', ru:'Почему вы учите литовский язык?', task:'Скажите, что живёте в Литве или хотите говорить по-литовски.', opts:[{say:['Nes àš gyvenù Lietuvojè.','Àš gyvenù Lietuvojè.','Nes gyvenù Lietuvojè.'], next:'f'},{say:['Nóriu kalbė́ti lietùviškai.','Nes nóriu kalbė́ti lietùviškai.'], next:'f'}], err:[{re:/gyvenu lietuva/, tip:'Где? — местный падеж: Lietuvà → Lietuvojè («в Литве»).'}], dis:['Lietuvà']},
 f:{npc:'Labaĩ geraĩ! Ãčiū.', ru:'Очень хорошо! Спасибо.', task:'Поблагодарите.', opts:[{say:['Ãčiū!','Ãčiū jùms!','Ãčiū labaĩ!'], next:null}]}
}}
],

topics: [
 {id:'labas', t:'Pasisveĩkinimas', ru:'Приветствия и вежливость', words:[
  ['Lãbas','привет'],['Labà dienà','добрый день'],['Lãbas rýtas','доброе утро'],['Lãbas vãkaras','добрый вечер'],['Labãnakt','спокойной ночи'],
  ['Ãčiū','спасибо'],['Prašaũ','пожалуйста (прошу)'],['Atsiprašaũ','извините'],['Taĩp','да'],['Nè','нет'],
  ['Ikì pasimãtymo','до свидания'],['Vìso gẽro','всего доброго'],['Malonù susipažìnti','приятно познакомиться'],['Kaĩp sẽkasi?','как дела?'],
  ['Geraĩ','хорошо'],['Puikù','отлично'],['Nežinaũ','не знаю'],['Nesuprantù','не понимаю'],['Gãlite pakartóti?','можете повторить?'],['Lėčiaũ, prašaũ','медленнее, пожалуйста']]},
 {id:'seima', t:'Šeimà', ru:'Семья', words:[
  ['šeimà','семья'],['mamà','мама'],['tė̃tis','папа'],['mótina','мать'],['tė́vas','отец'],['tėvaĩ','родители'],
  ['sūnùs','сын'],['duktė̃','дочь'],['brólis','брат'],['sesuõ','сестра'],['výras','муж'],['žmonà','жена'],
  ['vaĩkas','ребёнок'],['vaikaĩ','дети'],['anū̃kas','внук'],['anū̃kė','внучка'],['senẽlis','дедушка'],['senẽlė','бабушка']]},
 {id:'maistas', t:'Maĩstas', ru:'Еда и напитки', words:[
  ['dúona','хлеб'],['píenas','молоко'],['kavà','кофе'],['arbatà','чай'],['vanduõ','вода'],['sùltys','сок'],
  ['sū́ris','сыр'],['svíestas','сливочное масло'],['mėsà','мясо'],['žuvìs','рыба'],['kiaušìnis','яйцо'],['obuolỹs','яблоко'],
  ['bùlvė','картофель'],['cùkrus','сахар'],['druskà','соль'],['sriubà','суп'],['pyrãgas','пирог']]},
 {id:'skaiciai', t:'Skaĩčiai', ru:'Числа', words:[
  ['víenas','один'],['dù','два'],['trỹs','три'],['keturì','четыре'],['penkì','пять'],['šešì','шесть'],['septynì','семь'],
  ['aštuonì','восемь'],['devynì','девять'],['dẽšimt','десять'],['vienúolika','одиннадцать'],['dvìdešimt','двадцать'],['šim̃tas','сто'],['tū́kstantis','тысяча'],['eũras','евро']]},
 {id:'laikas', t:'Laĩkas', ru:'Время и дни недели', words:[
  ['pirmãdienis','понедельник'],['antrãdienis','вторник'],['trečiãdienis','среда'],['ketvirtãdienis','четверг'],['penktãdienis','пятница'],
  ['šeštãdienis','суббота'],['sekmãdienis','воскресенье'],['šiañdien','сегодня'],['rytój','завтра'],['vãkar','вчера'],['dabar̃','сейчас'],
  ['dienà','день'],['saváitė','неделя'],['mėnuõ','месяц'],['mẽtai','год'],['valandà','час']]},
 {id:'miestas', t:'Miẽstas', ru:'Город и транспорт', words:[
  ['miẽstas','город'],['gãtvė','улица'],['namaĩ','дом (жильё)'],['bùtas','квартира'],['kambarỹs','комната'],['parduotùvė','магазин'],['váistinė','аптека'],
  ['ligóninė','больница'],['stotìs','вокзал, станция'],['autobùsas','автобус'],['traukinỹs','поезд'],['bìlietas','билет'],
  ['į kaĩrę','налево'],['į dẽšinę','направо'],['tiẽsiai','прямо'],['čià','здесь'],['teñ','там'],['kur̃?','где? куда?']]},
 {id:'sveikata', t:'Sveikatà', ru:'Здоровье', words:[
  ['gýdytojas','врач'],['vaĩstai','лекарства'],['registratūrà','регистратура'],['galvà','голова'],['pil̃vas','живот'],['gerklė̃','горло'],
  ['dantìs','зуб'],['temperatūrà','температура'],['Mán skaũda gálvą','у меня болит голова'],['sergù','я болею'],['Pasveĩkite!','выздоравливайте!']]},
 {id:'as', t:'Apiẽ savè', ru:'О себе (к экзамену)', words:[
  ['dárbas','работа'],['dìrbti','работать'],['gyvénti','жить'],['kalbė́ti','говорить'],['lietùviškai','по-литовски'],['rùsiškai','по-русски'],
  ['mókytis','учиться'],['kursaĩ','курсы'],['laisvãlaikis','свободное время'],['mė́gstu','я люблю (мне нравится)'],['skaitýti','читать'],
  ['vaikščióti','гулять'],['Lietuvà','Литва'],['Màno var̃das…','меня зовут…'],['Àš gyvenù Vìlniuje','я живу в Вильнюсе']]}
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
{"lt": "duktė̃", "ru": "дочь", "t": "особое", "g": "f", "sg": ["duktė̃", "dukter̃s", "dùkteriai", "dùkterį", "dukterimì", "dukteryjè"], "pl": ["dùkterys", "dukterų̃", "dukterìms", "dùkteris", "dukterimìs", "dukterysè"]}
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
{"lt": "mylė́ti", "ru": "любить (людей)", "pres": ["mýliu", "mýli", "mýli", "mýlime", "mýlite"], "past": ["mylė́jau", "mylė́jai", "mylė́jo", "mylė́jome", "mylė́jote"], "fut": ["mylė́siu", "mylė́si", "mylė̃s", "mylė́sime", "mylė́site"]}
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
<p>«Где?» — без предлога, просто местный падеж: <span class="lt">Vìlniuje</span>, <span class="lt">parduotùvėje</span>.</p>`}
]
};
