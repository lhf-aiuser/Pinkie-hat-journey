// # 牆  . 地  P 起點  > 上樓  < 落樓
// y 黃門  b 藍門  Y 黃鎖匙  B 藍鎖匙
// r 紅藥水  u 藍藥水  a 攻擊寶石  d 防禦寶石
// 數字 = 怪物(見 game.js)  H = 頂帽

// ws 牆紋: brick 磚 / hedge 樹籬 / stripe 糖條 / crystal 水晶 / cloud 雲
// deco 地面裝飾: lamp flower lolli crystal gear shard cloud moon star
const THEMES = [
  { wall:'#90a4ae', ws:'brick',   roof:'#e57373', fa:'#f5f5f5', fb:'#eceff1', deco:'lamp'    },
  { wall:'#66bb6a', ws:'hedge',   roof:'#f48fb1', fa:'#f1f8e9', fb:'#e4f1d0', deco:'flower'  },
  { wall:'#f48fb1', ws:'stripe',  roof:'#ba68c8', fa:'#fff3e0', fb:'#ffe8cc', deco:'lolli'   },
  { wall:'#4dd0e1', ws:'crystal', roof:'#7e57c2', fa:'#e0f7fa', fb:'#d0f0f5', deco:'crystal' },
  { wall:'#a1887f', ws:'brick',   roof:'#8d6e63', fa:'#efebe9', fb:'#e4ddd9', deco:'gear'    },
  { wall:'#b0bec5', ws:'crystal', roof:'#78909c', fa:'#f3e5f5', fb:'#e8d5ee', deco:'shard'   },
  { wall:'#90caf9', ws:'cloud',   roof:'#ffffff', fa:'#e3f2fd', fb:'#d3e8fa', deco:'cloud'   },
  { wall:'#7e57c2', ws:'brick',   roof:'#ffd54f', fa:'#ede7f6', fb:'#e0d6f2', deco:'moon'    },
  { wall:'#4527a0', ws:'brick',   roof:'#311b92', fa:'#d1c4e9', fb:'#c5b6e2', deco:'star'    },
  { wall:'#ffb300', ws:'stripe',  roof:'#ff6f91', fa:'#fff8e1', fb:'#ffefc2', deco:'star'    }
];

const LEVELS = [
 { name: "第 1 層:落車站", map: [
  "###########",
  "#>..#..a..#",
  "#...#.....#",
  "##y###y####",
  "#Y..1..r..#",
  "#.........#",
  "#.d.....u.#",
  "#....1...Y#",
  "#....P....#",
  "#.........#",
  "###########"
 ]}
];
