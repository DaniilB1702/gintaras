/* Gintaras — учебный контент A1–A2.
   Ударения расставлены вручную по словарным нормам; перед широким использованием
   их стоит проверить у преподавателя. Знаки: ´ акут, ˜ циркумфлекс, ` краткий ударный.
   В ответах диалогов «*» — любое одно слово (имя). Регулярные выражения err
   проверяются по тексту без ударений, в нижнем регистре, с литовскими буквами и без них. */
window.CONTENT = {

chapters: [
  {t:'Kasdienýbė', ru:'Быт и знакомство', scenes:['kaimyne','kavine','parduotuve','turgus']},
  {t:'Sveikatà', ru:'Здоровье', scenes:['vaistine','registratura']},
  {t:'Kelionė̃', ru:'Поездки', scenes:['stotis']},
  {t:'Egzãminas', ru:'К экзамену: о себе', scenes:['apie']}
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

{id:'vaistine', t:'Vaistìnėje', ru:'Аптека: что болит', icon:'cross', who:'Vaistininkė', start:'a', steps:{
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
 d:{npc:'Ką̃ mė́gstate veĩkti laisvãlaikiu?', ru:'Что вы любите делать в свободное время?', task:'Скажите, что любите читать или гулять.', opts:[{say:['Mėgstù skaitýti.','Àš mėgstù skaitýti.'], next:'e'},{say:['Mėgstù vaikščióti.','Àš mėgstù vaikščióti.'], next:'e'}], note:'Mėgstù + инфинитив: mėgstù skaitýti — «люблю читать».', dis:['skaitaũ']},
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
  ['dienà','день'],['savãitė','неделя'],['mėnuõ','месяц'],['mẽtai','год'],['valandà','час']]},
 {id:'miestas', t:'Miẽstas', ru:'Город и транспорт', words:[
  ['miẽstas','город'],['gãtvė','улица'],['namaĩ','дом (жильё)'],['bùtas','квартира'],['kambarỹs','комната'],['parduotùvė','магазин'],['vaistìnė','аптека'],
  ['ligóninė','больница'],['stotìs','вокзал, станция'],['autobùsas','автобус'],['traukinỹs','поезд'],['bìlietas','билет'],
  ['į kaĩrę','налево'],['į dẽšinę','направо'],['tiẽsiai','прямо'],['čià','здесь'],['teñ','там'],['kur̃?','где? куда?']]},
 {id:'sveikata', t:'Sveikatà', ru:'Здоровье', words:[
  ['gýdytojas','врач'],['vaĩstai','лекарства'],['registratūrà','регистратура'],['galvà','голова'],['pil̃vas','живот'],['gerklė̃','горло'],
  ['dantìs','зуб'],['temperatūrà','температура'],['Mán skaũda gálvą','у меня болит голова'],['sergù','я болею'],['Pasveĩkite!','выздоравливайте!']]},
 {id:'as', t:'Apiẽ savè', ru:'О себе (к экзамену)', words:[
  ['dárbas','работа'],['dìrbti','работать'],['gyvénti','жить'],['kalbė́ti','говорить'],['lietùviškai','по-литовски'],['rùsiškai','по-русски'],
  ['mókytis','учиться'],['kursaĩ','курсы'],['laisvãlaikis','свободное время'],['mėgstù','я люблю (мне нравится)'],['skaitýti','читать'],
  ['vaikščióti','гулять'],['Lietuvà','Литва'],['Màno var̃das…','меня зовут…'],['Àš gyvenù Vìlniuje','я живу в Вильнюсе']]}
],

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
<tr><td>Šauksmininkas</td><td>обращение</td><td><span class="lt">Onà!</span></td><td>когда зовём человека</td></tr></table>`},
{id:'ivardziai', t:'Į̃vardžiai', ru:'Я, ты, он…', html:`
<table><tr><th>Литовский</th><th>Русский</th><th>Литовский</th><th>Русский</th></tr>
<tr><td><span class="lt">àš</span></td><td>я</td><td><span class="lt">mẽs</span></td><td>мы</td></tr>
<tr><td><span class="lt">tù</span></td><td>ты</td><td><span class="lt">jū̃s</span></td><td>вы</td></tr>
<tr><td><span class="lt">jìs</span> / <span class="lt">jì</span></td><td>он / она</td><td><span class="lt">jiẽ</span> / <span class="lt">jõs</span></td><td>они (м. / ж.)</td></tr></table>
<p>Как и в русском, к незнакомым взрослым обращаются на <span class="lt">jū̃s</span>.</p>`},
{id:'veiksmazodziai', t:'Veiksmãžodžiai', ru:'Глаголы: настоящее время', html:`
<p>Три типа спряжения, по окончанию 3-го лица. Плюс для изучающих: <b>форма «он/она/они» одна и та же</b>.</p>
<table><tr><th></th><th>-a: gyvénti</th><th>-i: turė́ti</th><th>-o: žinóti</th></tr>
<tr><td>àš</td><td><span class="lt">gyvenù</span></td><td><span class="lt">turiù</span></td><td><span class="lt">žinaũ</span></td></tr>
<tr><td>tù</td><td><span class="lt">gyvenì</span></td><td><span class="lt">turì</span></td><td><span class="lt">žinaĩ</span></td></tr>
<tr><td>jìs, jì, jiẽ</td><td><span class="lt">gyvẽna</span></td><td><span class="lt">tùri</span></td><td><span class="lt">žìno</span></td></tr>
<tr><td>mẽs</td><td><span class="lt">gyvẽname</span></td><td><span class="lt">tùrime</span></td><td><span class="lt">žìnome</span></td></tr>
<tr><td>jū̃s</td><td><span class="lt">gyvẽnate</span></td><td><span class="lt">tùrite</span></td><td><span class="lt">žìnote</span></td></tr></table>
<p>Глагол «быть»: <span class="lt">àš esù</span>, <span class="lt">tù esì</span>, <span class="lt">jìs yrà</span>, <span class="lt">mẽs ẽsame</span>, <span class="lt">jū̃s ẽsate</span>, <span class="lt">jiẽ yrà</span>. Часто его просто опускают.</p>`},
{id:'gimine', t:'Gìminė', ru:'Род: мужской и женский', html:`
<p>Среднего рода у существительных нет. Род почти всегда виден по окончанию.</p>
<table><tr><th>Мужской</th><th>Женский</th></tr>
<tr><td>-as: <span class="lt">výras</span>, <span class="lt">miẽstas</span></td><td>-a: <span class="lt">dúona</span>, <span class="lt">šeimà</span></td></tr>
<tr><td>-is, -ys: <span class="lt">brólis</span>, <span class="lt">obuolỹs</span></td><td>-ė: <span class="lt">gãtvė</span>, <span class="lt">vaistìnė</span></td></tr>
<tr><td>-us: <span class="lt">sūnùs</span>, <span class="lt">medùs</span></td><td>исключения: <span class="lt">sesuõ</span>, <span class="lt">duktė̃</span></td></tr></table>`},
{id:'man', t:'Mán patiñka', ru:'«Мне нравится», «у меня болит»', html:`
<p>Как и в русском, «кому?» стоит в дательном падеже:</p>
<p><span class="lt">Mán patiñka kavà.</span> — Мне нравится кофе.<br><span class="lt">Mán skaũda gálvą.</span> — У меня болит голова.<br><span class="lt">Mán reĩkia gýdytojo.</span> — Мне нужен врач.</p>
<p>После <span class="lt">reĩkia</span> (нужно) — родительный падеж: <span class="lt">gýdytojo</span>, <span class="lt">dúonos</span>.</p>`},
{id:'prielinksniai', t:'Prielìnksniai', ru:'Предлоги и падежи', html:`
<table><tr><th>Предлог</th><th>Падеж</th><th>Пример</th></tr>
<tr><td><span class="lt">sù</span> — с</td><td>творительный</td><td><span class="lt">sù píenu</span></td></tr>
<tr><td><span class="lt">bè</span> — без</td><td>родительный</td><td><span class="lt">bè píeno</span></td></tr>
<tr><td><span class="lt">į</span> — в (куда)</td><td>винительный</td><td><span class="lt">į Kaũną</span></td></tr>
<tr><td><span class="lt">ìš</span> — из</td><td>родительный</td><td><span class="lt">ìš parduotùvės</span></td></tr>
<tr><td><span class="lt">nuõ</span> — от, с</td><td>родительный</td><td><span class="lt">nuõ rýto</span></td></tr>
<tr><td><span class="lt">pas</span> — к (человеку)</td><td>винительный</td><td><span class="lt">pas gýdytoją</span></td></tr></table>
<p>«Где?» — без предлога, просто местный падеж: <span class="lt">Vìlniuje</span>, <span class="lt">parduotùvėje</span>.</p>`}
]
};
