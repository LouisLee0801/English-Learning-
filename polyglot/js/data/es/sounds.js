// 西文發音入門：text 是要念的西文，sound 是 IPA
export default {
  title: '發音入門：西文的關鍵音',
  desc: '五個純母音、r 與 rr、j 的喉音、西班牙 vs. 墨西哥的 z：上第一課前先花 10 分鐘聽熟。',
  intro: '西文是「怎麼寫就怎麼念」的語言：規則一次學會，看到字就念得出來。台灣人最容易卡在 r／rr 與重音位置。每個例字都可以播放，先聽 3 遍再跟著念。',
  groups: [
    {
      title: '1. 五個母音：永遠念得清楚飽滿',
      note: 'a e i o u 不管在哪裡都不弱化，也不會像英文那樣變成雙母音。',
      items: [
        { text: 'casa', sound: 'ˈka.sa', zh: '家', note: 'a：嘴巴張大的「ㄚ」。' },
        { text: 'mesa', sound: 'ˈme.sa', zh: '桌子', note: 'e：短而乾淨的「ㄝ」，不要念成英文的 ay。' },
        { text: 'sí', sound: 'si', zh: '是', note: 'i：「ㄧ」。' },
        { text: 'todo', sound: 'ˈto.ðo', zh: '全部', note: 'o：「ㄛ」，不要念成英文的 ow。兩個母音之間的 d 很輕，像英文 this 的 th。' },
        { text: 'tú', sound: 'tu', zh: '你', note: 'u：「ㄨ」。' },
      ],
    },
    {
      title: '2. r 與 rr：彈一下 vs. 連續彈舌',
      items: [
        { text: 'pero', sound: 'ˈpe.ɾo', zh: '但是', note: '單一 r：舌尖在上排牙齦輕彈一下，很像台語「ㄌ」或很快的「ㄉ」。' },
        { text: 'perro', sound: 'ˈpe.ro', zh: '狗', note: 'rr：舌尖連續震動。pero 和 perro 意思完全不同。' },
        { text: 'Roma', sound: 'ˈro.ma', zh: '羅馬', note: '字首的 r 也要連續彈舌，跟 rr 一樣。' },
        { text: 'gracias', sound: 'ˈɡɾa.θjas', zh: '謝謝', note: '子音後的 r 只彈一下。練不出彈舌時，先念「ㄍㄌㄚ」快一點也能被聽懂。' },
      ],
    },
    {
      title: '3. j、g、h、ñ',
      items: [
        { text: 'jamón', sound: 'xaˈmon', zh: '火腿', note: 'j：從喉嚨用力呼氣的「ㄏ」，比中文更粗。' },
        { text: 'gente', sound: 'ˈxen.te', zh: '人們', note: 'ge / gi 也念喉音「ㄏ」；ga / go / gu 才念「ㄍ」：gato（貓）。' },
        { text: 'hola', sound: 'ˈo.la', zh: '你好', note: 'h 永遠不發音：hola 念「ㄛ-ㄌㄚ」，hotel 念「ㄛ-ㄊㄝㄌ」。' },
        { text: 'mañana', sound: 'maˈɲa.na', zh: '明天、早上', note: 'ñ：「ㄋㄧ」黏在一起，像「ㄇㄚ-ㄋㄧㄚ-ㄋㄚ」。' },
        { text: 'queso', sound: 'ˈke.so', zh: '起司', note: 'que / qui 的 u 不發音，念「ㄎㄝ」、「ㄎㄧ」。' },
      ],
    },
    {
      title: '4. ll／y、b／v',
      items: [
        { text: 'calle', sound: 'ˈka.ʝe', zh: '街道', note: 'll 和 y 現在多半念同一個音，像輕輕的「ㄧ」或「ㄐ」；阿根廷人會念成「ㄕ」。' },
        { text: 'yo', sound: 'ʝo', zh: '我', note: '同上，像「ㄧㄛ」帶一點摩擦。' },
        { text: 'vino', sound: 'ˈbi.no', zh: '葡萄酒', note: 'b 和 v 念法完全一樣，都是「ㄅ」；不要咬下唇念英文的 v。' },
        { text: 'la verdad', sound: 'la βeɾˈðað', zh: '事實上', note: '在兩個母音之間，b／v 和 d 會變輕，雙唇不完全閉合。' },
      ],
    },
    {
      title: '5. 西班牙 vs. 墨西哥：z、ce、ci',
      note: '本課程第 1–2 週在西班牙、第 3–4 週在墨西哥，兩種念法你都會聽到。',
      items: [
        { text: 'cerveza', sound: 'θeɾˈβe.θa（西）／seɾˈβe.sa（墨）', zh: '啤酒', note: '西班牙把 z、ce、ci 念成咬舌的 th（ceceo）；墨西哥與拉丁美洲念成 s（seseo）。兩種都標準。' },
        { text: 'México', sound: 'ˈme.xi.ko', zh: '墨西哥', note: 'México 的 x 念喉音 j，不是「ks」；Texas、Oaxaca 也一樣。' },
      ],
    },
    {
      title: '6. 重音規則：看一眼就知道重音在哪',
      items: [
        { text: 'hablan', sound: 'ˈa.βlan', zh: '他們說', note: '以母音、n、s 結尾：重音在倒數第二個音節（HA-blan、CA-sa）。' },
        { text: 'hotel', sound: 'oˈtel', zh: '飯店', note: '以其他子音結尾：重音在最後一個音節（ho-TEL、Ma-DRID）。' },
        { text: 'teléfono', sound: 'teˈle.fo.no', zh: '電話', note: '不符合上面規則的字會標重音符號：te-LÉ-fo-no、ca-FÉ、MÚ-si-ca。' },
      ],
    },
  ],
};
