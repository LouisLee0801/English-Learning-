// 第 1–4 週補充：每堂 1 個文法點＋3 題理解題
// grammar: { title, pattern, explain, examples: [外文, 中文][], drills: [中文提示, 外文答案][] }
// quiz:    [問題, [選項…], 正確索引]（第 1–2 週中文，第 3–4 週法文）
// 文法進程：Je peux… → un/une → 形容詞陰陽性 → 命令式 → moi/toi → 口語問句 → 部分冠詞 → le/la/les
//          → passé composé (avoir) → 比較級 → 代動詞 → passé composé (être) → 禮貌條件式 → 所有格
//          → il faut → on → 近未來式 → 否定 → 間接受詞代名詞 → manquer à

export default {
  w1d1: {
    grammar: {
      title: '用 Je peux … ? 客氣地提出請求',
      pattern: 'Je peux + 動詞原形 … ?',
      explain: 'pouvoir（可以、能夠）後面直接接動詞原形，問句只要語調上揚就好，不用倒裝。Je peux avoir … ? 是點東西最安全的說法，比 Je veux（我要）客氣得多；直接說 Je veux un café，在法國聽起來像小孩在討東西。peux 的 x 不發音，念 [pø]。',
      examples: [
        ['Je peux m’installer en terrasse ?', '我可以坐露天座嗎？'],
        ['Je peux avoir un verre d’eau ?', '可以給我一杯水嗎？'],
        ['Je peux payer par carte ?', '可以刷卡嗎？'],
      ],
      drills: [
        ['（換成「菜單」la carte）可以給我菜單嗎？', 'Je peux avoir la carte ?'],
        ['（換成「室內」en salle）我可以坐室內嗎？', 'Je peux m’installer en salle ?'],
        ['（換成「付現金」en espèces）我可以付現金嗎？', 'Je peux payer en espèces ?'],
        ['（換動詞：commander 點餐）我可以點餐了嗎？', 'Je peux commander ?'],
        ['（換動詞：réserver 訂位）我可以訂一張桌子嗎？', 'Je peux réserver une table ?'],
        ['（加上 s’il vous plaît）可以給我帳單嗎，麻煩您？', 'Je peux avoir l’addition, s’il vous plaît ?'],
      ],
    },
    quiz: [
      ['你一開始想坐在哪裡？', ['吧台', '室內', '露天座'], 2],
      ['你點了什麼？', ['一杯小杯牛奶咖啡和一個可頌', '一杯大杯牛奶咖啡和一份奶油果醬長棍', '一杯濃縮咖啡和一份奶油果醬長棍', '一杯大杯牛奶咖啡和一杯柳橙汁'], 1],
      ['結帳時一共多少錢？可以怎麼付？', ['9.50 歐元，可以刷卡感應付款', '9.50 歐元，只收現金', '5.90 歐元，可以刷卡感應付款', '19.50 歐元，只能刷卡'], 0],
    ],
  },

  w1d2: {
    grammar: {
      title: '不定冠詞 un／une 與名詞複數',
      pattern: 'un + 陽性名詞／une + 陰性名詞；deux, trois… + 名詞-s',
      explain: '法文每個名詞都有陰陽性，「一個」要跟著變：un croissant（陽性）、une baguette（陰性）。陰陽性大多沒有規則，背單字時連 un／une 一起背最有效。兩個以上直接用數字，名詞加 -s，但 s 不發音，deux croissants 聽起來跟單數一樣，要靠前面的數字聽出數量。',
      examples: [
        ['Une tradition, s’il vous plaît.', '一根傳統長棍，麻煩您。'],
        ['Deux croissants et un pain au chocolat.', '兩個可頌和一個巧克力麵包。'],
        ['Un pain aux raisins, ça vous va ?', '換一個葡萄乾捲可以嗎？'],
      ],
      drills: [
        ['（換成 baguette，陰性）一根長棍，麻煩您。', 'Une baguette, s’il vous plaît.'],
        ['（換數量：三個）三個可頌，麻煩您。', 'Trois croissants, s’il vous plaît.'],
        ['（換成 éclair，陽性）一個閃電泡芙，麻煩您。', 'Un éclair, s’il vous plaît.'],
        ['（換成 tarte aux pommes，陰性）一個蘋果塔，麻煩您。', 'Une tarte aux pommes, s’il vous plaît.'],
        ['（換數量：四個）四個巧克力麵包，麻煩您。', 'Quatre pains au chocolat, s’il vous plaît.'],
        ['（兩樣一起點）兩根傳統長棍和一個可頌。', 'Deux traditions et un croissant.'],
      ],
    },
    quiz: [
      ['你要的傳統長棍是什麼烤色？', ['不要太焦的', '烤深一點的', '店員推薦的一般烤色'], 1],
      ['為什麼你最後拿到的是葡萄乾捲？', ['店員說葡萄乾捲比較新鮮', '你臨時改變主意', '巧克力麵包已經賣完了', '巧克力麵包比較貴'], 2],
      ['你付了 10 歐元，店員找你多少錢？', ['4.10 歐元', '5.90 歐元', '1.40 歐元'], 0],
    ],
  },

  w1d3: {
    grammar: {
      title: '形容詞的陰陽性：être + 形容詞',
      pattern: '主詞 + être + 形容詞（陰性多加 -e，複數再加 -s）',
      explain: '形容詞要跟它描述的名詞同性別、同單複數：chambre 是陰性，所以說 Ma chambre est bruyante。形容「自己」時看你本人的性別：男生寫 désolé、女生寫 désolée。很多形容詞加了 -e 念起來不變，但像 bruyant／bruyante、compris／comprise，陰性的最後一個子音要念出來。',
      examples: [
        ['Ma chambre est très bruyante.', '我的房間很吵。'],
        ['Le petit-déjeuner est compris ?', '有含早餐嗎？'],
        ['{{Désolé|Désolée}}, il y a un petit problème.', '不好意思，有個小問題。'],
      ],
      drills: [
        ['（換成 le lit 床，陽性；petit 小）床很小。', 'Le lit est très petit.'],
        ['（換成 l’eau 水，陰性；froid 冷）水是冷的。', 'L’eau est froide.'],
        ['（換成 la taxe de séjour 城市觀光稅，陰性）有含城市觀光稅嗎？', 'La taxe de séjour est comprise ?'],
        ['（換成 la salle de bains 浴室，陰性；petit 小）浴室有點小。', 'La salle de bains est un peu petite.'],
        ['（calme 安靜，陰陽同形）這間房間很安靜。', 'La chambre est très calme.'],
        ['（形容自己；fatigué 累）我很累。', 'Je suis très {{fatigué|fatiguée}}.'],
      ],
    },
    quiz: [
      ['你的訂房內容是什麼？', ['單人房，住三晚', '雙人房，住三晚', '單人房，住六晚', '雙人房，住六晚'], 3],
      ['早餐在哪裡、幾點供應？', ['一樓，7 點到 10 點', '地下室，7 點到 10 點半', '地下室，6 點半到 10 點'], 1],
      ['櫃台怎麼解決你的房間問題？', ['給你一副耳塞', '幫你換一間面向中庭的房間', '幫你換到更高的樓層', '退你一晚的房錢'], 1],
    ],
  },

  w1d4: {
    grammar: {
      title: '命令式（vous）：指路與給指示',
      pattern: '動詞的 vous 形，拿掉主詞 vous：Prenez… / Changez à… / Suivez…',
      explain: '命令式就是把 vous 的現在式拿掉主詞：vous prenez → Prenez la ligne 1。對陌生人、服務人員一律用 vous 形，聽起來是「請您…」，不是在命令人。問路時聽懂 prenez（搭）、changez（轉車）、descendez（下車）、suivez（跟著）、allez（走）這幾個字就夠用了。',
      examples: [
        ['Prenez la ligne 1 direction La Défense.', '搭 1 號線往 La Défense 方向。'],
        ['Changez à Concorde.', '在 Concorde 轉車。'],
        ['Suivez les panneaux de la 12.', '跟著 12 號線的指標走。'],
      ],
      drills: [
        ['（換成 4 號線往 Porte de Clignancourt）搭 4 號線往 Porte de Clignancourt 方向。', 'Prenez la ligne 4 direction Porte de Clignancourt.'],
        ['（換轉乘站：Châtelet）在 Châtelet 轉車。', 'Changez à Châtelet.'],
        ['（換動詞：descendre 下車）在 Abbesses 下車。', 'Descendez à Abbesses.'],
        ['（換動詞：aller 走）直走。', 'Allez tout droit.'],
        ['（換動詞：tourner 轉彎）右轉。', 'Tournez à droite.'],
        ['（換成 l’ascenseur 電梯）搭電梯。', 'Prenez l’ascenseur.'],
      ],
    },
    quiz: [
      ['你在服務櫃台買了什麼？', ['一張 Navigo Easy 卡，儲值 10 張票', '一張 Navigo Easy 卡，儲值 1 張票', '十張紙本車票', '一張 Navigo 月票'], 0],
      ['去蒙馬特要在哪一站轉車？', ['Abbesses', 'Concorde', 'La Défense'], 1],
      ['站務員為什麼建議你在 Abbesses 搭電梯？', ['因為手扶梯壞了', '因為出口很遠', '因為樓梯很多階'], 2],
    ],
  },

  w1d5: {
    grammar: {
      title: '重讀代名詞 moi／toi：Pareil pour moi、C’est moi qui…',
      pattern: 'pour／avec／et／c’est + moi, toi, lui, elle, nous, vous',
      explain: 'je、tu 只能放在動詞前面當主詞；單獨出現、放在介系詞後面，或要強調「是我」的時候，要換成 moi、toi。所以說 Pareil pour moi（我也一樣）、C’est pour moi（我來付），不能說 pour je。C’est moi qui … 用來強調「是我來…」，後面的動詞要跟著人稱變：C’est moi qui t’invite／C’est toi qui invites。',
      examples: [
        ['Pareil pour moi, mais saignante.', '我也一樣，但要三分熟。'],
        ['Ce soir, c’est moi qui t’invite.', '今晚我請客。'],
        ['La prochaine fois, c’est pour moi.', '下次換我請。'],
      ],
      drills: [
        ['（換成「你」；動詞跟著變成 invites）下次換你請！', 'La prochaine fois, c’est toi qui invites !'],
        ['（介系詞 avec 和…一起）你要跟我一起來嗎？', 'Tu viens avec moi ?'],
        ['（把問題丟回去）我很好，那你呢？', 'Très bien, et toi ?'],
        ['（換成「他」lui）他也一樣。', 'Pareil pour lui.'],
        ['（換成 vous，對客戶）今晚我請您。', 'Ce soir, c’est moi qui vous invite.'],
        ['（換成「她」elle）她的要五分熟，麻煩您。', 'Pour elle, à point, s’il vous plaît.'],
      ],
    },
    quiz: [
      ['你點的主菜和熟度是？', ['肋眼牛排配薯條，三分熟', '肋眼牛排配薯條，五分熟', '烤雞配薯條，全熟', '肋眼牛排配沙拉，五分熟'], 1],
      ['Camille 除了點主菜，還跟服務生要了什麼？', ['一壺免費的自來水', '一瓶氣泡水', '一杯紅酒'], 0],
      ['最後誰付錢？', ['你請客，下次換 Camille', '兩個人各付各的', 'Camille 請客，下次換你請'], 2],
    ],
  },

  w2d1: {
    grammar: {
      title: '口語疑問句：疑問詞放句尾',
      pattern: 'Tu + 動詞 + 疑問詞 ?（d’où／quoi／où／quand／combien de temps）',
      explain: '課本教的 Que fais-tu ? 要倒裝，但朋友之間幾乎沒人這樣說。口語最自然的是「直述句＋疑問詞放句尾」，語調上揚：Tu viens d’où ?、Tu fais quoi ?。注意 que 放到句尾要變成 quoi。對客戶或長輩改用 Vous faites quoi ? 或更正式的 Qu’est-ce que vous faites ?。',
      examples: [
        ['Tu viens d’où ?', '你是哪裡人？'],
        ['Tu fais quoi dans la vie ?', '你是做什麼工作的？'],
        ['Tu restes combien de temps à Paris ?', '你會在巴黎待多久？'],
      ],
      drills: [
        ['（換動詞：habiter 住）你住哪裡？', 'Tu habites où ?'],
        ['（換動詞：travailler 工作）你在哪裡工作？', 'Tu travailles où ?'],
        ['（換時間：ce week-end 這個週末）你這個週末要做什麼？', 'Tu fais quoi ce week-end ?'],
        ['（換疑問詞：quand 什麼時候；rentrer 回去）你什麼時候回台灣？', 'Tu rentres quand à Taïwan ?'],
        ['（換疑問詞：comment 怎麼）你怎麼去公司？', 'Tu vas comment au bureau ?'],
        ['（換成 vous，對長輩）您是哪裡人？', 'Vous venez d’où ?'],
      ],
    },
    quiz: [
      ['Hugo 是哪裡人？', ['波爾多人', '巴黎人', '里昂人'], 0],
      ['你什麼時候到巴黎的？會待多久？', ['一個月前到，待三個禮拜', '一個禮拜前到，待三個月', '昨天剛到，待三個月', '一個禮拜前到，待六個月'], 1],
      ['大家乾杯喝的是什麼？由誰挑選？', ['Camille 挑的香檳', '你挑的波爾多紅酒', 'Hugo 挑的波爾多紅酒'], 2],
    ],
  },

  w2d2: {
    grammar: {
      title: '部分冠詞 du／de la：買「一些」',
      pattern: 'du + 陽性／de la + 陰性／de l’ + 母音開頭（不可數的「一些」）',
      explain: '買「一些、一塊」數不清的東西要用部分冠詞：du comté（從大輪切下一塊）、de la crème、de l’huile。如果是一整個、可以數的，就用 un／une：un camembert（一整個）。中文、英文常省略冠詞（I’d like cheese），法文不行。否定句裡 du／de la 都變成 de：Je ne prends pas de comté。',
      examples: [
        ['Je voudrais du comté, s’il vous plaît.', '我想買一些康堤起司。'],
        ['Il me faudrait aussi un camembert.', '我還需要一個卡門貝爾起司。'],
        ['Vous avez de la tomme de Savoie ?', '你們有薩瓦多姆起司嗎？'],
      ],
      drills: [
        ['（換成 le brie，陽性）我想買一些布里起司。', 'Je voudrais du brie, s’il vous plaît.'],
        ['（換成 la crème fraîche，陰性）我想買一些法式酸奶油。', 'Je voudrais de la crème fraîche, s’il vous plaît.'],
        ['（換成 l’huile d’olive，母音開頭）我想買一些橄欖油。', 'Je voudrais de l’huile d’olive, s’il vous plaît.'],
        ['（換成 le jambon，陽性）我想買一些火腿。', 'Je voudrais du jambon, s’il vous plaît.'],
        ['（換成一整個：un chèvre 山羊起司）我還需要一個山羊起司。', 'Il me faudrait aussi un chèvre.'],
        ['（改成否定，du 變 de）今天我不買康堤。', 'Je ne prends pas de comté aujourd’hui.'],
      ],
    },
    quiz: [
      ['兩種康堤起司有什麼不同？', ['18 個月的比較濃，30 個月的比較溫和', '18 個月的比較溫和，30 個月的比較濃', '18 個月的比較便宜，30 個月的比較貴'], 1],
      ['你最後買了多少康堤？', ['大約 200 公克', '大約 100 公克', '大約 300 公克', '一整塊'], 0],
      ['你說上次買的卡門貝爾怎麼了？', ['太臭了', '太鹹了', '太硬了', '放到壞掉了'], 2],
    ],
  },

  w2d3: {
    grammar: {
      title: '直接受詞代名詞 le／la／les',
      pattern: '主詞 + le／la／l’／les + 動詞（有兩個動詞時放在原形動詞前）',
      explain: '已經提過的東西，第二次就用 le（陽性）、la（陰性）、les（複數）代替，碰到母音縮成 l’。最大的不同是位置：中文、英文說「我買它／I’ll take it」，法文要放在動詞前面：Je la prends。la veste 是陰性所以用 la；如果是 le pantalon，就說 Je le prends。',
      examples: [
        ['Vous l’avez en S ?', '這件有 S 嗎？'],
        ['Elle vous va très bien. — Alors je la prends !', '您穿很好看。——那我就買了！'],
        ['Je vous l’apporte.', '我拿給您。'],
      ],
      drills: [
        ['（換成 le pantalon 褲子，陽性）這件褲子我買了。', 'Je le prends.'],
        ['（換成 les chaussures 鞋子，複數）這雙鞋我買了。', 'Je les prends.'],
        ['（換尺寸：M）這件有 M 嗎？', 'Vous l’avez en M ?'],
        ['（換顏色：en noir 黑色）這件有黑色的嗎？', 'Vous l’avez en noir ?'],
        ['（兩個動詞：pouvoir + essayer 試穿）我可以試穿它嗎？', 'Je peux l’essayer ?'],
        ['（換成 la carte 卡片，陰性）卡片在這裡。', 'La voilà.'],
      ],
    },
    quiz: [
      ['你為什麼想買這件外套？', ['巴黎天氣變冷了', '下個月有重要的客戶會議', '要參加朋友的婚禮', '店裡正在打折'], 1],
      ['你一般穿 M 號，試穿起來怎麼樣？', ['有點大，換成 S', '有點小，換成 L', '剛剛好，直接買了'], 0],
      ['店員說到了機場要怎麼辦退稅？', ['在登機門前找海關蓋章', '回台灣後把退稅單寄回來', '託運行李前，到 PABLO 機器掃描退稅單', '不用到機場，在店裡直接退現金'], 2],
    ],
  },

  w2d4: {
    grammar: {
      title: '複合過去式（passé composé）：avoir + 過去分詞',
      pattern: 'avoir 現在式（j’ai／tu as／il a／on a…）+ 過去分詞（-er → -é）',
      explain: '說「已經做了、做過」的事，大部分動詞用 avoir + 過去分詞，相當於中文的「了／過」。-er 動詞的過去分詞最好認：manger → mangé、rêver → rêvé，念起來跟原形一樣是 [e]。不規則的要個別背：faire → fait、boire → bu、choisir → choisi。',
      examples: [
        ['C’est toi qui l’as fait ?', '這是你做的嗎？'],
        ['J’ai déjà très bien mangé.', '我已經吃得很飽了。'],
        ['J’ai toujours rêvé d’y aller.', '我一直很想去那裡。'],
      ],
      drills: [
        ['（換動詞：préparer 準備）這是你準備的嗎？', 'C’est toi qui l’as préparé ?'],
        ['（換主詞：on 我們）我們吃得很好。', 'On a très bien mangé.'],
        ['（換動詞：goûter 嚐）我嚐過紅酒燉牛肉了。', 'J’ai goûté le bœuf bourguignon.'],
        ['（換主詞：Hugo；choisir → choisi）Hugo 選了酒。', 'Hugo a choisi le vin.'],
        ['（換動詞：boire → bu）我喝了一杯波爾多。', 'J’ai bu un verre de bordeaux.'],
        ['（換主詞：Camille；faire → fait）Camille 做了一個塔。', 'Camille a fait une tarte.'],
      ],
    },
    quiz: [
      ['你帶了什麼伴手禮？', ['台灣烏龍茶', '鳳梨酥', '一瓶紅酒', '太陽餅'], 1],
      ['Camille 做的紅酒燉牛肉是誰的食譜？', ['她奶奶的', '她媽媽的', 'Hugo 的', '食譜書上的'], 0],
      ['Hugo 邀你下週末做什麼？', ['一起去諾曼第海邊', '再來他們家吃起司', '一起去逛巴士底市集', '一起回波爾多看他爸媽、喝好酒'], 3],
    ],
  },

  w2d5: {
    grammar: {
      title: '比較級：plus／moins／aussi … que',
      pattern: 'plus／moins／aussi + 形容詞（+ que + 比較對象）',
      explain: '比較兩樣東西時，在形容詞前面加 plus（更…）、moins（比較不…）或 aussi（一樣…），比較的對象放在 que 後面；上下文很清楚時 que 可以省略，品酒時直接說 Celui-ci est plus rond。形容詞照樣要配合陰陽性。最常見的例外：bon 的比較級是 meilleur，不能說 plus bon。',
      examples: [
        ['Celui-ci est plus rond, plus souple.', '這支比較圓潤、比較柔順。'],
        ['Le 2015 est moins tannique que le 2022.', '2015 年的單寧比 2022 年的少。'],
        ['Ce vin est meilleur que l’autre.', '這支酒比另一支好喝。'],
      ],
      drills: [
        ['（換形容詞：fruité 果香）這支比較有果香。', 'Celui-ci est plus fruité.'],
        ['（換成 moins；tannique 澀）這支比較不澀。', 'Celui-ci est moins tannique.'],
        ['（加上比較對象 que）2015 年的比 2022 年的圓潤。', 'Le 2015 est plus rond que le 2022.'],
        ['（換成 aussi）這支跟那支一樣柔順。', 'Celui-ci est aussi souple que celui-là.'],
        ['（bon 的比較級）這支比較好喝。', 'Celui-ci est meilleur.'],
        ['（陰性名詞 la cuvée 這款酒；rond → ronde）這款酒比較圓潤。', 'Cette cuvée est plus ronde.'],
      ],
    },
    quiz: [
      ['在 2022 年的酒裡，你聞到了什麼？', ['草莓和香草', '櫻桃和一點木頭味', '黑醋栗和皮革', '花香和蜂蜜'], 1],
      ['酒莊主人說 2022 年的酒為什麼還有點澀？', ['因為還沒醒酒', '因為用了太多橡木桶', '因為它還年輕', '因為那年天氣太熱'], 2],
      ['你最後決定怎麼做？', ['買兩瓶 2015 年的', '買兩瓶 2022 年的', '兩個年份各買一瓶', '什麼都沒買'], 0],
    ],
  },

  w3d1: {
    grammar: {
      title: '代動詞（verbes pronominaux）：se tutoyer、s’occuper de',
      pattern: '主詞 + me／te／se／nous／vous + 動詞（on 搭配 se）',
      explain: '代動詞前面多一個跟主詞同人稱的代名詞：je m’occupe、tu t’installes、on se tutoie。有些是「互相」的意思（se tutoyer＝彼此用 tu 稱呼），更多是固定搭配，要整組背（s’occuper de＝負責）。代名詞碰到母音縮寫成 m’、t’、s’；s’occuper de 遇到 le、les 會變成 du、des。',
      examples: [
        ['On se tutoie ?', '我們用 tu 互稱吧？'],
        ['Je m’occupe de la supply chain pour l’Europe.', '我負責歐洲的供應鏈。'],
        ['Je vous laisse vous installer.', '那您先安頓一下。'],
      ],
      drills: [
        ['（換主詞：tout le monde 大家）這裡大家都用 tu 互稱。', 'Ici, tout le monde se tutoie.'],
        ['（換動詞：se vouvoyer 用 vous 互稱）我們用 vous 互稱嗎？', 'On se vouvoie ?'],
        ['（換負責的內容：les achats 採購）我負責採購。', 'Je m’occupe des achats.'],
        ['（換主詞：Julien；le marketing）Julien 負責行銷。', 'Julien s’occupe du marketing.'],
        ['（換主詞：tu，問句）你負責什麼？', 'Tu t’occupes de quoi ?'],
        ['（換動詞：s’appeler 叫做）我叫 {name}。', 'Je m’appelle {name}.'],
      ],
    },
    quiz: [
      ['À quelle heure est-ce que {name} déjeune avec Nathalie ?', ['À midi', 'À treize heures', 'À midi et demi', 'À onze heures et demie'], 2],
      ['De quoi est-ce que {name} s’occupe ?', ['Des achats en Asie', 'De la supply chain pour l’Europe', 'Du marketing pour la France', 'Des ventes en Europe'], 1],
      ['D’après Julien, quand est-ce qu’on peut tutoyer Nathalie ?', ['Tout de suite, comme tout le monde', 'Après trois mois', 'Quand elle le propose elle-même', 'Jamais : c’est la directrice'], 2],
    ],
  },

  w3d2: {
    grammar: {
      title: '複合過去式：avoir 還是 être？',
      pattern: 'être + 過去分詞（aller、venir、arriver、partir、rester、rentrer…），過去分詞配合主詞',
      explain: '大部分動詞的複合過去式用 avoir（j’ai réservé、tu as fait），但表示「移動、狀態改變」的一小群動詞要用 être：aller、venir、arriver、partir、rester、rentrer、sortir 等。用 être 時，過去分詞要跟主詞的性別、單複數一致：女生說 Je suis allée，「我們」說 On est allés。allé／allée 念起來一樣，寫的時候要注意。',
      examples: [
        ['Je suis {{allé|allée}} à Montmartre avec mon amie Camille.', '我跟朋友 Camille 去了蒙馬特。'],
        ['C’était bien, ce week-end ? Tu as fait quoi ?', '週末過得怎麼樣？你做了什麼？'],
        ['J’ai enfin réservé mes vacances.', '我終於訂好假期了。'],
      ],
      drills: [
        ['（換地點：à Deauville）我去了多維爾。', 'Je suis {{allé|allée}} à Deauville.'],
        ['（換動詞：rester 待；chez moi 在家）我待在家。', 'Je suis {{resté|restée}} chez moi.'],
        ['（換主詞：Camille，陰性）Camille 去了蒙馬特。', 'Camille est allée à Montmartre.'],
        ['（換動詞：rentrer 回家；tard 很晚）我很晚才回家。', 'Je suis {{rentré|rentrée}} tard.'],
        ['（換成 avoir 動詞：visiter 參觀）我參觀了羅浮宮。', 'J’ai visité le Louvre.'],
        ['（換主詞：Julien；partir 出發）Julien 去布列塔尼了。', 'Julien est parti en Bretagne.'],
      ],
    },
    quiz: [
      ['Où est-ce que {name} est {{allé|allée}} ce week-end ?', ['À Deauville', 'En Bretagne', 'À Montmartre', 'Au bord du canal'], 2],
      ['Julien part combien de temps en Bretagne ?', ['Une semaine', 'Trois semaines', 'Deux semaines', 'Un mois'], 1],
      ['Qu’est-ce que Julien conseille pour un week-end hors de Paris ?', ['Deauville, en Normandie', 'Lyon, en TGV', 'Bordeaux, chez Hugo', 'La Bretagne, en voiture'], 0],
    ],
  },

  w3d3: {
    grammar: {
      title: '禮貌條件式：J’aimerais…、Ça vous conviendrait ?',
      pattern: 'J’aimerais／Je voudrais + 動詞原形；…, ça vous conviendrait ?',
      explain: '條件式（conditionnel）在商務法文最常見的用途是「讓語氣變軟」：J’aime → J’aimerais（我想…）、Je veux → Je voudrais、Ça vous convient ? → Ça vous conviendrait ?（您方便嗎？）。意思差不多，但聽起來從「要求」變成「請問」。現階段先把這幾句當固定句型背，結尾的 -rais／-rait 都念 [ʁɛ]。',
      examples: [
        ['J’aimerais organiser une réunion sur les délais de livraison.', '我想安排一場會議，討論交期。'],
        ['Mardi prochain à 14 heures, ça vous conviendrait ?', '下週二下午兩點，您方便嗎？'],
        ['Je voudrais parler à Sophie Lefèvre, s’il vous plaît.', '我想找 Sophie Lefèvre，麻煩您。'],
      ],
      drills: [
        ['（換內容：faire le point sur le projet）我想討論一下專案進度。', 'J’aimerais faire le point sur le projet.'],
        ['（換時間：jeudi à dix heures）週四十點，您方便嗎？', 'Jeudi à dix heures, ça vous conviendrait ?'],
        ['（換成 Je voudrais；打電話找人）我想找 Bertrand 先生，麻煩您。', 'Je voudrais parler à Monsieur Bertrand, s’il vous plaît.'],
        ['（換時間：lundi matin）週一早上您方便嗎？', 'Lundi matin, ça vous conviendrait ?'],
        ['（換內容：déplacer la réunion 改期）我想把會議改期。', 'J’aimerais déplacer la réunion.'],
        ['（換成 ce serait possible 可以嗎）週五可以嗎？', 'Vendredi, ce serait possible ?'],
      ],
    },
    quiz: [
      ['Pourquoi est-ce que {name} appelle Sophie ?', ['Pour annuler une réunion', 'Pour organiser une réunion sur les délais', 'Pour l’inviter à déjeuner', 'Pour négocier les prix'], 1],
      ['Finalement, la réunion aura lieu quand ?', ['Mardi à quatorze heures', 'Mercredi à quatorze heures', 'Jeudi à dix heures', 'Mercredi à dix heures'], 3],
      ['Qu’est-ce que {name} va envoyer à Sophie ?', ['L’adresse et une invitation', 'Le compte rendu de la réunion', 'Une plaquette sur les capteurs', 'Les nouveaux prix'], 0],
    ],
  },

  w3d4: {
    grammar: {
      title: '所有格形容詞：mon／ma／notre／votre',
      pattern: 'mon／ma／mes（我的）、notre／nos（我們的）、votre／vos（您的、你們的）+ 名詞',
      explain: '所有格跟著「後面的名詞」變，不是跟擁有者：ma carte（carte 陰性）、mon badge（badge 陽性），男生女生說法都一樣。陰性名詞如果以母音開頭，要改用 mon 方便連音：mon entreprise。商務場合最常用 notre（我們公司的）和 votre（貴公司的、您的），複數變成 nos、vos。',
      examples: [
        ['Notre siège est à Taipei.', '我們總部在台北。'],
        ['Tenez, ma carte.', '來，這是我的名片。'],
        ['Je peux scanner votre badge ?', '可以掃一下您的識別證嗎？'],
      ],
      drills: [
        ['（換成 notre usine 工廠；在台中）我們的工廠在台中。', 'Notre usine est à Taichung.'],
        ['（換成複數 nos clients 客戶）我們的客戶主要在歐洲。', 'Nos clients sont surtout en Europe.'],
        ['（換成 votre carte）可以給我您的名片嗎？', 'Je peux avoir votre carte ?'],
        ['（母音開頭的陰性名詞 entreprise → mon）我的公司在台北。', 'Mon entreprise est à Taipei.'],
        ['（換成 ma collègue 女同事）這是我的同事 Sophie。', 'C’est ma collègue Sophie.'],
        ['（換成複數 mes coordonnées 聯絡方式）這是我的聯絡方式。', 'Voici mes coordonnées.'],
      ],
    },
    quiz: [
      ['Qu’est-ce que l’entreprise de {name} fabrique ?', ['Des écrans pour la maison connectée', 'Des capteurs pour la maison connectée', 'Des puces pour les voitures', 'De l’électroménager'], 1],
      ['Pourquoi est-ce que {name} dit « Le monde est petit ! » ?', ['M. Bertrand est un collègue de Sophie Lefèvre', 'M. Bertrand a déjà travaillé à Taipei', 'M. Bertrand connaît bien Nathalie', 'M. Bertrand est un ami de Julien'], 0],
      ['Qu’est-ce que {name} va faire dès demain ?', ['Envoyer des échantillons', 'Appeler Sophie', 'Écrire à M. Bertrand pour fixer une date', 'Passer au bureau de M. Bertrand'], 2],
    ],
  },

  w3d5: {
    grammar: {
      title: 'Il faut + 動詞原形：一定要…、應該…',
      pattern: 'Il faut + 動詞原形（否定：Il ne faut pas + 動詞原形）',
      explain: 'il faut 是「必須、一定要」，主詞 il 不代表任何人，所以永遠不變，後面直接接動詞原形。請人推薦時很好用：Qu’est-ce qu’il faut goûter ?（一定要吃什麼？）。小心否定：Il ne faut pas … 是「千萬不要…」，不是「不必」；「不必」要說 Pas besoin de …。',
      examples: [
        ['Il faut importer ça en France !', '這一定要引進法國！'],
        ['Qu’est-ce qu’il faut goûter à Taïwan ?', '去台灣一定要吃什麼？'],
        ['Il faut réserver à l’avance.', '一定要提前訂位。'],
      ],
      drills: [
        ['（換動詞：visiter 參觀；à Taipei）在台北一定要去哪裡逛？', 'Qu’est-ce qu’il faut visiter à Taipei ?'],
        ['（換內容：les xiaolongbao 小籠包）一定要吃小籠包。', 'Il faut goûter les xiaolongbao.'],
        ['（換內容：aller au marché de nuit）一定要去逛夜市。', 'Il faut aller au marché de nuit.'],
        ['（換內容：prendre le métro）在台北一定要搭捷運。', 'À Taipei, il faut prendre le métro.'],
        ['（改成否定：千萬不要）千萬不要在捷運上吃東西。', 'Il ne faut pas manger dans le métro.'],
        ['（換地點：à Paris；voir 看）在巴黎一定要看什麼？', 'Qu’est-ce qu’il faut voir à Paris ?'],
      ],
    },
    quiz: [
      ['Pourquoi est-ce que M. Bertrand arrive en retard ?', ['À cause d’une réunion', 'À cause du métro', 'À cause de la pluie', 'Il s’est trompé de restaurant'], 1],
      ['Selon {name}, comment est-ce qu’on déjeune au bureau à Taïwan ?', ['En vingt minutes devant l’ordinateur, puis une petite sieste', 'Pendant deux heures au restaurant', 'En une heure à la cantine, puis un café', 'Pendant une heure, avec les clients'], 0],
      ['Quand est-ce qu’ils vont parler des délais en détail ?', ['Pendant le café', 'Demain, au téléphone', 'Mercredi, en réunion', 'Ce soir, par mail'], 2],
    ],
  },

  w4d1: {
    grammar: {
      title: '主詞 on＝「我們」',
      pattern: 'on + 動詞的第三人稱單數（on peut、on a、on met）',
      explain: '口語裡 on 幾乎取代了 nous，代表「我們」：On peut commencer ? 比 Nous pouvons commencer ? 自然得多。動詞用 il／elle 的形態（on a、on est、on fait），比 nous 的變化簡單。正式書信、報告和投影片上還是寫 nous；on 也可以泛指「大家、一般人」。',
      examples: [
        ['Si tout le monde est là, on peut commencer ?', '大家都到了的話，我們開始吧？'],
        ['On a une heure, c’est ça ?', '我們有一個小時，對嗎？'],
        ['On peut ajouter un point sur la qualité ?', '可以加一個品質的議題嗎？'],
      ],
      drills: [
        ['（換動詞：faire une pause 休息一下）我們休息一下好嗎？', 'On fait une pause ?'],
        ['（換時間：jusqu’à midi）我們的時間到中午，對嗎？', 'On a jusqu’à midi, c’est ça ?'],
        ['（換議題：les prix）可以加一個價格的議題嗎？', 'On peut ajouter un point sur les prix ?'],
        ['（換動詞：passer à 進入）我們進入下一點吧？', 'On passe au point suivant ?'],
        ['（把 nous 改成 on）Nous commençons à dix heures.', 'On commence à dix heures.'],
        ['（換動詞：finir 結束）我們十一點結束。', 'On finit à onze heures.'],
      ],
    },
    quiz: [
      ['Combien de temps dure la réunion ?', ['Trente minutes', 'Une heure', 'Deux heures'], 1],
      ['Quel point est-ce que Sophie ajoute à l’ordre du jour ?', ['Les prix', 'La logistique', 'La qualité', 'Le planning'], 2],
      ['Pour M. Bertrand, qu’est-ce qui n’est pas négociable ?', ['Le lancement en septembre', 'Le prix actuel', 'La qualité des capteurs', 'Un contrat d’un an'], 0],
    ],
  },

  w4d2: {
    grammar: {
      title: '近未來式（futur proche）：aller + 動詞原形',
      pattern: 'aller 現在式（je vais、ça va、on va、ils vont…）+ 動詞原形',
      explain: '說「接下來要做、即將發生」的事，用 aller 的現在式加動詞原形，就像英文的 be going to。報告開場的 Je vais vous présenter…、預測的 Ça va se stabiliser 都是這個句型。口語裡它比真正的未來式（futur simple）常用得多。否定時 ne…pas 夾住 aller：Ça ne va pas continuer。',
      examples: [
        ['Je vais vous présenter les chiffres du trimestre.', '我來為各位報告這一季的數據。'],
        ['À mon avis, ça va se stabiliser au deuxième semestre.', '我認為下半年會趨於穩定。'],
        ['On va devoir en parler.', '我們得好好談談。'],
      ],
      drills: [
        ['（換內容：les résultats 成果）我來為各位報告成果。', 'Je vais vous présenter les résultats.'],
        ['（換動詞：baisser 下降）我認為運費會下降。', 'À mon avis, les tarifs du fret vont baisser.'],
        ['（換主詞：les coûts；問句）成本會繼續上漲嗎？', 'Les coûts vont continuer à augmenter ?'],
        ['（換主詞：on；envoyer 寄）我們會把報告寄給您。', 'On va vous envoyer le rapport.'],
        ['（改成否定）這不會繼續下去。', 'Ça ne va pas continuer.'],
        ['（換動詞：aller mieux 好轉；le trimestre prochain）下一季會好轉。', 'Ça va aller mieux le trimestre prochain.'],
      ],
    },
    quiz: [
      ['Comment est-ce que les délais ont évolué ?', ['Ils sont passés de six à huit semaines', 'Ils sont passés de huit à six semaines', 'Ils sont restés à huit semaines', 'Ils sont passés de dix à huit semaines'], 1],
      ['Pourquoi est-ce que les coûts logistiques ont augmenté ?', ['À cause des salaires', 'À cause du prix des composants', 'À cause du fret maritime', 'À cause du taux de change'], 2],
      ['Selon {name}, qu’est-ce qui va se passer au deuxième semestre ?', ['Les coûts vont se stabiliser', 'Les coûts vont encore augmenter de 10 %', 'Les délais vont augmenter', 'Le taux de défauts va baisser'], 0],
    ],
  },

  w4d3: {
    grammar: {
      title: '否定與委婉否定：ne…pas、pas tout à fait',
      pattern: 'ne + 動詞 + pas（+ tout à fait／vraiment／du tout）',
      explain: '否定句用 ne…pas 把動詞夾起來，ne 碰到母音變 n’：Ce n’est pas possible。談判時直接說 Je ne suis pas d’accord 有點硬，加上 tout à fait（不完全）或 vraiment（不太）就軟化成「我有點保留」；反過來 pas du tout 是「完全不」，語氣最強。口語常把 ne 省掉（C’est pas possible），但會議和 email 裡要保留。',
      examples: [
        ['Sur ce point, je ne suis pas tout à fait d’accord.', '這一點我不完全同意。'],
        ['Ce n’est pas à nous de payer.', '這不該由我們來付。'],
        ['Une semaine de moins, ce n’est pas possible ?', '少一週真的做不到嗎？'],
      ],
      drills: [
        ['（換成 vraiment 不太）我不太同意。', 'Je ne suis pas vraiment d’accord.'],
        ['（換成 du tout 完全不）我完全不同意。', 'Je ne suis pas du tout d’accord.'],
        ['（改成否定；accepter 接受）我們不能接受這個價格。', 'On ne peut pas accepter ce prix.'],
        ['（改成否定；raisonnable 合理）這不合理。', 'Ce n’est pas raisonnable.'],
        ['（換對象：vous）這不該由您來付。', 'Ce n’est pas à vous de payer.'],
        ['（改成否定，de 取代 une）我們沒有調整空間。', 'On n’a pas de marge de manœuvre.'],
      ],
    },
    quiz: [
      ['Au début, quelle hausse de prix est-ce que l’équipe de {name} propose ?', ['Trois pour cent', 'Six pour cent', 'Quatre pour cent', 'Dix pour cent'], 1],
      ['Pourquoi est-ce que {name} refuse de réduire les délais d’une semaine ?', ['L’usine ferme en août', 'Le fret maritime est trop lent', 'On risque des problèmes de qualité', 'Les coûts vont augmenter'], 2],
      ['Quel compromis est-ce que {name} propose ?', ['Trois pour cent avec un contrat d’un an', 'Deux pour cent avec un contrat d’un an', 'Quatre pour cent sans contrat', 'Aucune hausse, mais une semaine de délai en plus'], 0],
    ],
  },

  w4d4: {
    grammar: {
      title: '間接受詞代名詞：Je vous envoie…、Je lui confirme…',
      pattern: '主詞 + me／te／lui／nous／vous／leur + 動詞',
      explain: '「寄給您、跟她確認」裡的「給您、跟她」是間接受詞（à + 人），換成代名詞時同樣放在動詞前面：J’envoie le compte rendu à Sophie → Je lui envoie le compte rendu。lui 男女通用（給他／給她），leur 是「給他們」。商務信最常用的就是 Je vous envoie…、Je vous confirme…，整組背起來直接套用。',
      examples: [
        ['Je vous envoie le compte rendu aujourd’hui.', '我今天會把會議紀錄寄給您。'],
        ['Je vous confirme la décision d’ici vendredi.', '我會在週五前跟您確認結果。'],
        ['Je lui envoie le compte rendu ce soir.', '我今晚把會議紀錄寄給他。'],
      ],
      drills: [
        ['（à Sophie → lui）我今天把會議紀錄寄給她。', 'Je lui envoie le compte rendu aujourd’hui.'],
        ['（換成「給他們」leur）我把簡報寄給他們。', 'Je leur envoie la présentation.'],
        ['（換內容：la date）我明天跟您確認日期。', 'Je vous confirme la date demain.'],
        ['（換動詞：écrire 寫信給）我週一寫信給您。', 'Je vous écris lundi.'],
        ['（換主詞：Sophie；給我 → me）Sophie 會在週五前跟我確認結果。', 'Sophie me confirme la décision d’ici vendredi.'],
        ['（換動詞：téléphoner 打電話給）我下午打電話給他。', 'Je lui téléphone cet après-midi.'],
      ],
    },
    quiz: [
      ['Qu’est-ce que {name} résume à la fin de la réunion ?', ['Six pour cent de hausse et un contrat de deux ans', 'Trois pour cent de hausse et un contrat d’un an', 'Aucune hausse et une semaine de délai en moins', 'Trois pour cent de hausse et une livraison en septembre'], 1],
      ['Quand est-ce que Sophie va confirmer la décision ?', ['D’ici vendredi', 'Aujourd’hui', 'Lundi prochain', 'À la fin du mois'], 0],
      ['Selon Julien, qu’est-ce qu’il ne faut surtout pas écrire à la fin du mail ?', ['« Bien cordialement »', '« Je reste à votre disposition »', '« Bonne journée »', '« Bisous »'], 3],
    ],
  },

  w4d5: {
    grammar: {
      title: 'manquer à：Tu vas me manquer（我會想你）',
      pattern: '被想念的人（主詞）+ manquer + 想念的人（me／te／lui／nous／vous／leur，或 à + 人）',
      explain: '法文的「想念」主客顛倒：被想念的人當主詞，想念的人變成間接受詞。Tu me manques 字面是「你對我來說缺席了」，也就是「我想你」；台灣人最常說反成 Je te manque，那其實是「你想我」。說「之後會想」就用近未來式：Tu vas me manquer；想念東西也一樣：La cuisine taïwanaise me manque。',
      examples: [
        ['Tu vas nous manquer, tu sais !', '我們會想你的，你知道吧！'],
        ['Vous aussi, vous allez me manquer !', '我也會想你們！'],
        ['Paris me manque déjà.', '我已經開始想念巴黎了。'],
      ],
      drills: [
        ['（現在式，對朋友說）我想你。', 'Tu me manques.'],
        ['（換主詞：Taipei）我想念台北。', 'Taipei me manque.'],
        ['（換成複數主詞 les croissants）我會想念可頌的。', 'Les croissants vont me manquer.'],
        ['（換主詞：Julien；想念的人：nous）我們會想念 Julien 的。', 'Julien va nous manquer.'],
        ['（想念的人換成 à Nathalie）Nathalie 會想你的。', 'Tu vas manquer à Nathalie.'],
        ['（換主詞：la cuisine taïwanaise）我想念台灣菜。', 'La cuisine taïwanaise me manque.'],
      ],
    },
    quiz: [
      ['Quand est-ce que {name} quitte Paris ?', ['Jeudi', 'Samedi', 'Dimanche', 'Lundi'], 2],
      ['Quelle bonne nouvelle est-ce que Nathalie annonce ?', ['Sophie a passé une nouvelle commande', 'M. Bertrand a signé ce matin', '{name} reste trois mois de plus', 'Toute l’équipe va venir à Taipei'], 1],
      ['Qu’est-ce que {name} promet de faire si ses collègues viennent à Taipei ?', ['Les emmener au marché de nuit', 'Les inviter dans un grand restaurant', 'Leur faire visiter l’usine', 'Leur faire goûter du thé oolong'], 0],
    ],
  },
};
