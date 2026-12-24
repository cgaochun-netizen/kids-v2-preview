/* =========================================================================
   小学情景自然拼读 · 影子跟读词库配置（4 大场景 · 31 核心词 · 16 串词故事句）
   -------------------------------------------------------------------------
   如何扩展新单元/新年级：
   1. 在 SCENES 数组中新增一个场景对象；
   2. 在 scene-svgs.js 中按同样 id 提供一张互动 SVG 全景图（给每个物品加 class="scene-item" data-word="词id"）；
   3. 可选：在 site/audio/phonemes/{phonemeKey}.mp3 放入预录纯音素音频，引擎会自动零延迟优先播放。
========================================================================= */
window.SCENES = [
  /* =====================================================================
     场景 1：Cooking area 烹饪区（8 词 · 竞品标杆场景）
  ===================================================================== */
  {
    id: 'cooking',
    titleEn: 'Cooking area',
    titleCn: '烹饪区',
    emoji: '🍳',
    badgeBg: '#FEF3C7',
    frameBg: '#FDE8B4',
    ambientSfx: 'water',
    words: [
      {
        id: 'fridge',
        word: 'fridge',
        cn: '冰箱',
        meaning: 'n. (=refrigerator) 冰箱；电冰箱',
        sfx: 'fridge',
        chunks: [
          { text: 'fr',  ipaUK: 'fr', ipaUS: 'fr', kind: 'c', phonemeKey: 'fr', speakUK: 'fruh', speakUS: 'fruh' },
          { text: 'i',   ipaUK: 'ɪ',  ipaUS: 'ɪ',  kind: 'v', phonemeKey: 'i_short', speakUK: 'ih', speakUS: 'ih' },
          { text: 'dge', ipaUK: 'dʒ', ipaUS: 'dʒ', kind: 'c', phonemeKey: 'j', speakUK: 'juh', speakUS: 'juh' }
        ],
        shadowLine: 'Open the fridge! It is cool inside.',
        shadowCn: '打开冰箱！里面凉凉的。'
      },
      {
        id: 'stove',
        word: 'stove',
        cn: '炉灶',
        meaning: 'n. 炉具；厨房灶具',
        sfx: 'sizzle',
        chunks: [
          { text: 'st', ipaUK: 'st', ipaUS: 'st', kind: 'c', phonemeKey: 'st', speakUK: 'stuh', speakUS: 'stuh' },
          { text: 'o',  ipaUK: 'əʊ', ipaUS: 'oʊ', kind: 'v', pace: 'long', phonemeKey: 'o_long', speakUK: 'oh', speakUS: 'oh' },
          { text: 'v',  ipaUK: 'v',  ipaUS: 'v',  kind: 'c', phonemeKey: 'v', speakUK: 'vuh', speakUS: 'vuh' },
          { text: 'e',  ipaUK: '',   ipaUS: '',   kind: 's', silent: true }
        ],
        shadowLine: 'Be careful! The stove is very hot!',
        shadowCn: '小心哦！炉灶非常烫！'
      },
      {
        id: 'oven',
        word: 'oven',
        cn: '烤箱',
        meaning: 'n. 烤箱；烤炉',
        sfx: 'ding',
        chunks: [
          { text: 'o',   ipaUK: 'ʌ',  ipaUS: 'ʌ',  kind: 'v', phonemeKey: 'u_short', speakUK: 'uh', speakUS: 'uh' },
          { text: 'ven', ipaUK: 'vn', ipaUS: 'vn', kind: 'c', phonemeKey: 'vn', speakUK: 'vun', speakUS: 'vun' }
        ],
        shadowLine: 'Ding! A warm cake is in the oven!',
        shadowCn: '叮！香喷喷的蛋糕在烤箱里！'
      },
      {
        id: 'knife',
        word: 'knife',
        cn: '刀',
        meaning: 'n. (pl. knives) 餐刀；刀具',
        sfx: 'chop',
        chunks: [
          { text: 'kn', ipaUK: 'n',  ipaUS: 'n',  kind: 'c', phonemeKey: 'n', speakUK: 'nuh', speakUS: 'nuh' },
          { text: 'i',  ipaUK: 'aɪ', ipaUS: 'aɪ', kind: 'v', pace: 'long', phonemeKey: 'i_long', speakUK: 'eye', speakUS: 'eye' },
          { text: 'f',  ipaUK: 'f',  ipaUS: 'f',  kind: 'c', phonemeKey: 'f', acoustic: 'f', speakUK: 'fuh', speakUS: 'fuh' },
          { text: 'e',  ipaUK: '',   ipaUS: '',   kind: 's', silent: true }
        ],
        shadowLine: 'Cut the food carefully with a knife.',
        shadowCn: '用刀小心地切食物。'
      },
      {
        id: 'sink',
        word: 'sink',
        cn: '水槽',
        meaning: 'n. 洗涤槽；水槽',
        sfx: 'water',
        chunks: [
          { text: 's',  ipaUK: 's',  ipaUS: 's',  kind: 'c', phonemeKey: 's', acoustic: 's', speakUK: 'sss', speakUS: 'sss' },
          { text: 'i',  ipaUK: 'ɪ',  ipaUS: 'ɪ',  kind: 'v', phonemeKey: 'i_short', speakUK: 'ih', speakUS: 'ih' },
          { text: 'nk', ipaUK: 'ŋk', ipaUS: 'ŋk', kind: 'c', phonemeKey: 'nk', speakUK: 'unk', speakUS: 'unk' }
        ],
        shadowLine: 'Wash your hands in the clean sink!',
        shadowCn: '在干净的水槽里洗洗手吧！'
      },
      {
        id: 'pot',
        word: 'pot',
        cn: '锅(汤锅)',
        meaning: 'n. 锅；汤锅',
        sfx: 'bubble',
        chunks: [
          { text: 'p', ipaUK: 'p', ipaUS: 'p',  kind: 'c', phonemeKey: 'p', speakUK: 'puh', speakUS: 'puh' },
          { text: 'o', ipaUK: 'ɒ', ipaUS: 'ɑː', kind: 'v', phonemeKey: 'o_short', speakUK: 'aw', speakUS: 'ah' },
          { text: 't', ipaUK: 't', ipaUS: 't',  kind: 'c', phonemeKey: 't', speakUK: 'tuh', speakUS: 'tuh' }
        ],
        shadowLine: 'Yummy hot soup is in the blue pot!',
        shadowCn: '美味的热汤就在蓝色汤锅里！'
      },
      {
        id: 'pan',
        word: 'pan',
        cn: '平底锅',
        meaning: 'n. 平底锅；煎锅',
        sfx: 'sizzle',
        chunks: [
          { text: 'p', ipaUK: 'p', ipaUS: 'p', kind: 'c', phonemeKey: 'p', speakUK: 'puh', speakUS: 'puh' },
          { text: 'a', ipaUK: 'æ', ipaUS: 'æ', kind: 'v', phonemeKey: 'a_short', speakUK: 'aa', speakUS: 'aa' },
          { text: 'n', ipaUK: 'n', ipaUS: 'n', kind: 'c', phonemeKey: 'n', speakUK: 'nuh', speakUS: 'nuh' }
        ],
        shadowLine: 'Fry a sunny egg in the flat pan!',
        shadowCn: '在平底锅里煎一个太阳蛋！'
      },
      {
        id: 'carrot',
        word: 'carrot',
        cn: '胡萝卜',
        meaning: 'n. 胡萝卜',
        sfx: 'crunch',
        chunks: [
          { text: 'ca',   ipaUK: 'kæ',  ipaUS: 'kær', kind: 'v', phonemeKey: 'ca', speakUK: 'ka', speakUS: 'care' },
          { text: 'rrot', ipaUK: 'rət', ipaUS: 'ət',  kind: 'c', phonemeKey: 'rrot', speakUK: 'rut', speakUS: 'ut' }
        ],
        shadowLine: 'Crunch, crunch! A sweet orange carrot!',
        shadowCn: '咔嚓咔嚓！一根甜甜的橙色胡萝卜！'
      }
    ],
    stories: [
      { id: 'c1', text: 'Open the fridge and take a fresh carrot.', cn: '打开冰箱，拿一根新鲜胡萝卜。', keywords: ['fridge', 'carrot'] },
      { id: 'c2', text: 'Wash the carrot in the sink, and cut it with a knife.', cn: '在水槽里洗洗胡萝卜，用刀把它切开。', keywords: ['carrot', 'sink', 'knife'] },
      { id: 'c3', text: 'Put the pot and the pan on the hot stove.', cn: '把汤锅和平底锅放到热热的炉灶上。', keywords: ['pot', 'pan', 'stove'] },
      { id: 'c4', text: 'Ding! Bake a sweet cake in the warm oven!', cn: '叮！在暖暖的烤箱里烤一个甜甜的蛋糕！', keywords: ['oven'] }
    ]
  },

  /* =====================================================================
     场景 2：Living room 温馨客厅（8 词 · 家庭与美食生活）
  ===================================================================== */
  {
    id: 'living',
    titleEn: 'Living room',
    titleCn: '温馨客厅',
    emoji: '🏠',
    badgeBg: '#FCE7F3',
    frameBg: '#FFF1F2',
    ambientSfx: 'warm',
    words: [
      {
        id: 'family',
        word: 'family',
        cn: '家人/家庭',
        meaning: 'n. 家人；家庭',
        sfx: 'warm',
        chunks: [
          { text: 'fam', ipaUK: 'fæm', ipaUS: 'fæm', kind: 'v', phonemeKey: 'fam', speakUK: 'fam', speakUS: 'fam' },
          { text: 'i',   ipaUK: 'ə',   ipaUS: 'ə',   kind: 'v', phonemeKey: 'schwa', speakUK: 'uh', speakUS: 'uh' },
          { text: 'ly',  ipaUK: 'li',  ipaUS: 'li',  kind: 'c', pace: 'long', phonemeKey: 'lee', speakUK: 'lee', speakUS: 'lee' }
        ],
        shadowLine: 'Look at the photo! I love my happy family!',
        shadowCn: '看这张照片！我爱我幸福的一家人！'
      },
      {
        id: 'grandfather',
        word: 'grandfather',
        cn: '爷爷',
        meaning: 'n. 爷爷；外公',
        sfx: 'warm',
        chunks: [
          { text: 'grand', ipaUK: 'ɡræn', ipaUS: 'ɡræn', kind: 'c', phonemeKey: 'grand', speakUK: 'grand', speakUS: 'grand' },
          { text: 'fa',    ipaUK: 'fɑː',  ipaUS: 'fɑː',  kind: 'v', pace: 'long', phonemeKey: 'fah', speakUK: 'fah', speakUS: 'fah' },
          { text: 'ther',  ipaUK: 'ðə',   ipaUS: 'ðɚ',   kind: 'c', pace: 'long', phonemeKey: 'ther', speakUK: 'thuh', speakUS: 'ther' }
        ],
        shadowLine: 'Hello, grandfather! Nice to see you!',
        shadowCn: '爷爷你好！见到你真开心！'
      },
      {
        id: 'grandmother',
        word: 'grandmother',
        cn: '奶奶',
        meaning: 'n. 奶奶；外婆',
        sfx: 'warm',
        chunks: [
          { text: 'grand', ipaUK: 'ɡræn', ipaUS: 'ɡræn', kind: 'c', phonemeKey: 'grand', speakUK: 'grand', speakUS: 'grand' },
          { text: 'mo',    ipaUK: 'mʌ',   ipaUS: 'mʌ',   kind: 'v', phonemeKey: 'muh', speakUK: 'muh', speakUS: 'muh' },
          { text: 'ther',  ipaUK: 'ðə',   ipaUS: 'ðɚ',   kind: 'c', pace: 'long', phonemeKey: 'ther', speakUK: 'thuh', speakUS: 'ther' }
        ],
        shadowLine: 'Hello, grandmother! I love you so much!',
        shadowCn: '奶奶你好！我非常爱你！'
      },
      {
        id: 'fan',
        word: 'fan',
        cn: '风扇',
        meaning: 'n. 电风扇；扇子',
        sfx: 'fan',
        chunks: [
          { text: 'f', ipaUK: 'f', ipaUS: 'f', kind: 'c', phonemeKey: 'f', acoustic: 'f', speakUK: 'fuh', speakUS: 'fuh' },
          { text: 'a', ipaUK: 'æ', ipaUS: 'æ', kind: 'v', phonemeKey: 'a_short', speakUK: 'aa', speakUS: 'aa' },
          { text: 'n', ipaUK: 'n', ipaUS: 'n', kind: 'c', phonemeKey: 'n', speakUK: 'nuh', speakUS: 'nuh' }
        ],
        shadowLine: 'Whoosh, whoosh! Turn on the cool fan!',
        shadowCn: '呼呼呼！打开凉爽的风扇吧！'
      },
      {
        id: 'noodles',
        word: 'noodles',
        cn: '面条',
        meaning: 'n. (pl.) 面条',
        sfx: 'bubble',
        chunks: [
          { text: 'n',    ipaUK: 'n',   ipaUS: 'n',   kind: 'c', phonemeKey: 'n', speakUK: 'nuh', speakUS: 'nuh' },
          { text: 'oo',   ipaUK: 'uː',  ipaUS: 'uː',  kind: 'v', pace: 'long', phonemeKey: 'oo_long', speakUK: 'ooh', speakUS: 'ooh' },
          { text: 'dles', ipaUK: 'dlz', ipaUS: 'dlz', kind: 'c', phonemeKey: 'dulls', speakUK: 'dulls', speakUS: 'dulls' }
        ],
        shadowLine: 'Yummy, yummy! Eat a bowl of hot noodles!',
        shadowCn: '真香呀！来吃一碗热腾腾的面条！'
      },
      {
        id: 'orange juice',
        word: 'orange juice',
        cn: '橙汁',
        meaning: 'n. 橙汁；橘子汁',
        sfx: 'water',
        chunks: [
          { text: 'o',     ipaUK: 'ɒ',     ipaUS: 'ɔː',    kind: 'v', phonemeKey: 'o_short', speakUK: 'or', speakUS: 'or' },
          { text: 'range', ipaUK: 'rɪndʒ', ipaUS: 'rɪndʒ', kind: 'c', phonemeKey: 'rinj', speakUK: 'rinj', speakUS: 'rinj' },
          { text: 'j',     ipaUK: 'dʒ',    ipaUS: 'dʒ',    kind: 'c', phonemeKey: 'j', speakUK: 'juh', speakUS: 'juh', spaceBefore: true },
          { text: 'ui',    ipaUK: 'uː',    ipaUS: 'uː',    kind: 'v', pace: 'long', phonemeKey: 'oo_long', speakUK: 'ooh', speakUS: 'ooh' },
          { text: 'ce',    ipaUK: 's',     ipaUS: 's',     kind: 'c', phonemeKey: 's', acoustic: 's', speakUK: 'sss', speakUS: 'sss' }
        ],
        shadowLine: 'Sip, sip! Drink some sweet orange juice!',
        shadowCn: '吸溜吸溜！喝点甜甜的橙汁！'
      },
      {
        id: 'apple',
        word: 'apple',
        cn: '苹果',
        meaning: 'n. 苹果',
        sfx: 'crunch',
        chunks: [
          { text: 'a',  ipaUK: 'æ',  ipaUS: 'æ',  kind: 'v', phonemeKey: 'a_short', speakUK: 'aa', speakUS: 'aa' },
          { text: 'pp', ipaUK: 'p',  ipaUS: 'p',  kind: 'c', phonemeKey: 'p', speakUK: 'puh', speakUS: 'puh' },
          { text: 'l',  ipaUK: 'l',  ipaUS: 'l',  kind: 'c', phonemeKey: 'l', speakUK: 'ull', speakUS: 'ull' },
          { text: 'e',  ipaUK: '',   ipaUS: '',   kind: 's', silent: true }
        ],
        shadowLine: 'Crunch, crunch! A sweet red apple!',
        shadowCn: '咔嚓咔嚓！一个甜甜的红苹果！'
      },
      {
        id: 'trousers',
        word: 'trousers',
        cn: '长裤',
        meaning: 'n. (pl.) 裤子；长裤',
        sfx: 'warm',
        chunks: [
          { text: 'tr',   ipaUK: 'tr',  ipaUS: 'tr',  kind: 'c', phonemeKey: 'tr', speakUK: 'truh', speakUS: 'truh' },
          { text: 'ou',   ipaUK: 'aʊ',  ipaUS: 'aʊ',  kind: 'v', pace: 'long', phonemeKey: 'ow', speakUK: 'ow', speakUS: 'ow' },
          { text: 'sers', ipaUK: 'zəz', ipaUS: 'zɚz', kind: 'c', phonemeKey: 'zers', speakUK: 'zuz', speakUS: 'zers' }
        ],
        shadowLine: 'Put on your neat blue trousers!',
        shadowCn: '穿上你整洁的蓝色长裤吧！'
      }
    ],
    stories: [
      { id: 'l1', text: 'I love my family, my grandfather and my grandmother.', cn: '我爱我的家人，还有我的爷爷和奶奶。', keywords: ['family', 'grandfather', 'grandmother'] },
      { id: 'l2', text: 'Turn on the cool fan in our living room.', cn: '打开我们客厅里凉爽的电风扇。', keywords: ['fan'] },
      { id: 'l3', text: 'Eat hot noodles, drink orange juice, and have a red apple.', cn: '吃热面条、喝橙汁，再吃一个红苹果。', keywords: ['noodles', 'orange juice', 'apple'] },
      { id: 'l4', text: 'Fold the clean blue trousers on the sofa.', cn: '把干净的蓝色长裤叠在沙发上。', keywords: ['trousers'] }
    ]
  },

  /* =====================================================================
     场景 3：Study corner 书桌才艺角（7 词 · 文具、乐器、玩具与大小对比）
  ===================================================================== */
  {
    id: 'study',
    titleEn: 'Study corner',
    titleCn: '书桌才艺角',
    emoji: '🎨',
    badgeBg: '#EDE9FE',
    frameBg: '#F5F3FF',
    ambientSfx: 'violin',
    words: [
      {
        id: 'crayon',
        word: 'crayon',
        cn: '蜡笔',
        meaning: 'n. 蜡笔；彩色粉笔',
        sfx: 'chop',
        chunks: [
          { text: 'cr', ipaUK: 'kr', ipaUS: 'kr',  kind: 'c', phonemeKey: 'kr', speakUK: 'kruh', speakUS: 'kruh' },
          { text: 'ay', ipaUK: 'eɪ', ipaUS: 'eɪ',  kind: 'v', pace: 'long', phonemeKey: 'ay', speakUK: 'ay', speakUS: 'ay' },
          { text: 'on', ipaUK: 'ən', ipaUS: 'ɑːn', kind: 'c', phonemeKey: 'on', speakUK: 'on', speakUS: 'on' }
        ],
        shadowLine: 'Draw a rainbow with my bright crayon!',
        shadowCn: '用我鲜艳的蜡笔画一道彩虹！'
      },
      {
        id: 'coloured pencil',
        word: 'coloured pencil',
        cn: '彩色铅笔',
        meaning: 'n. 彩色铅笔',
        sfx: 'chop',
        chunks: [
          { text: 'co',     ipaUK: 'kʌ',  ipaUS: 'kʌ',  kind: 'v', phonemeKey: 'cuh', speakUK: 'cuh', speakUS: 'cuh' },
          { text: 'loured', ipaUK: 'ləd', ipaUS: 'lɚd', kind: 'c', phonemeKey: 'lerd', speakUK: 'lud', speakUS: 'lerd' },
          { text: 'pen',    ipaUK: 'pen', ipaUS: 'pen', kind: 'v', phonemeKey: 'pen', speakUK: 'pen', speakUS: 'pen', spaceBefore: true },
          { text: 'cil',    ipaUK: 'sl',  ipaUS: 'sl',  kind: 'c', phonemeKey: 'sul', speakUK: 'sull', speakUS: 'sull' }
        ],
        shadowLine: 'Colour the picture with a coloured pencil!',
        shadowCn: '用彩色铅笔给图画涂上颜色！'
      },
      {
        id: 'rubber',
        word: 'rubber',
        cn: '橡皮擦',
        meaning: 'n. 橡皮擦（美语常用 eraser）',
        sfx: 'crunch',
        chunks: [
          { text: 'r',  ipaUK: 'r', ipaUS: 'r',  kind: 'c', phonemeKey: 'r', speakUK: 'ruh', speakUS: 'ruh' },
          { text: 'u',  ipaUK: 'ʌ', ipaUS: 'ʌ',  kind: 'v', phonemeKey: 'u_short', speakUK: 'uh', speakUS: 'uh' },
          { text: 'bb', ipaUK: 'b', ipaUS: 'b',  kind: 'c', phonemeKey: 'b', speakUK: 'buh', speakUS: 'buh' },
          { text: 'er', ipaUK: 'ə', ipaUS: 'ɚ',  kind: 'v', pace: 'long', phonemeKey: 'er', speakUK: 'uh', speakUS: 'er' }
        ],
        shadowLine: 'Rub, rub, rub! Clean it with my rubber!',
        shadowCn: '擦擦擦！用我的橡皮擦干净！'
      },
      {
        id: 'violin',
        word: 'violin',
        cn: '小提琴',
        meaning: 'n. 小提琴',
        sfx: 'violin',
        chunks: [
          { text: 'vi',  ipaUK: 'vaɪ', ipaUS: 'vaɪ', kind: 'v', pace: 'long', phonemeKey: 'vie', speakUK: 'vie', speakUS: 'vie' },
          { text: 'o',   ipaUK: 'ə',   ipaUS: 'ə',   kind: 'v', phonemeKey: 'schwa', speakUK: 'uh', speakUS: 'uh' },
          { text: 'lin', ipaUK: 'lɪn', ipaUS: 'lɪn', kind: 'c', phonemeKey: 'lin', speakUK: 'lin', speakUS: 'lin' }
        ],
        shadowLine: 'La, la, la! Play the sweet violin!',
        shadowCn: '啦啦啦！拉响优美的小提琴！'
      },
      {
        id: 'robot',
        word: 'robot',
        cn: '机器人',
        meaning: 'n. 机器人',
        sfx: 'robot',
        chunks: [
          { text: 'r',   ipaUK: 'r',   ipaUS: 'r',   kind: 'c', phonemeKey: 'r', speakUK: 'ruh', speakUS: 'ruh' },
          { text: 'o',   ipaUK: 'əʊ',  ipaUS: 'oʊ',  kind: 'v', pace: 'long', phonemeKey: 'o_long', speakUK: 'oh', speakUS: 'oh' },
          { text: 'bot', ipaUK: 'bɒt', ipaUS: 'bɑːt', kind: 'c', phonemeKey: 'bot', speakUK: 'bot', speakUS: 'bot' }
        ],
        shadowLine: 'Beep, beep! I am a cool little robot!',
        shadowCn: '哔哔！我是一个酷酷的小机器人！'
      },
      {
        id: 'big',
        word: 'big',
        cn: '大的',
        meaning: 'adj. 大的；巨大的',
        sfx: 'big',
        chunks: [
          { text: 'b', ipaUK: 'b', ipaUS: 'b', kind: 'c', phonemeKey: 'b', speakUK: 'buh', speakUS: 'buh' },
          { text: 'i', ipaUK: 'ɪ', ipaUS: 'ɪ', kind: 'v', phonemeKey: 'i_short', speakUK: 'ih', speakUS: 'ih' },
          { text: 'g', ipaUK: 'ɡ', ipaUS: 'ɡ', kind: 'c', phonemeKey: 'g', speakUK: 'guh', speakUS: 'guh' }
        ],
        shadowLine: 'Look at that big brown bear!',
        shadowCn: '快看那只大大的棕色小熊！'
      },
      {
        id: 'small',
        word: 'small',
        cn: '小的',
        meaning: 'adj. 小的；小巧的',
        sfx: 'small',
        chunks: [
          { text: 'sm', ipaUK: 'sm', ipaUS: 'sm', kind: 'c', phonemeKey: 'sm', speakUK: 'smuh', speakUS: 'smuh' },
          { text: 'a',  ipaUK: 'ɔː', ipaUS: 'ɔː', kind: 'v', pace: 'long', phonemeKey: 'aw', speakUK: 'awe', speakUS: 'awe' },
          { text: 'll', ipaUK: 'l',  ipaUS: 'l',  kind: 'c', phonemeKey: 'l', speakUK: 'ull', speakUS: 'ull' }
        ],
        shadowLine: 'And here is a cute small bear!',
        shadowCn: '这儿还有一只可爱的小小熊！'
      }
    ],
    stories: [
      { id: 'st1', text: 'Draw with a crayon and a coloured pencil on the desk.', cn: '在书桌上用蜡笔和彩色铅笔画画。', keywords: ['crayon', 'coloured pencil'] },
      { id: 'st2', text: 'Use the clean rubber to fix a little mistake.', cn: '用干净的橡皮擦掉一点小失误。', keywords: ['rubber'] },
      { id: 'st3', text: 'Play the violin while the robot dances along!', cn: '拉起小提琴，机器人跟着一起跳舞！', keywords: ['violin', 'robot'] },
      { id: 'st4', text: 'A big bear and a small bear sit side by side.', cn: '一只大熊和一只小熊并排坐在一起。', keywords: ['big', 'small'] }
    ]
  },

  /* =====================================================================
     场景 4：Sunny park 阳光公园池塘（8 词 · 动物、动作与户外）
  ===================================================================== */
  {
    id: 'park',
    titleEn: 'Sunny park',
    titleCn: '阳光公园池塘',
    emoji: '🐸',
    badgeBg: '#D1FAE5',
    frameBg: '#E0F2FE',
    ambientSfx: 'bird',
    words: [
      {
        id: 'bird',
        word: 'bird',
        cn: '鸟',
        meaning: 'n. 小鸟；鸟儿',
        sfx: 'bird',
        chunks: [
          { text: 'b',  ipaUK: 'b',  ipaUS: 'b',   kind: 'c', phonemeKey: 'b', speakUK: 'buh', speakUS: 'buh' },
          { text: 'ir', ipaUK: 'ɜː', ipaUS: 'ɜːr', kind: 'v', pace: 'long', phonemeKey: 'er_long', speakUK: 'err', speakUS: 'err' },
          { text: 'd',  ipaUK: 'd',  ipaUS: 'd',   kind: 'c', phonemeKey: 'd', speakUK: 'duh', speakUS: 'duh' }
        ],
        shadowLine: 'Tweet, tweet! Look at the little blue bird!',
        shadowCn: '啾啾啾！看那只蓝色的小鸟！'
      },
      {
        id: 'fly',
        word: 'fly',
        cn: '飞',
        meaning: 'v. 飞；飞翔',
        sfx: 'bird',
        chunks: [
          { text: 'fl', ipaUK: 'fl', ipaUS: 'fl', kind: 'c', phonemeKey: 'fl', speakUK: 'fluh', speakUS: 'fluh' },
          { text: 'y',  ipaUK: 'aɪ', ipaUS: 'aɪ', kind: 'v', pace: 'long', phonemeKey: 'i_long', speakUK: 'eye', speakUS: 'eye' }
        ],
        shadowLine: 'Fly, fly! Fly high up in the blue sky!',
        shadowCn: '飞呀飞！高高飞在蓝天上！'
      },
      {
        id: 'frog',
        word: 'frog',
        cn: '青蛙',
        meaning: 'n. 青蛙',
        sfx: 'frog',
        chunks: [
          { text: 'fr', ipaUK: 'fr', ipaUS: 'fr', kind: 'c', phonemeKey: 'fr', speakUK: 'fruh', speakUS: 'fruh' },
          { text: 'o',  ipaUK: 'ɒ',  ipaUS: 'ɑː', kind: 'v', phonemeKey: 'o_short', speakUK: 'aw', speakUS: 'ah' },
          { text: 'g',  ipaUK: 'ɡ',  ipaUS: 'ɡ',  kind: 'c', phonemeKey: 'g', speakUK: 'guh', speakUS: 'guh' }
        ],
        shadowLine: 'Ribbit, ribbit! A green frog on a leaf!',
        shadowCn: '呱呱呱！荷叶上蹲着一只绿青蛙！'
      },
      {
        id: 'jump',
        word: 'jump',
        cn: '跳跃',
        meaning: 'v. 跳；跳跃',
        sfx: 'jump',
        chunks: [
          { text: 'j',  ipaUK: 'dʒ', ipaUS: 'dʒ', kind: 'c', phonemeKey: 'j', speakUK: 'juh', speakUS: 'juh' },
          { text: 'u',  ipaUK: 'ʌ',  ipaUS: 'ʌ',  kind: 'v', phonemeKey: 'u_short', speakUK: 'uh', speakUS: 'uh' },
          { text: 'mp', ipaUK: 'mp', ipaUS: 'mp', kind: 'c', phonemeKey: 'mp', speakUK: 'ump', speakUS: 'ump' }
        ],
        shadowLine: 'Boing, boing! Jump up very high!',
        shadowCn: '蹦蹦跳！高高地跳起来！'
      },
      {
        id: 'fish',
        word: 'fish',
        cn: '鱼',
        meaning: 'n. 鱼；小鱼',
        sfx: 'bubble',
        chunks: [
          { text: 'f',  ipaUK: 'f', ipaUS: 'f', kind: 'c', phonemeKey: 'f', acoustic: 'f', speakUK: 'fuh', speakUS: 'fuh' },
          { text: 'i',  ipaUK: 'ɪ', ipaUS: 'ɪ', kind: 'v', phonemeKey: 'i_short', speakUK: 'ih', speakUS: 'ih' },
          { text: 'sh', ipaUK: 'ʃ', ipaUS: 'ʃ', kind: 'c', phonemeKey: 'sh', acoustic: 'sh', speakUK: 'shh', speakUS: 'shh' }
        ],
        shadowLine: 'Blub, blub! A cute orange fish in the pond!',
        shadowCn: '咕噜咕噜！池塘里有只可爱的橙色小鱼！'
      },
      {
        id: 'swim',
        word: 'swim',
        cn: '游泳',
        meaning: 'v. 游泳',
        sfx: 'water',
        chunks: [
          { text: 'sw', ipaUK: 'sw', ipaUS: 'sw', kind: 'c', phonemeKey: 'sw', speakUK: 'swuh', speakUS: 'swuh' },
          { text: 'i',  ipaUK: 'ɪ',  ipaUS: 'ɪ',  kind: 'v', phonemeKey: 'i_short', speakUK: 'ih', speakUS: 'ih' },
          { text: 'm',  ipaUK: 'm',  ipaUS: 'm',  kind: 'c', phonemeKey: 'm', speakUK: 'mmm', speakUS: 'mmm' }
        ],
        shadowLine: 'Splash, splash! I can swim like a fish!',
        shadowCn: '哗啦啦！我能像小鱼一样游泳！'
      },
      {
        id: 'bike',
        word: 'bike',
        cn: '自行车',
        meaning: 'n. 自行车；单车',
        sfx: 'ding',
        chunks: [
          { text: 'b', ipaUK: 'b',  ipaUS: 'b',  kind: 'c', phonemeKey: 'b', speakUK: 'buh', speakUS: 'buh' },
          { text: 'i', ipaUK: 'aɪ', ipaUS: 'aɪ', kind: 'v', pace: 'long', phonemeKey: 'i_long', speakUK: 'eye', speakUS: 'eye' },
          { text: 'k', ipaUK: 'k',  ipaUS: 'k',  kind: 'c', phonemeKey: 'k', speakUK: 'kuh', speakUS: 'kuh' },
          { text: 'e', ipaUK: '',   ipaUS: '',   kind: 's', silent: true }
        ],
        shadowLine: 'Ring, ring! Ride my red bike in the park!',
        shadowCn: '叮铃铃！在公园里骑我的红色自行车！'
      },
      {
        id: 'run',
        word: 'run',
        cn: '跑',
        meaning: 'v. 跑；奔跑',
        sfx: 'chop',
        chunks: [
          { text: 'r', ipaUK: 'r', ipaUS: 'r', kind: 'c', phonemeKey: 'r', speakUK: 'ruh', speakUS: 'ruh' },
          { text: 'u', ipaUK: 'ʌ', ipaUS: 'ʌ', kind: 'v', phonemeKey: 'u_short', speakUK: 'uh', speakUS: 'uh' },
          { text: 'n', ipaUK: 'n', ipaUS: 'n', kind: 'c', phonemeKey: 'n', speakUK: 'nuh', speakUS: 'nuh' }
        ],
        shadowLine: 'Run, run, run! Run fast on the green grass!',
        shadowCn: '跑呀跑！在绿草地上飞快地奔跑！'
      }
    ],
    stories: [
      { id: 'p1', text: 'Look up! A happy bird can fly in the sky.', cn: '抬头看！一只快乐的小鸟在天空飞翔。', keywords: ['bird', 'fly'] },
      { id: 'p2', text: 'A green frog loves to jump on the big leaf.', cn: '一只绿青蛙喜欢在大荷叶上跳来跳去。', keywords: ['frog', 'jump'] },
      { id: 'p3', text: 'Watch the little fish swim in the clear pond.', cn: '看那条小鱼在清澈的池塘里游泳。', keywords: ['fish', 'swim'] },
      { id: 'p4', text: 'Ride a bike or run fast on the sunny grass!', cn: '在阳光草地上骑自行车，或者飞快地奔跑吧！', keywords: ['bike', 'run'] }
    ]
  }
];
