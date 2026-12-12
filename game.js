const T = 48;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const MONSTERS = {
  '1': { n: '粉紅啫喱', e: '🟣', hp: 20, atk: 15, def: 0 }
};
const ICON = { y:'🚪', b:'🚪', Y:'🔑', B:'🗝️', r:'🧪', u:'💙', a:'⚔️', d:'🛡️',
               '>':'🔼', '<':'🔽', H:'👒' };
const hero = { x:0, y:0, hp:100, atk:10, def:10, ky:0, kb:0 };
let floor = 0, maps = [], over = false;

maps = LEVELS.map(l => l.map.map(r => r.split('')));
(function findStart(){
  maps[0].forEach((row, y) => row.forEach((c, x) => {
    if (c === 'P') { hero.x = x; hero.y = y; row[x] = '.'; }
  }));
})();

function say(t){ document.getElementById('msg').textContent = t; }

function draw(){
  const m = maps[floor];
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '34px serif';
  m.forEach((row, y) => row.forEach((c, x) => {
    if (c === '#') { ctx.fillStyle = '#f8bbd0'; ctx.fillRect(x*T, y*T, T, T); }
    else if (c === 'y') { ctx.fillStyle = '#ffe082'; ctx.fillRect(x*T, y*T, T, T); }
    else if (c === 'b') { ctx.fillStyle = '#90caf9'; ctx.fillRect(x*T, y*T, T, T); }
    let e = ICON[c] || (MONSTERS[c] && MONSTERS[c].e);
    if (e && c !== 'y' && c !== 'b') ctx.fillText(e, x*T + T/2, y*T + T/2 + 2);
  }));
  ctx.fillText('👧🏾', hero.x*T + T/2, hero.y*T + T/2 + 2);
  document.getElementById('stats').textContent =
    `${LEVELS[floor].name}｜❤️${hero.hp} ⚔️${hero.atk} 🛡️${hero.def}｜🔑黃${hero.ky} 🗝️藍${hero.kb}`;
}

function fight(id){
  const mo = MONSTERS[id];
  const pd = hero.atk - mo.def, md = Math.max(0, mo.atk - hero.def);
  if (pd <= 0) { say(`打唔穿${mo.n}!先搵寶石變強啦`); return false; }
  const turns = Math.ceil(mo.hp / pd);
  const loss = (turns - 1) * md;
  if (loss >= hero.hp) { say(`打${mo.n}會輸(要蝕 ${loss} 血)!`); return false; }
  hero.hp -= loss;
  say(`打贏${mo.n}!蝕咗 ${loss} 血`);
  return true;
}

function move(dx, dy){
  if (over) return;
  const nx = hero.x + dx, ny = hero.y + dy, m = maps[floor];
  if (!m[ny] || !m[ny][nx]) return;
  const c = m[ny][nx];
  if (c === '#') return;
  if (c === 'y') { if (!hero.ky) { say('要黃鎖匙先開到門'); return; } hero.ky--; }
  else if (c === 'b') { if (!hero.kb) { say('要藍鎖匙先開到門'); return; } hero.kb--; }
  else if (MONSTERS[c]) { if (!fight(c)) return; }
  else if (c === 'Y') { hero.ky++; say('執到黃鎖匙'); }
  else if (c === 'B') { hero.kb++; say('執到藍鎖匙'); }
  else if (c === 'r') { hero.hp += 50; say('紅藥水 +50 血'); }
  else if (c === 'u') { hero.hp += 150; say('藍藥水 +150 血'); }
  else if (c === 'a') { hero.atk += 3; say('攻擊 +3'); }
  else if (c === 'd') { hero.def += 3; say('防禦 +3'); }
  else if (c === '>' || c === '<') {
    const to = floor + (c === '>' ? 1 : -1);
    if (!maps[to]) { say('前面未開放'); return; }
    floor = to;
    const back = c === '>' ? '<' : '>';
    maps[floor].forEach((row, y) => row.forEach((k, x) => {
      if (k === back) { hero.x = x; hero.y = y; }
    }));
    draw(); return;
  }
  else if (c === 'H') { over = true; say('🎉 搵返頂帽!Pinkie 返到屋企喇!'); }
  m[ny][nx] = '.';
  hero.x = nx; hero.y = ny;
  draw();
}

const KEYS = { ArrowUp:[0,-1], w:[0,-1], ArrowDown:[0,1], s:[0,1],
               ArrowLeft:[-1,0], a:[-1,0], ArrowRight:[1,0], d:[1,0] };
document.addEventListener('keydown', e => {
  const k = KEYS[e.key]; if (k) { e.preventDefault(); move(k[0], k[1]); }
});
const PAD = { up:[0,-1], down:[0,1], left:[-1,0], right:[1,0] };
document.querySelectorAll('#pad button').forEach(b =>
  b.onclick = () => move(...PAD[b.dataset.k]));
draw();
