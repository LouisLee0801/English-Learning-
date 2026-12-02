// 西班牙文第 1–4 週補充：每課 1 個文法點＋換字練習、3 題聽力理解
// W1–2 西班牙（es-ES）：理解題用中文；W3–4 墨西哥（es-MX）：理解題用西文
// grammar.examples: [西文, 中文]；grammar.drills: [中文提示, 西文答案]
// quiz: [問題, [選項], 正確選項索引]

export default {
  // ───────── Week 1 · Madrid a la española ─────────
  w1d1: {
    grammar: {
      title: 'poder＋原形動詞：¿Puedo…?（我可以…嗎？）',
      pattern: '¿Puedo／¿Puedes／¿Podemos ＋ 原形動詞 ...?',
      explain:
        'poder（可以、能夠）後面直接接原形動詞，第二個動詞不用變化，也不用加像英文 to 的字。poder 是 o→ue 的變化動詞：puedo、puedes、puede、podemos、podéis、pueden（只有 nosotros、vosotros 不變）。請別人幫忙就說 ¿Me puedes…?；本課的 cuando puedas（你方便的時候）也是同一個動詞。',
      examples: [
        ['¿Puedo sentarme fuera?', '我可以坐外面嗎？'],
        ['¿Puedo pagar con tarjeta?', '可以刷卡嗎？'],
        ['¿Me puedes poner un vaso de agua?', '可以給我一杯水嗎？'],
      ],
      drills: [
        ['（換地點）我可以坐這裡嗎？', '¿Puedo sentarme aquí?'],
        ['（換付款方式）可以付現金嗎？', '¿Puedo pagar en efectivo?'],
        ['（換主詞：我們）我們可以坐外面嗎？', '¿Podemos sentarnos fuera?'],
        ['（換動詞 ver）我可以看一下菜單嗎？', '¿Puedo ver la carta?'],
        ['（請對方做事：你）可以給我一杯牛奶咖啡嗎？', '¿Me puedes poner un café con leche?'],
        ['（換成否定）我不能喝咖啡。', 'No puedo tomar café.'],
      ],
    },
    quiz: [
      ['你點的吐司是哪一種？', ['半片的番茄吐司', '整片的番茄吐司', '整片的火腿吐司', '半片的奶油果醬吐司'], 1],
      ['服務生說再加什麼，全部就算 4.50 歐元？', ['一杯現榨柳橙汁', '一個可頌', '一杯 cortado', '一份火腿'], 0],
      ['為什麼最後是 5 歐元，而不是 4.50 歐元？', ['因為多點了一杯柳橙汁', '因為刷卡要加手續費', '因為坐戶外座位會貴一點', '因為要另外付小費'], 2],
    ],
  },

  w1d2: {
    grammar: {
      title: '間接受詞代名詞 me／te／nos／os：Ponme…、¿Qué os pongo?',
      pattern: 'me（給我）／te（給你）／nos（給我們）／os（給你們）＋ 動詞；肯定命令式則黏在後面：Ponme、Ponnos',
      explain:
        '「給我、給你們」的人在西文是放在動詞前面的小代名詞：¿Qué os pongo?（我給你們上什麼？）、¿Qué nos recomiendas?（你推薦我們什麼？）。遇到肯定命令式，代名詞要黏在動詞後面：Ponme una caña、Ponnos dos cañas。Y a mí（那我要…）是省略動詞的接話說法，a mí 用來強調「我」。os 只有西班牙在用，到了墨西哥會變成 les：¿Qué les traigo?',
      examples: [
        ['Ponme una caña, por favor.', '給我一杯生啤，麻煩你。'],
        ['¿Qué nos recomiendas?', '你推薦我們什麼？'],
        ['¿Os pongo medias?', '幫你們改成半份？'],
      ],
      drills: [
        ['（換成「我們」）給我們兩杯生啤，麻煩你。', 'Ponnos dos cañas, por favor.'],
        ['（換成「我」）你推薦我什麼？', '¿Qué me recomiendas?'],
        ['（換飲料）給我一杯紅酒，麻煩你。', 'Ponme un vino tinto, por favor.'],
        ['（跟在別人後面點）那我要一杯水。', 'Y a mí, un agua, por favor.'],
        ['（服務生問「你」一個人）要給你上什麼？', '¿Qué te pongo?'],
        ['（換動詞 traer）可以給我們菜單嗎？', '¿Nos traes la carta?'],
      ],
    },
    quiz: [
      ['Lucía 點了什麼飲料？', ['一杯生啤', '桑格莉亞（sangría）', '一杯白酒', '夏日紅酒（tinto de verano）'], 3],
      ['服務生為什麼建議改成半份？', ['因為整份的份量很大', '因為可樂餅快賣完了', '因為點半份才會送小菜', '因為廚房快打烊了'], 0],
      ['最後這一輪是誰請客？', ['Lucía', '你', '店家招待', '兩個人各付各的'], 1],
    ],
  },

  w1d3: {
    grammar: {
      title: '疑問詞：qué、cuál、quién、a qué hora、dónde',
      pattern: '（介系詞）＋ 疑問詞（要寫重音符號）＋ 動詞 ...?',
      explain:
        '疑問詞一律寫重音符號：qué、cuál、quién、dónde、cuándo、cuánto。介系詞要放在句首，不能像英文一樣丟到句尾：¿A nombre de quién?（用誰的名字？）、¿En qué puedo ayudarle?。qué 和 cuál 都是「什麼」：後面直接接名詞用 qué（¿Qué habitación?），在 es 前面、從幾個選項裡問「哪一個」用 cuál（¿Cuál es la contraseña?）。',
      examples: [
        ['¿A qué hora es el desayuno?', '早餐是幾點？'],
        ['¿Cuál es la contraseña del wifi?', 'Wi-Fi 密碼是什麼？'],
        ['¿A nombre de quién?', '用誰的名字訂的？'],
      ],
      drills: [
        ['（換主題）幾點要退房？', '¿A qué hora es la salida?'],
        ['（換成 dónde）電梯在哪裡？', '¿Dónde está el ascensor?'],
        ['（換名詞）房間號碼是幾號？', '¿Cuál es el número de la habitación?'],
        ['（換成 cuánto）一晚多少錢？', '¿Cuánto cuesta la noche?'],
        ['（介系詞放句首）餐廳在幾樓？', '¿En qué planta está el restaurante?'],
        ['（換成 quién，介系詞放句首）這是誰的行李箱？', '¿De quién es esta maleta?'],
      ],
    },
    quiz: [
      ['你向櫃台提出什麼要求？', ['想要看得到街景的房間', '想要提早入住', '想要安靜一點的房間', '想要高樓層的房間'], 2],
      ['早餐是什麼時候、在哪裡？', ['七點到十點，在三樓', '七點到十點半，在地面那層', '八點到十點半，在中庭', '七點半到十點，在房間裡'], 1],
      ['退房那天，你的行李可以怎麼處理？', ['放在飯店的行李寄放處', '留在房間裡到傍晚', '只能自己帶著出門', '要另外付費寄放在車站'], 0],
    ],
  },

  w1d4: {
    grammar: {
      title: 'tú 的肯定命令式：Coge…、Cambia…',
      pattern: '規則動詞：tú 的現在式去掉字尾 -s（coges → coge、cambias → cambia）',
      explain:
        '對用 tú 稱呼的人下指示、指路，命令式最簡單的做法是把 tú 的現在式去掉 -s：coges → coge、tomas → toma、sigues → sigue。在地人指路也常直接用現在式，聽起來更隨和：Allí cambias a la azul。少數常用動詞是不規則的：ve（去）、ven（來）、pon（放）、sal（出去）。到了墨西哥，搭車請改用 toma，不要說 coge。',
      examples: [
        ['Coge la verde, la L3, hasta Diagonal.', '搭綠線 L3 到 Diagonal 站。'],
        ['Allí cambias a la azul, la L5.', '在那裡換藍線 L5。'],
        ['Ven a la plaza de Gaudí.', '來高第廣場吧。'],
      ],
      drills: [
        ['（換路線）搭紅線到 Universitat 站。', 'Coge la roja hasta Universitat.'],
        ['（換動詞 cambiar）在 Diagonal 換藍線。', 'Cambia a la azul en Diagonal.'],
        ['（換交通工具）搭 24 號公車。', 'Coge el autobús 24.'],
        ['（換動詞 seguir）一直往前走。', 'Sigue todo recto.'],
        ['（換成墨西哥說法）搭地鐵到市中心。', 'Toma el metro hasta el centro.'],
        ['（不規則 venir）快來聖家堂！', '¡Ven a la Sagrada Familia!'],
      ],
    },
    quiz: [
      ['阿姨建議你買哪一種票？', ['單程票', '機場專用票', '一日券', '可以搭十趟的 T-casual'], 3],
      ['去聖家堂要怎麼搭？', ['搭藍線 L5 到 Diagonal，再換綠線 L3', '搭綠線 L3 到 Diagonal，再換藍線 L5', '直接搭綠線 L3 到聖家堂', '搭綠線 L3 到 Diagonal，再走路過去'], 1],
      ['Javi 說他在哪裡等你？', ['地鐵站出口', '聖家堂的售票處', '高第廣場的水池旁邊', 'Diagonal 站的月台上'], 2],
    ],
  },

  w1d5: {
    grammar: {
      title: '冠詞與名詞陰陽性：el／la／los／las、un／una',
      pattern: '定冠詞 el（陽）／la（陰）／los／las ＋ 名詞；不定冠詞 un（陽）／una（陰）＋ 名詞',
      explain:
        '西文名詞分陰陽性：-o 結尾大多是陽性（el flan），-a 結尾大多是陰性（la cuenta），其他結尾要連冠詞一起背（el postre、la merluza）。從菜單上點「那道菜」用定冠詞：De primero, las lentejas；要「一個、一份」用不定冠詞：un flan、una jarra de agua。常見例外：el menú、el día 是陽性；agua 是陰性，但因為重音落在開頭的 a，單數要說 el agua。',
      examples: [
        ['De primero, las lentejas, por favor.', '前菜我要燉扁豆，麻煩你。'],
        ['El entrecot, al punto.', '牛排，五分熟。'],
        ['Un flan y la cuenta, por favor.', '一個布丁，然後麻煩結帳。'],
      ],
      drills: [
        ['（換前菜，陰性）前菜我要湯。', 'De primero, la sopa.'],
        ['（換主菜，陽性）主菜我要雞肉。', 'De segundo, el pollo.'],
        ['（換成複數）前菜我要可樂餅。', 'De primero, las croquetas.'],
        ['（換甜點，陽性）一個冰淇淋，然後麻煩結帳。', 'Un helado y la cuenta, por favor.'],
        ['（換成陰性）一瓶紅酒，麻煩你。', 'Una botella de tinto, por favor.'],
        ['（陽性的 el menú）今日套餐多少錢？', '¿Cuánto cuesta el menú del día?'],
      ],
    },
    quiz: [
      ['你點的主菜和熟度是？', ['煎鱈魚', '牛排，三分熟', '牛排，全熟', '牛排，五分熟'], 3],
      ['除了套餐的菜，你還跟服務生要了什麼？', ['一壺水', '一瓶氣泡水', '一籃麵包', '另外一瓶紅酒'], 0],
      ['最後怎麼付帳？', ['Javi 請客', '你請客', '兩個人各付一半', '各付各點的'], 2],
    ],
  },

  // ───────── Week 2 · La vida social ─────────
  w2d1: {
    grammar: {
      title: '-ar 規則動詞現在式（含 vosotros）：trabajo、trabajáis',
      pattern: 'trabaj- ＋ -o／-as／-a／-amos／-áis／-an',
      explain:
        '-ar 規則動詞去掉 -ar，再依人稱加字尾：yo trabajo、tú trabajas、él／ella／usted trabaja、nosotros trabajamos、vosotros trabajáis、ellos／ustedes trabajan。字尾已經說明是誰，所以主詞常常省略。vosotros（你們）只在西班牙用，-áis 的 á 一定要寫重音；在墨西哥和拉丁美洲，對一群人一律用 ustedes：¿Trabajan mucho en Taiwán?',
      examples: [
        ['Trabajo en una tecnológica.', '我在一家科技公司上班。'],
        ['¿Trabajáis mucho en Taiwán?', '你們在台灣都工作很多嗎？'],
        ['Nuria y yo trabajamos juntos.', 'Nuria 跟我是同事。'],
      ],
      drills: [
        ['（換主詞：我們）我們在一家科技公司上班。', 'Trabajamos en una tecnológica.'],
        ['（換主詞：她）Nuria 在巴塞隆納上班。', 'Nuria trabaja en Barcelona.'],
        ['（換動詞 hablar）你們會說英文嗎？', '¿Habláis inglés?'],
        ['（換動詞 estudiar）你們在學中文嗎？', '¿Estudiáis chino?'],
        ['（換動詞 viajar）我常常出差。', 'Viajo mucho por trabajo.'],
        ['（換成墨西哥的 ustedes）你們在台灣都工作很多嗎？', '¿Trabajan mucho en Taiwán?'],
      ],
    },
    quiz: [
      ['你今天去了哪裡？', ['聖家堂', '奎爾公園', 'La Boqueria 市場', '太陽廣場'], 1],
      ['Javi 和 Nuria 是怎麼認識的？', ['大學同學', '在健身房認識的', '透過 Lucía 認識的', '他們是同事'], 3],
      ['Nuria 邀你明天做什麼？', ['一起去喝 vermut', '一起去奎爾公園', '到她家吃晚餐', '一起去看足球'], 0],
    ],
  },

  w2d2: {
    grammar: {
      title: '感嘆句：¡Qué ＋ 形容詞／名詞!',
      pattern: '¡Qué ＋ 形容詞／副詞!；¡Qué ＋ 名詞（＋ 動詞）!',
      explain:
        'qué 放在感嘆句開頭，就是中文的「好…喔、真…」，qué 要寫重音，前後要有 ¡ 和 !。後面可以接形容詞（¡Qué rico!）、副詞（¡Qué bien!），也可以接名詞（¡Qué calor!、¡Qué buena pinta tiene!）。形容詞要跟所說的東西陰陽性、單複數一致：¡Qué rica la tortilla!、¡Qué ricas las croquetas!',
      examples: [
        ['¡Qué buena pinta tiene todo!', '每樣看起來都好好吃！'],
        ['¡Madre mía, qué rico!', '我的天，太好吃了！'],
        ['¡Qué bien!', '太好了！'],
      ],
      drills: [
        ['（換形容詞）好便宜喔！', '¡Qué barato!'],
        ['（陰性名詞 tortilla）這個烘蛋好好吃！', '¡Qué rica esta tortilla!'],
        ['（接名詞）好熱喔！', '¡Qué calor!'],
        ['（接名詞）好多人喔！', '¡Qué cantidad de gente!'],
        ['（換成複數）這些可樂餅看起來好好吃！', '¡Qué buena pinta tienen estas croquetas!'],
        ['（換形容詞）這起司好香喔！', '¡Qué bien huele este queso!'],
      ],
    },
    quiz: [
      ['你為什麼要問「¿Quién es el último?」？', ['想知道最後一份火腿被誰買走', '攤位前看不出隊伍，要知道自己排在誰後面', '想找這個攤位的老闆', '想知道市場幾點關門'], 1],
      ['你買了多少伊比利火腿？', ['兩百五十公克', '半公斤', '一百公克', '一整隻火腿'], 2],
      ['老闆切起司時，你要他怎麼調整？為什麼？', ['多一點，因為要帶回台灣', '少一點，因為太貴了', '多一點，因為 Lucía 很愛吃', '少一點，因為只是當點心吃'], 3],
    ],
  },

  w2d3: {
    grammar: {
      title: '直接受詞代名詞 lo／la／los／las：Me los llevo',
      pattern: 'lo／la／los／las ＋ 變化後的動詞；原形動詞、肯定命令式則黏在後面（pruébatelos）',
      explain:
        '已經提過的東西，第二次就用代名詞代替，不必重複名詞。代名詞的陰陽性、單複數跟著東西走：los mocasines → los、la camiseta → la，並放在變化後的動詞前面：¿Los tenéis en un cuarenta?、Me los llevo。原形動詞和肯定命令式則把代名詞黏在後面：Pruébatelos（你試穿看看），這時常要補重音符號。',
      examples: [
        ['¿Los tenéis en un cuarenta?', '這雙有 40 號的嗎？'],
        ['Pruébatelos, a ver qué tal.', '穿穿看吧。'],
        ['Vale, me los llevo.', '好，我買了。'],
      ],
      drills: [
        ['（換商品：la camiseta）這件 T 恤有 M 號的嗎？', '¿La tenéis en talla M?'],
        ['（換商品：el bolso）這個包包我買了。', 'Me lo llevo.'],
        ['（換商品：las zapatillas）這雙運動鞋有黑色的嗎？', '¿Las tenéis en negro?'],
        ['（換商品：la chaqueta）這件外套我買了。', 'Me la llevo.'],
        ['（命令式：la falda）你試穿看看這件裙子吧。', 'Pruébatela.'],
        ['（換成墨西哥的 ustedes）這雙有 40 號的嗎？', '¿Los tienen en un cuarenta?'],
      ],
    },
    quiz: [
      ['你一開始試穿的 40 號，穿起來怎麼樣？', ['有點大', '有點小', '剛剛好', '顏色不適合'], 0],
      ['Lucía 覺得這雙鞋怎麼樣？', ['很適合你，但太貴了', '很適合你，皮質好又值得', '樣式有點老氣', '建議你換別的顏色'], 1],
      ['到了機場，退稅要怎麼做？', ['登機後找空服員辦理', '回台灣再上網申請', '託運行李之前，先到 DIVA 機器掃條碼', '託運行李之後，到海關櫃台蓋章'], 2],
    ],
  },

  w2d4: {
    grammar: {
      title: 'ser vs. estar（基礎）：Es sevillano／Está buenísimo',
      pattern: 'ser ＋ 本質、身分、來源；estar ＋ 狀態、感受、位置',
      explain:
        '兩個都是「是」，但分工不同：ser 講不會輕易改變的本質、身分、來源（Es muy sevillano、Soy de Taiwán）；estar 講當下的狀態、味道、感覺和位置（¡Está buenísimo!、Estoy llena、Estás en tu casa）。稱讚眼前的菜要用 estar，因為說的是「這一盤此刻的味道」；說 Es bueno 反而像在評論這道菜本身是不是好東西。',
      examples: [
        ['Este plato es muy sevillano.', '這道菜很有塞維亞特色。'],
        ['¡Está buenísimo!', '超好吃！'],
        ['¡Estoy llen{{o|a}}!', '我好飽！'],
      ],
      drills: [
        ['（身分，ser）Carmen 是 Lucía 的媽媽。', 'Carmen es la madre de Lucía.'],
        ['（來源，ser）我是台灣人。', 'Soy {{taiwanés|taiwanesa}}.'],
        ['（特色，ser）塞維亞好美。', 'Sevilla es preciosa.'],
        ['（狀態，estar）我好累。', 'Estoy {{cansado|cansada}}.'],
        ['（味道，estar，陰性）這個烘蛋超好吃！', '¡La tortilla está buenísima!'],
        ['（位置，estar）Lucía 在廚房。', 'Lucía está en la cocina.'],
      ],
    },
    quiz: [
      ['你帶了什麼伴手禮給 Carmen？', ['烏龍茶', '紅酒', '台灣啤酒', '鳳梨酥'], 3],
      ['馬鈴薯烘蛋要不要加洋蔥？你的看法是？', ['要加，因為比較濕潤', '不要加，因為比較香', '加不加都好吃', '要加起司才好吃'], 0],
      ['Lucía 最後提醒你什麼？', ['甜點非常甜，要有心理準備', '他們家的飯後閒聊會持續好幾個小時', '明天一早要搭 AVE', '吃完要幫忙洗碗'], 1],
    ],
  },

  w2d5: {
    grammar: {
      title: '現在完成式（pretérito perfecto）：¡Me ha encantado!',
      pattern: 'haber 現在式（he／has／ha／hemos／habéis／han）＋ 過去分詞（-ar → -ado；-er／-ir → -ido）',
      explain:
        '西班牙人講「今天、這週、剛剛」發生、跟現在還有關係的事，習慣用現在完成式：¿Qué te ha parecido?（剛剛的表演你覺得如何？）、¡Me ha encantado!。過去分詞固定不變，常見的不規則形有 hecho（hacer）、visto（ver）、puesto（poner）、dicho（decir）。墨西哥和大部分拉丁美洲在同樣情境多用簡單過去式：¿Qué te pareció? ¡Me encantó!（第 3 週會學）。',
      examples: [
        ['¿Qué te ha parecido?', '你覺得怎麼樣？'],
        ['¡Me ha encantado!', '我超喜歡！'],
        ['Se me ha puesto la piel de gallina.', '我起雞皮疙瘩了。'],
      ],
      drills: [
        ['（換動詞 gustar）我很喜歡（剛剛的表演）。', 'Me ha gustado mucho.'],
        ['（換成問句：你）你喜歡嗎？（剛剛的表演）', '¿Te ha gustado?'],
        ['（換動詞 ver，不規則）我今天看了一場佛朗明哥表演。', 'Hoy he visto un espectáculo de flamenco.'],
        ['（換主詞：我們）我們今天吃得很好。', 'Hoy hemos comido muy bien.'],
        ['（換主詞：吉他手）連吉他手都笑了。', 'Hasta el guitarrista se ha reído.'],
        ['（換成墨西哥說法）我超喜歡！', '¡Me encantó!'],
      ],
    },
    quiz: [
      ['你們買到的是什麼票？', ['第一排，含晚餐', '中間的位子，不含飲料', '最後一排，30 歐元含一杯飲料', '站票，20 歐元'], 2],
      ['看表演時可以錄影嗎？', ['整場都可以，只是不能開閃光燈', '完全不行', '只有中場休息時可以', '只有最後一支舞可以'], 3],
      ['你們約好下次怎麼見面？', ['換 Lucía 來台灣，你請客', '你明年再來塞維亞', '下次在馬德里見', '一起去墨西哥旅行'], 0],
    ],
  },

  // ───────── Week 3 · Rumbo a Monterrey（es-MX）─────────
  w3d1: {
    grammar: {
      title: '簡單過去式（pretérito indefinido）：¿Cómo le fue? Hice escala…',
      pattern: '-ar：-é／-aste／-ó／-amos／-aron；常用不規則：fui／fue（ser、ir）、hice（hacer）、me di cuenta（darse cuenta）',
      explain:
        '講「已經結束」的事用簡單過去式：Hice escala en Los Ángeles、El vuelo fue largo。在墨西哥，連「今天、剛剛」的事也用它：Ya me di cuenta（我已經感覺到了）、¿Cómo le fue en el vuelo?；同樣的話西班牙人多半用現在完成式：¿Qué tal ha ido el vuelo? Ha sido largo。ser 和 ir 的簡單過去式長得一模一樣（fue），要靠上下文分辨。',
      examples: [
        ['¿Cómo le fue en el vuelo?', '飛行還順利嗎？'],
        ['Fue largo. Hice escala en Los Ángeles.', '飛很久。我在洛杉磯轉機。'],
        ['Ya me di cuenta.', '我已經感覺到了。'],
      ],
      drills: [
        ['（換地點）我在達拉斯轉機。', 'Hice escala en Dallas.'],
        ['（換成 tú）你飛行還順利嗎？', '¿Cómo te fue en el vuelo?'],
        ['（換事件，對 usted）會開得怎麼樣？', '¿Cómo le fue en la junta?'],
        ['（換形容詞）飛行很平穩。', 'El vuelo fue muy tranquilo.'],
        ['（規則 -ar 動詞 llegar）我昨晚到的。', 'Llegué anoche.'],
        ['（換成西班牙說法）今天的飛行很長。', 'El vuelo ha sido largo.'],
      ],
    },
    quiz: [
      ['¿Dónde hizo escala {name}?', ['En Ciudad de México', 'En Los Ángeles', 'En Houston', 'En Tokio'], 1],
      ['¿Qué le pide {name} a Don Chuy en el carro?', ['Que maneje más despacio', 'Que ponga música', 'Que le suba al aire acondicionado', 'Que pare a comprar agua'], 2],
      [
        '¿Qué quedan de hacer para mañana?',
        ['Don Chuy pasa por {name} a las siete para ir a la planta', '{name} va a agarrar un Uber a las siete', 'Don Chuy lleva a {name} al aeropuerto a las siete', 'Van a desayunar juntos en el lobby a las siete'],
        0,
      ],
    ],
  },

  w3d2: {
    grammar: {
      title: 'usted vs. tú：usted 用第三人稱',
      pattern: 'usted ＋ 第三人稱單數（coordina、se va a quedar）；tú ＋ 第二人稱（coordinas、te vas a quedar）',
      explain:
        'usted（您）意思是「你」，動詞卻用「他／她」的第三人稱，受詞代名詞也跟著變：conocerlo／conocerla（認識您）、dígame（請跟我說）。墨西哥職場第一次見面一律用 usted，通常等較資深的一方說 Háblame de tú 才切換。注意：客戶說 Dígame Mariana 只是請你叫她名字，動詞還是要用 usted；西班牙職場用 tú 比墨西哥更早、更普遍。',
      examples: [
        ['Qué gusto conocerlo en persona.', '真高興見到您本人。'],
        ['Diego me platicó que usted coordina el proyecto.', 'Diego 跟我說過，專案是由您負責協調的。'],
        ['¿Cuánto tiempo se va a quedar por acá?', '您會在這邊待多久？'],
      ],
      drills: [
        ['（對象換成女性，usted）真高興見到您本人。', 'Qué gusto conocerla en persona.'],
        ['（換成 tú）你會在這邊待多久？', '¿Cuánto tiempo te vas a quedar por acá?'],
        ['（換動詞，usted）您在哪個部門工作？', '¿En qué área trabaja usted?'],
        ['（換成 tú）你在哪個部門工作？', '¿En qué área trabajas?'],
        ['（usted 的命令式）請叫我 {name} 就好。', 'Dígame {name}, por favor.'],
        ['（tú 的命令式）跟我用 tú 說話就好。', 'Háblame de tú.'],
      ],
    },
    quiz: [
      ['¿Quién es Mariana Torres?', ['La gerente de planta', 'La asistente de Diego', 'La directora de operaciones del cliente', 'La gerente de cadena de suministro del cliente'], 3],
      ['¿Cuánto tiempo se va a quedar {name} en Monterrey?', ['Una semana', 'Dos semanas', 'Un mes', 'Tres días'], 1],
      ['Al final, ¿a quién le habla de tú {name}?', ['A Diego', 'A Mariana', 'A los dos', 'A nadie'], 0],
    ],
  },

  w3d3: {
    grammar: {
      title: '天氣與狀況：hace／hay／está',
      pattern: 'hace ＋ 名詞（calor、frío、sol）；hay ＋ 名詞（tráfico、nubes）；está ＋ 形容詞（nublado）',
      explain:
        '西文說天氣是「（天氣）做出熱」：Hace calor、Hace mucho frío。calor 是名詞，所以加強語氣要用 mucho，不是 muy。看得到、數得出的東西用 hay：Hay mucho tráfico；描述天空的樣子用 está＋形容詞：Está nublado。墨西哥說天氣常用 el clima（¿Cómo está el clima?），西班牙則說 el tiempo（¿Qué tiempo hace?）。',
      examples: [
        ['¡Uf, qué calor hace hoy!', '呼，今天好熱！'],
        ['En Taipéi hace calor, pero no tanto.', '台北也熱，但沒這麼誇張。'],
        ['Dice que hay mucho tráfico.', '他說很塞。'],
      ],
      drills: [
        ['（換成冷）今天好冷！', '¡Qué frío hace hoy!'],
        ['（加強語氣，用 mucho）蒙特雷八月非常熱。', 'En Monterrey hace mucho calor en agosto.'],
        ['（換成 hay）今天早上很塞。', 'Hoy en la mañana hay mucho tráfico.'],
        ['（換成 está）今天是陰天。', 'Hoy está nublado.'],
        ['（換成下雨 llover）台北常下雨，但沒那麼熱。', 'En Taipéi llueve mucho, pero no hace tanto calor.'],
        ['（問天氣，墨西哥說法）台北的天氣怎麼樣？', '¿Cómo está el clima en Taipéi?'],
      ],
    },
    quiz: [
      ['¿Por qué llega tarde el licenciado Fernández?', ['Porque estaba en otra junta', 'Porque hay mucho tráfico', 'Porque se perdió en la planta', 'Porque fue a ver un partido'], 1],
      ['¿A qué equipo le va Mariana?', ['A Tigres', 'Al América', 'A Rayados', 'A ninguno'], 2],
      ['¿Qué propone el licenciado sobre el cabrito?', ['Llevarlos a comer un día de estos', 'Mandarles una lista de restaurantes', 'Pedir cabrito para la junta', 'Que lo prueben en el hotel'], 0],
    ],
  },

  w3d4: {
    grammar: {
      title: '間接受詞 le／les：Le mando…、Márcale',
      pattern: 'le（給您／他／她）、les（給您們／他們）＋ 動詞；肯定命令式黏在後面：márcale',
      explain:
        'le 可以指「您（usted）」，也可以指「他／她」，所以 Le mando la ubicación 可能是「傳給您」或「傳給她」，要看上下文；對多人用 les。墨西哥人很愛在命令式後面加 -le，有時沒有實際的指涉，只是讓語氣更親切：márcale（打給她）、pásale（請進）、ándale（快點、好啦）。同樣的意思西班牙人會說 llámala、pasa。',
      examples: [
        ['Le escribí, pero me dijo: «Ahorita le contesto».', '我傳訊息給她了，可是她說：「我等一下回您。」'],
        ['Le mando la ubicación por WhatsApp.', '我用 WhatsApp 傳位置給您。'],
        ['Sí, márcale.', '對，打給她。'],
      ],
      drills: [
        ['（換內容）我寄會議邀請給您。', 'Le mando la invitación por correo.'],
        ['（換成多人 les）我用 WhatsApp 傳位置給各位。', 'Les mando la ubicación por WhatsApp.'],
        ['（換動詞 marcar）我晚點打給您。', 'Le marco al rato.'],
        ['（換成過去式）我昨天打給他了。', 'Le marqué ayer.'],
        ['（命令式＋le）打給 Mariana 吧！', '¡Márcale a Mariana!'],
        ['（換成西班牙說法）打給她吧！', '¡Llámala!'],
      ],
    },
    quiz: [
      ['Según Diego, ¿qué puede significar «ahorita»?', ['Siempre «en cinco minutos»', 'En cinco minutos, en la tarde… o nunca', 'Solo «mañana»', '«Ahora mismo», sin excepción'], 1],
      [
        '¿Cuándo y dónde va a ser la junta?',
        ['El viernes temprano, en la planta de Apodaca', 'El jueves a las diez, en la planta de Apodaca', 'El viernes a las diez, en San Pedro', 'El jueves a las diez, en las oficinas del cliente en San Pedro'],
        3,
      ],
      [
        '¿Cómo van a confirmar la junta?',
        ['Mariana manda la ubicación por WhatsApp y {name} manda la invitación por correo', 'Diego le marca al licenciado', 'Mariana manda la invitación por correo', '{name} le manda un audio al licenciado'],
        0,
      ],
    ],
  },

  w3d5: {
    grammar: {
      title: 'se ＋ 第三人稱：¿Cómo se come?、Se oye rico',
      pattern: 'se ＋ 動詞第三人稱（一般人怎麼做）；se ve／se oye ＋ 形容詞（看起來／聽起來）',
      explain:
        '想問「這個一般怎麼吃、怎麼做」，不必說「你」或「我們」，直接用 se＋第三人稱：¿Cómo se come?、Aquí se come con tortillas de harina。墨西哥人誇食物很愛用 se ve／se oye：¡Se ve muy rico!（看起來好好吃）、¡Se oye muy rico!（聽起來好好吃）。西班牙人比較常說 ¡Qué buena pinta!（看起來好好吃）。',
      examples: [
        ['¿Cómo se come? ¿Con tortillas?', '這要怎麼吃？配餅皮嗎？'],
        ['¡Se oye muy rico!', '聽起來好好吃！'],
        ['Aquí en el norte se come con tortillas de harina.', '在北部這裡，都配麵粉餅皮吃。'],
      ],
      drills: [
        ['（換動詞 decir）這個西文怎麼說？', '¿Cómo se dice esto en español?'],
        ['（換成 se ve）看起來好好吃！', '¡Se ve muy rico!'],
        ['（換動詞 pedir）這個要怎麼點？', '¿Cómo se pide?'],
        ['（換地點）在台灣是用筷子吃。', 'En Taiwán se come con palillos.'],
        ['（問可不可以）這裡可以刷卡嗎？', '¿Se puede pagar con tarjeta?'],
        ['（換形容詞）聽起來很有趣！', '¡Se oye muy interesante!'],
      ],
    },
    quiz: [
      ['¿Qué pide {name} de tomar?', ['Una cerveza', 'Una limonada mineral', 'Un agua de horchata', 'Un tequila'], 1],
      ['Según Mariana, ¿con qué se come el cabrito en el norte?', ['Con tortillas de maíz y arroz', 'En sopa, con verduras', 'Con tortillas de harina y frijoles charros', 'Con pan y ensalada'], 2],
      [
        '¿Quién paga la comida y por qué?',
        ['{name}, porque es su primera vez en Monterrey', 'Mariana, porque ella organizó la comida', 'Pagan entre los tres', 'El licenciado, porque {name} es su {{invitado|invitada}}'],
        3,
      ],
    ],
  },

  // ───────── Week 4 · En la junta（es-MX）─────────
  w4d1: {
    grammar: {
      title: 'parecer（gustar 型動詞）：¿Les parece bien?',
      pattern: 'me／te／le／les ＋ parece(n) ＋ 形容詞；¿Qué le(s) parece ...? ／ ¿Qué le(s) parece si ...?',
      explain:
        'parecer 跟 gustar 一樣是「倒過來」的動詞：被評論的東西是主詞，覺得的人用 me／te／le／les 表示。所以「您覺得好嗎？」是 ¿Le parece bien?，「各位覺得好嗎？」是 ¿Les parece bien?，回答 Me parece perfecto；被評論的東西是複數時，動詞也要變複數：Me parecen bien las fechas。開會時用它徵詢共識，比直接問 ¿Está bien? 客氣得多。',
      examples: [
        ['Lo vemos al final. ¿Les parece bien?', '我們放到最後討論，各位覺得好嗎？'],
        ['Me parece perfecto.', '我覺得很好。'],
        ['¿Qué le parece la propuesta?', '您覺得這個提案如何？'],
      ],
      drills: [
        ['（換對象：一位 usted）您覺得這樣好嗎？', '¿Le parece bien?'],
        ['（換對象：tú）你覺得好嗎？', '¿Te parece bien?'],
        ['（換形容詞）我覺得很合理。', 'Me parece muy razonable.'],
        ['（主詞換成複數）我覺得這些日期都可以。', 'Me parecen bien las fechas.'],
        ['（問意見，usted）您覺得這份簡報怎麼樣？', '¿Qué le parece la presentación?'],
        ['（提議，ustedes）如果我們週四開始，各位覺得如何？', '¿Qué les parece si empezamos el jueves?'],
      ],
    },
    quiz: [
      ['¿De qué hablaba el licenciado antes de empezar?', ['Del partido que ganó Tigres', 'Del tráfico en San Pedro', 'Del calor en Monterrey', 'De su viaje a Taiwán'], 0],
      [
        '¿Qué punto quiere agregar el licenciado y cuándo lo van a ver?',
        ['Los costos, al principio', 'Los proveedores locales, al final', 'La calidad, después de la presentación', 'Los tiempos de entrega, en otra junta'],
        1,
      ],
      ['¿Quién va a hacer la minuta y cuándo la va a mandar?', ['Mariana, mañana', 'Diego, después de su presentación', '{name}, hoy en la tarde', 'El licenciado, el viernes'], 2],
    ],
  },

  w4d2: {
    grammar: {
      title: '現在進行式 estar ＋ 現在分詞：Estamos trabajando…',
      pattern: 'estar 現在式 ＋ 現在分詞（-ar → -ando；-er／-ir → -iendo）',
      explain:
        '強調「此刻、這段期間正在進行」的事，用 estar＋現在分詞：Ya estamos trabajando con ellos（我們已經在跟他們一起改善）。報告進度時特別好用，讓客戶感覺「事情正在處理中」。西文的進行式只用在真的正在發生的事，不能像英文一樣表示未來的安排：「我明天出差」要說 Viajo mañana，不說 Estoy viajando mañana。',
      examples: [
        ['¿Y qué está afectando el rendimiento?', '是什麼在影響良率？'],
        ['Ya estamos trabajando con ellos.', '我們已經在跟他們一起改善了。'],
        ['Estamos revisando el cien por ciento de las piezas.', '我們正在全檢所有零件。'],
      ],
      drills: [
        ['（換動詞 revisar）我們正在檢討交期。', 'Estamos revisando los tiempos de entrega.'],
        ['（換主詞：供應商）供應商正在改善品質。', 'El proveedor está mejorando la calidad.'],
        ['（換動詞 hablar）我正在跟物流公司談。', 'Estoy hablando con la empresa de logística.'],
        ['（-ir 動詞 subir）運費正在上漲。', 'El flete está subiendo.'],
        ['（-er 動詞 hacer）我們正在做新的報價。', 'Estamos haciendo una nueva cotización.'],
        ['（換成問句）是什麼在影響成本？', '¿Qué está afectando el costo?'],
      ],
    },
    quiz: [
      ['¿Cómo cambiaron los tiempos de entrega desde enero?', ['Subieron de cinco a ocho semanas', 'Bajaron de cinco a cuatro semanas', 'No cambiaron', 'Bajaron de ocho a cinco semanas'], 3],
      ['¿Qué está afectando el rendimiento de la línea?', ['Un proveedor local de conectores', 'La falta de personal', 'Una máquina vieja', 'El costo del flete'], 0],
      ['¿Qué le pide Mariana a {name} al final?', ['Bajar el precio un dos por ciento', 'Mandar el desglose de costos por correo', 'Visitar al proveedor de conectores', 'Repetir la presentación'], 1],
    ],
  },

  w4d3: {
    grammar: {
      title: '禮貌條件式：podríamos／podría',
      pattern: 'poder 條件式：podría、podrías、podría、podríamos、podrían ＋ 原形動詞',
      explain:
        '條件式的字尾 -ía 讓語氣變成「或許可以…」：談判時說 podríamos 比 podemos 更有彈性、留有退路，例如 Podríamos ofrecer un dos por ciento。問對方能做到多少也一樣：¿Cuánto podrían bajar?。同樣的禮貌語氣還有 Me gustaría…（我想…）和 ¿Me podría…?（您可以…嗎？），西班牙和墨西哥都通用。',
      examples: [
        ['Podríamos ofrecer un dos por ciento.', '我們可以給 2%。'],
        ['¿Y cuánto podrían bajar?', '那你們能降多少？'],
        ['Con un volumen mayor, podríamos llegar al tres por ciento.', '如果量更大，我們可以做到 3%。'],
      ],
      drills: [
        ['（換內容）我們可以提供免運費。', 'Podríamos ofrecer el envío gratis.'],
        ['（換條件）如果預付款，我們可以做到 4%。', 'Con pago anticipado, podríamos llegar al cuatro por ciento.'],
        ['（換動詞 empezar）我們可以九月開始。', 'Podríamos empezar en septiembre.'],
        ['（換主詞：ustedes）你們可以提早交貨嗎？', '¿Podrían entregar antes?'],
        ['（對 usted）您可以把報價寄給我嗎？', '¿Me podría mandar la cotización?'],
        ['（換成 gustar）我想確認一下交期。', 'Me gustaría confirmar el tiempo de entrega.'],
      ],
    },
    quiz: [
      ['¿Qué descuento pide el licenciado al principio?', ['Un dos por ciento', 'Un tres por ciento', 'Un cinco por ciento', 'Un diez por ciento'], 2],
      ['¿Con qué condición puede {name} llegar al tres por ciento?', ['Con pago anticipado', 'Con un contrato de dos años', 'Con un tiempo de entrega más largo', 'Con un volumen mayor'], 3],
      [
        '¿En qué quedan al final?',
        ['Tres por ciento menos y entregas en cuatro semanas desde septiembre', 'Cinco por ciento menos y entregas en cuatro semanas desde ya', 'Dos por ciento menos y entregas en cinco semanas', 'No llegan a ningún acuerdo'],
        0,
      ],
    ],
  },

  w4d4: {
    grammar: {
      title: '用現在式說確定的下一步：Les mandamos… el viernes',
      pattern: '現在式 ＋ 時間（el viernes、la próxima semana、a más tardar el miércoles）',
      explain:
        '會議收尾講「誰、何時、做什麼」，西文最常直接用現在式加時間，聽起來是已經說定的承諾：Les mandamos la cotización el viernes、Les aviso el miércoles。這比 ir a＋原形（Vamos a mandar…）更篤定，也比未來式（mandaremos）更口語。給期限要用 a más tardar（最晚）加上具體日期，千萬別用 ahorita。',
      examples: [
        ['Nosotros les mandamos la nueva cotización el viernes.', '我們週五把新的報價寄給你們。'],
        ['Les aviso por WhatsApp y por correo.', '我會用 WhatsApp 和 email 通知各位。'],
        ['Diego confirma las cuatro semanas con los proveedores.', 'Diego 跟供應商確認四週交期。'],
      ],
      drills: [
        ['（換時間）我們週一把報價寄給你們。', 'Les mandamos la cotización el lunes.'],
        ['（換主詞：Mariana）Mariana 下週確認訂單量。', 'Mariana confirma el volumen la próxima semana.'],
        ['（換期限）我最晚週三通知您。', 'Le aviso a más tardar el miércoles.'],
        ['（換內容，墨西哥說法）我今天下午把會議記錄寄給各位。', 'Les mando la minuta hoy en la tarde.'],
        ['（換成西班牙說法）我今天下午把會議記錄寄給各位。', 'Les mando el acta esta tarde.'],
        ['（問期限）你們什麼時候要？', '¿Para cuándo lo necesitan?'],
      ],
    },
    quiz: [
      ['¿Qué van a mandar {name} y su equipo el viernes?', ['La minuta de la junta', 'La nueva cotización', 'Unas fechas para la visita', 'El volumen del pedido'], 1],
      ['¿Para cuándo van a tener la respuesta sobre las cuatro semanas?', ['El viernes', 'La próxima semana', 'Ahorita', 'A más tardar el miércoles'], 3],
      ['¿Qué va a hacer Mariana en la tarde?', ['Confirmar el volumen del pedido', 'Mandar la minuta por correo', 'Mandar unas fechas por WhatsApp para la visita a la planta', 'Marcarle a Diego'], 2],
    ],
  },

  w4d5: {
    grammar: {
      title: '代名動詞：irse、servirse、sentirse、pasársela',
      pattern: 'me／te／se／nos ＋ 動詞（肯定命令式黏在後面：sírvete）',
      explain:
        '有些動詞帶上 me／te／se 之後，意思會改變或更口語：ir（去）→ irse（離開）、servir（上菜）→ servirse（自己拿）、sentir（感覺到）→ sentirse（覺得自己…）。代名詞跟著主詞變：Ya mero te vas、Me sentí como en casa；肯定命令式則黏在後面：Sírvete salsa。墨西哥的 pasársela bien（過得愉快）帶兩個代名詞：Me la pasé increíble；西班牙人會說 Lo he pasado genial。',
      examples: [
        ['Ya mero te vas, ¿verdad?', '你快要回去了對吧？'],
        ['Me la pasé increíble.', '我過得超棒的。'],
        ['De verdad, me sentí como en casa.', '真的，感覺就像在家一樣。'],
      ],
      drills: [
        ['（換主詞：我）我明天就要走了。', 'Me voy mañana.'],
        ['（換成問句，usted）您這兩週過得怎麼樣？', '¿Cómo se la pasó estas dos semanas?'],
        ['（換主詞：我們）我們過得很愉快。', 'Nos la pasamos muy bien.'],
        ['（命令式，換東西）自己拿瓶啤酒吧。', 'Sírvete una cheve.'],
        ['（sentirse，換形容詞）我覺得很開心。', 'Me siento muy {{contento|contenta}}.'],
        ['（換成西班牙說法）我過得超棒的。', 'Lo he pasado genial.'],
      ],
    },
    quiz: [
      ['¿Qué le lleva {name} a Diego?', ['Unos pastelitos de piña de Taiwán', 'Unas cervezas', 'Una botella de tequila', 'Un té de Taiwán'], 0],
      ['¿Quién hizo la salsa?', ['Diego', 'La esposa de Diego', 'Don Chuy', 'La mamá de Diego'], 1],
      ['¿A qué hora pasa Don Chuy por {name} mañana, y para qué?', ['A las siete, para ir a la planta', 'A las cinco, para ir a la junta', 'A las cinco, para ir al aeropuerto', 'A las diez, para desayunar'], 2],
    ],
  },
};
