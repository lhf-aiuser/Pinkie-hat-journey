const T = 48;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');

const MONSTERS = {
  '1': { n: '風團精', kind: 'wind', hp: 20, atk: 15, def: 0 }
};

const hero = { x: 0, y: 0, hp: 100, atk: 10, def: 10, ky: 0, kb: 0 };
let floor = 0, over = false;
let maps = LEVELS.map(l => l.map.map(r => r.split('')));

(function findStart() {
  maps[0].forEach((row, y) => row.forEach((c, x) => {
    if (c === 'P') { hero.x = x; hero.y = y; row[x] = '.'; }
  }));
})();

function say(t) { document.getElementById('msg').textContent = t; }

/* ---------- 繪圖工具 ---------- */
const SKIN = '#8d5a3b', HAIR = '#2b1a14';

function circ(x, y, r, f) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = f; ctx.fill();
}
function box(x, y, w, h, r, f) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = f; ctx.fill();
}
function poly(pts, f) {
  ctx.beginPath();
  pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.closePath(); ctx.fillStyle = f; ctx.fill();
}

function face(cx, cy, s) {
  circ(cx - 6 * s, cy, 2.6 * s, '#3e2723'); circ(cx + 6 * s, cy, 2.6 * s, '#3e2723');
  circ(cx - 5 * s, cy - s, s, '#fff'); circ(cx + 7 * s, cy - s, s, '#fff');
  circ(cx - 10 * s, cy + 4 * s, 2.6 * s, 'rgba(255,105,150,.55)');
  circ(cx + 10 * s, cy + 4 * s, 2.6 * s, 'rgba(255,105,150,.55)');
  ctx.beginPath(); ctx.arc(cx, cy + 3 * s, 3 * s, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 1.5; ctx.stroke();
}

/* ---------- Pinkie ---------- */
function drawPinkie(x, y) {
  const cx = x + T / 2, cy = y + T / 2;
  box(cx - 11, cy + 8, 22, 15, 6, '#ff6fa5');
  box(cx - 4, cy + 8, 8, 5, 2, '#fff');
  circ(cx - 19, cy + 6, 5, HAIR); circ(cx - 19, cy + 15, 4.5, HAIR);
  circ(cx + 19, cy + 6, 5, HAIR); circ(cx + 19, cy + 15, 4.5, HAIR);
  circ(cx - 19, cy + 21, 3, '#ff6fa5'); circ(cx + 19, cy + 21, 3, '#ff6fa5');
  circ(cx, cy - 2, 16, SKIN);
  ctx.beginPath(); ctx.arc(cx, cy - 4, 16.5, Math.PI, 0); ctx.fillStyle = HAIR; ctx.fill();
  circ(cx - 14, cy - 4, 4, HAIR); circ(cx + 14, cy - 4, 4, HAIR);
  circ(cx - 14, cy - 8, 3.5, '#ff6fa5'); circ(cx + 14, cy - 8, 3.5, '#ff6fa5');
  face(cx, cy - 1, 1);
}

/* ---------- 精靈怪獸 ---------- */
function magicCircle(cx, cy) {
  ctx.save();
  ctx.strokeStyle = 'rgba(244,143,177,.7)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * 4 * Math.PI / 5;
    ctx.lineTo(cx + 20 * Math.cos(a), cy + 20 * Math.sin(a));
  }
  ctx.closePath(); ctx.stroke();
  ctx.restore();
}

function drawSpirit(x, y, mo) {
  const cx = x + T / 2, cy = y + T / 2;
  magicCircle(cx, cy);
  const k = mo.kind;
  if (k === 'wind') {
    [[-9, 4], [0, -3], [9, 4]].forEach(p => circ(cx + p[0], cy + p[1], 11, '#b9f6ca'));
    box(cx - 18, cy + 2, 36, 12, 6, '#b9f6ca');
    ctx.beginPath(); ctx.arc(cx + 16, cy - 8, 5, 0, 4.5);
    ctx.strokeStyle = '#4db6ac'; ctx.lineWidth = 2; ctx.stroke();
  } else if (k === 'fire') {
    poly([[cx, cy - 18], [cx + 14, cy + 2], [cx + 10, cy + 14], [cx - 10, cy + 14], [cx - 14, cy + 2]], '#ff8a65');
    poly([[cx, cy - 6], [cx + 8, cy + 6], [cx + 5, cy + 14], [cx - 5, cy + 14], [cx - 8, cy + 6]], '#ffd54f');
  } else if (k === 'water') {
    poly([[cx, cy - 18], [cx + 14, cy + 4], [cx - 14, cy + 4]], '#81d4fa');
    circ(cx, cy + 6, 14, '#81d4fa'); circ(cx - 6, cy - 2, 3, 'rgba(255,255,255,.7)');
  } else if (k === 'flower') {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      circ(cx + 11 * Math.cos(a), cy + 11 * Math.sin(a), 8, '#f8bbd0');
    }
    circ(cx, cy, 10, '#fff59d');
  } else if (k === 'sleep') {
    circ(cx, cy + 2, 15, '#b39ddb'); circ(cx + 7, cy - 3, 13, '#e1bee7');
    ctx.fillStyle = '#7b1fa2'; ctx.font = '12px serif'; ctx.fillText('z', cx + 14, cy - 14);
  } else if (k === 'mirror') {
    poly([[cx, cy - 18], [cx + 13, cy], [cx, cy + 18], [cx - 13, cy]], '#cfd8dc');
    poly([[cx, cy - 18], [cx + 13, cy], [cx, cy]], 'rgba(255,255,255,.7)');
  } else if (k === 'shadow') {
    ctx.beginPath(); ctx.ellipse(cx, cy + 4, 17, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#5e35b1'; ctx.fill();
    poly([[cx - 14, cy - 6], [cx - 9, cy - 18], [cx - 3, cy - 8]], '#5e35b1');
    poly([[cx + 14, cy - 6], [cx + 9, cy - 18], [cx + 3, cy - 8]], '#5e35b1');
  } else if (k === 'light') {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      poly([[cx + 15 * Math.cos(a - .2), cy + 15 * Math.sin(a - .2)],
            [cx + 22 * Math.cos(a), cy + 22 * Math.sin(a)],
            [cx + 15 * Math.cos(a + .2), cy + 15 * Math.sin(a + .2)]], '#ffe082');
    }
    circ(cx, cy, 15, '#fff176');
  }
  face(cx, cy + 2, 0.9);
}

/* ---------- 道具、門、樓梯 ---------- */
function drawItem(c, x, y) {
  const cx = x + T / 2, cy = y + T / 2;
  if (c === 'y' || c === 'b') {
    const col = c === 'y' ? '#ffca28' : '#42a5f5';
    box(x + 5, y + 3, T - 10, T - 6, 8, col);
    box(x + 10, y + 8, T - 20, T - 16, 5, 'rgba(255,255,255,.35)');
    circ(cx + 6, cy + 2, 3, '#fff');
  } else if (c === 'Y' || c === 'B') {
    const col = c === 'Y' ? '#ffb300' : '#1e88e5';
    circ(cx - 8, cy - 4, 8, col); circ(cx - 8, cy - 4, 3.5, '#fff');
    box(cx - 3, cy - 6, 20, 5, 2, col);
    box(cx + 8, cy - 1, 4, 8, 1, col); box(cx + 14, cy - 1, 4, 6, 1, col);
  } else if (c === 'r' || c === 'u') {
    const col = c === 'r' ? '#ff5252' : '#448aff';
    box(cx - 5, cy - 16, 10, 8, 2, '#ddd'); box(cx - 8, cy - 18, 16, 4, 2, '#8d6e63');
    circ(cx, cy + 3, 13, 'rgba(255,255,255,.7)'); circ(cx, cy + 5, 10, col);
    circ(cx - 4, cy, 2.5, 'rgba(255,255,255,.8)');
  } else if (c === 'a' || c === 'd') {
    const col = c === 'a' ? '#ff4d6d' : '#29b6f6';
    poly([[cx, cy - 15], [cx + 14, cy - 3], [cx, cy + 15], [cx - 14, cy - 3]], col);
    poly([[cx, cy - 15], [cx + 14, cy - 3], [cx, cy - 3]], 'rgba(255,255,255,.4)');
  } else if (c === '>' || c === '<') {
    box(x + 4, y + 4, T - 8, T - 8, 8, '#ce93d8');
    const d = c === '>' ? -1 : 1;
    poly([[cx, cy + d * 12], [cx + 12, cy - d * 6], [cx - 12, cy - d * 6]], '#fff');
  } else if (c === 'H') {
    ctx.beginPath(); ctx.ellipse(cx, cy + 6, 20, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ff80ab'; ctx.fill();
    box(cx - 11, cy - 14, 22, 20, 7, '#ff80ab'); box(cx - 11, cy - 2, 22, 5, 0, '#fff');
    circ(cx + 7, cy - 4, 3, '#ffd54f');
  }
}

/* ---------- 主繪製 ---------- */
function draw() {
  const m = maps[floor];
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  m.forEach((row, y) => row.forEach((c, x) => {
    const px = x * T, py = y * T;
    ctx.fillStyle = (x + y) % 2 ? '#fff5f9' : '#ffe9f2';
    ctx.fillRect(px, py, T, T);
    if (c === '#') {
      box(px + 1, py + 1, T - 2, T - 2, 8, '#f06292');
      box(px + 4, py + 4, T - 8, 10, 5, 'rgba(255,255,255,.35)');
    } else if (MONSTERS[c]) drawSpirit(px, py, MONSTERS[c]);
    else drawItem(c, px, py);
  }));
  drawPinkie(hero.x * T, hero.y * T);
  document.getElementById('stats').innerHTML =
    `<span class="fl">✦ ${LEVELS[floor].name} ✦</span>` +
    `<span>❤️ ${hero.hp}</span><span>⚔️ ${hero.atk}</span><span>🛡️ ${hero.def}</span>` +
    `<span>🔑 ${hero.ky}</span><span>🗝️ ${hero.kb}</span>`;
}

/* ---------- 戰鬥 ---------- */
function fight(id) {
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

/* ---------- 移動 ---------- */
function move(dx, dy) {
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

/* ---------- 控制 ---------- */
const KEYS = {
  ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0]
};
document.addEventListener('keydown', e => {
  const k = KEYS[e.key];
  if (k) { e.preventDefault(); move(k[0], k[1]); }
});
const PAD = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
document.querySelectorAll('#pad button').forEach(b =>
  b.onclick = () => move(...PAD[b.dataset.k]));

draw();
