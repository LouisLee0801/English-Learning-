// 法文發音入門：text 是要念的法文，sound 是 IPA
export default {
  title: '發音入門：法文的關鍵音',
  desc: '鼻母音、小舌音 r、字尾不發音、連音：上第一課前先花 10 分鐘聽熟。',
  intro: '法文拼字看起來複雜，其實規則很固定：很多字母不發音、母音要念得「緊」、字和字會黏在一起。每個例字都可以播放，先聽 3 遍再跟著念。',
  groups: [
    {
      title: '1. 母音：嘴形要比中文更用力',
      items: [
        { text: 'tu', sound: 'ty', zh: '你', note: 'u：嘴巴噘成「ㄨ」，舌頭卻放在「ㄧ」的位置，類似注音「ㄩ」。' },
        { text: 'tout', sound: 'tu', zh: '全部', note: 'ou：就是中文的「ㄨ」。tu（你）和 tout（全部）一定要分清楚。' },
        { text: 'café', sound: 'ka.fe', zh: '咖啡', note: 'é：嘴角往兩邊拉的「ㄝ」，短而緊，不要念成英文的 ay（ㄟ）。' },
        { text: 'mère', sound: 'mɛʁ', zh: '母親', note: 'è / ê：嘴巴張大一點的「ㄝ」，比 é 更開。' },
        { text: 'deux', sound: 'dø', zh: '二', note: 'eu：嘴唇噘圓像「ㄨ」，舌頭放在「ㄝ」的位置，聽起來介於「ㄜ」和「ㄩㄝ」之間。' },
      ],
    },
    {
      title: '2. 鼻母音：氣從鼻子出去，n 不發音',
      note: '母音後面接 n 或 m（而且後面不是母音）時，n／m 本身不念，只把前面的母音變成鼻音。',
      items: [
        { text: 'bonjour', sound: 'bɔ̃.ʒuʁ', zh: '你好', note: 'on：嘴形「ㄛ」＋鼻音，聽起來像「ㄅㄛ(鼻音)-ㄖㄨ」。' },
        { text: 'enfant', sound: 'ɑ̃.fɑ̃', zh: '小孩', note: 'an / en：嘴巴張大的「ㄚ」＋鼻音，舌根放低。' },
        { text: 'vin', sound: 'vɛ̃', zh: '葡萄酒', note: 'in / ain / ein：「ㄝ」＋鼻音。vin（酒）、pain（麵包）都是這個音。' },
        { text: 'un', sound: 'œ̃', zh: '一', note: 'un：巴黎人多半念得跟 in 一樣，聽懂就好。' },
      ],
    },
    {
      title: '3. 子音：r、h、ch、gn',
      items: [
        { text: 'merci', sound: 'mɛʁ.si', zh: '謝謝', note: 'r：舌尖抵住下排牙齒，用喉嚨深處輕輕摩擦，像漱口的「ㄏ」，不捲舌。' },
        { text: 'rouge', sound: 'ʁuʒ', zh: '紅色', note: 'ge / j：像「日」的捲舌去掉，嘴巴噘起，類似英文 measure 的 s。' },
        { text: 'hôtel', sound: 'o.tɛl', zh: '飯店', note: 'h 永遠不發音：hôtel 念「歐-ㄊㄝㄌ」。' },
        { text: 'chocolat', sound: 'ʃɔ.kɔ.la', zh: '巧克力', note: 'ch：像「噓」的音，不是英文的 ch。字尾 t 不發音。' },
        { text: 'champagne', sound: 'ʃɑ̃.paɲ', zh: '香檳', note: 'gn：像「ㄋㄧ」黏在一起，類似西文的 ñ。' },
      ],
    },
    {
      title: '4. 常見拼字組合',
      items: [
        { text: 'beaucoup', sound: 'bo.ku', zh: '很多', note: 'eau / au：都念「ㄛ」。字尾 p 不發音。' },
        { text: 'moi', sound: 'mwa', zh: '我', note: 'oi：念「ㄨㄚ」。toi（你）、trois（三）同理。' },
        { text: 'fille', sound: 'fij', zh: '女孩', note: 'ille 多半念「ㄧ」滑音；例外：ville（城市）念 vil。' },
        { text: 'ça va', sound: 'sa va', zh: '還好嗎', note: 'ç（下面有小尾巴）永遠念 s。' },
      ],
    },
    {
      title: '5. 字尾不發音、連音與省略',
      note: '法文最大的特色：字尾子音多半不念，但後面接母音開頭的字時，會「黏」過去一起念。',
      items: [
        { text: 'Paris', sound: 'pa.ʁi', zh: '巴黎', note: '字尾的 s、t、d、x 通常不發音：Paris 不念「巴黎斯」。' },
        { text: 'les amis', sound: 'le.za.mi', zh: '朋友們', note: '連音（liaison）：les 的 s 平常不念，但接母音時要念成 z 並黏到下一個字。' },
        { text: 'vous avez', sound: 'vu.za.ve', zh: '您有', note: '同樣的連音：vous avez 念成「vu-za-vé」，是最常聽到的一組。' },
        { text: 'je voudrais un café', sound: 'ʒə vu.dʁɛ.z‿œ̃ ka.fe', zh: '我想要一杯咖啡', note: '重音落在一整串的最後一個音節（café），中間平平地一口氣念完。' },
      ],
    },
  ],
};
