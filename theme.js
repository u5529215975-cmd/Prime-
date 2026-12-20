const path = location.pathname;
const T = { bubble:'#7c4dff', line:'#9b8cff', pattern:'cars', ...JSON.parse(localStorage.getItem('vibe_theme') || '{}') };
const ICONS = {
  cars:[
    '<path d="M-30 5V0C-30-3-26-4-22-5-17-9-10-12-2-12 6-12 11-8 16-5L26-3C29-2 30 0 30 3V5H24A5 5 0 0 0 14 5H-14A5 5 0 0 0-24 5Z"/><path d="M-15-6L-1-10.5C5-10.5 9-8 12-6Z"/><circle cx="-19" cy="5" r="4"/><circle cx="19" cy="5" r="4"/><circle cx="26" cy="-1" r="1.5"/>',
    '<circle r="11"/><circle r="3"/><path d="M-11 0H-3M3 0H11M0 3V11"/>',
    '<circle r="11"/><circle r="4"/><path d="M0-11V-4M0 4V11M-11 0H-4M4 0H11M-8-8L-3-3M3 3L8 8M8-8L3-3M-3 3L-8 8"/>',
    '<path d="M-12 6A12 12 0 1 1 12 6Z"/><path d="M0 4L6-6"/>'],
  hearts:[
    '<path d="M0 12C-16-2-4-15 0-5 4-15 16-2 0 12Z"/>',
    '<rect x="-13" y="-9" width="26" height="18" rx="2"/><path d="M-13-9L0 2 13-9"/>',
    '<path d="M-13-9H13V5H-2L-8 11V5H-13Z"/>',
    '<circle r="3"/><circle cy="-8" r="4.5"/><circle cx="8" cy="-2" r="4.5"/><circle cx="5" cy="7" r="4.5"/><circle cx="-5" cy="7" r="4.5"/><circle cx="-8" cy="-2" r="4.5"/>'],
  stars:[
    '<path d="M0-12L3.5-3.7 12.5-3.7 5.3 1.8 8 10.5 0 5.3-8 10.5-5.3 1.8-12.5-3.7-3.5-3.7Z"/>',
    '<path d="M6-11A12 12 0 1 0 11 5 9 9 0 0 1 6-11Z"/>',
    '<path d="M0-13C1-5 5-1 13 0 5 1 1 5 0 13-1 5-5 1-13 0-5-1-1-5 0-13Z"/>',
    '<circle r="7"/><ellipse rx="15" ry="4.5" transform="rotate(-20)"/>'],
  money:[
    '<circle r="11"/><circle r="7.5"/><path d="M0-5V5M-3-2.5C-3-5 3-5 3-2.5S-3 .5-3 2.5C-3 5 3 5 3 2.5"/>',
    '<rect x="-15" y="-8" width="30" height="16" rx="2"/><circle r="4"/><path d="M-11-4V4M11-4V4"/>',
    '<path d="M-12-4L-6-10H6L12-4 0 11Z"/><path d="M-12-4H12M-3-4L0 11M3-4L0 11M-6-10L-3-4M6-10L3-4"/>',
    '<path d="M-5-10H5L3-6H-3Z"/><path d="M-3-6C-14 0-12 11 0 11S14 0 3-6"/><path d="M0-3V7"/>']
};
const SLOTS = [[40,30,-8],[110,24,10],[172,36,-6],[60,96,16],[130,92,-12],[34,164,8],[100,158,-16],[168,154,12]];
function tile(){
  const set = ICONS[T.pattern];
  const items = SLOTS.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${set[i % 4]}</g>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><g fill="none" stroke="${T.line}" stroke-opacity=".32" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${items}</g></svg>`;
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}
const css = document.createElement('style');
document.head.append(css);
const wall = path.includes('famchat') ? 'body' : '#log';
function apply(){
  css.textContent = `
body{background:#000!important;font-family:-apple-system,"SF Pro Text",Helvetica,sans-serif!important}
header,.row,footer,nav{background:#000!important;border-color:#1c1c1e!important}
.chat{position:relative;border-bottom:0!important}
.chat::after{content:"";position:absolute;left:74px;right:0;bottom:0;border-bottom:1px solid #1c1c1e}
.info div:first-child{color:#fff!important;font-weight:600;font-size:17px}
${wall}{background-color:#000!important;background-image:${tile()}!important;background-size:200px}
#log{padding:6px 8px!important}
.m{background:#1c1c1e!important;margin-top:3px!important;padding:6px 11px!important;border-radius:18px 18px 18px 5px!important}
.me{background:${T.bubble}!important;border-radius:18px 18px 5px 18px!important}
.p{background:rgba(28,28,30,.92)!important}
.me small::after{content:" ✓✓"}`;
}
apply();

if(path.includes('profile')){
  const box = document.createElement('div');
  box.style.cssText = 'margin:30px 0 90px;text-align:center;color:#fff';
  box.innerHTML = `<h3>Настройки чата</h3>
<div>Цвет моих сообщений <input type="color" id="c1" style="width:60px;height:40px;padding:0;margin:6px"></div>
<div>Цвет рисунка <input type="color" id="c2" style="width:60px;height:40px;padding:0;margin:6px"></div>
<div id="pats"></div>
<div id="pv" style="height:130px;border-radius:14px;margin-top:12px;padding:12px;text-align:right"><span style="display:inline-block;padding:8px 14px;border-radius:18px;color:#fff" id="bb">Привет! ✓✓</span></div>`;
  document.body.append(box);
  const $ = id => document.getElementById(id);
  function paint(){
    localStorage.setItem('vibe_theme', JSON.stringify(T));
    apply();
    $('pv').style.cssText += ';background-color:#000;background-image:' + tile() + ';background-size:200px';
    $('bb').style.background = T.bubble;
  }
  $('c1').value = T.bubble; $('c2').value = T.line;
  $('c1').oninput = e => { T.bubble = e.target.value; paint(); };
  $('c2').oninput = e => { T.line = e.target.value; paint(); };
  Object.entries({cars:'🚗', hearts:'❤️', stars:'⭐', money:'💵'}).forEach(([k, icon]) => {
    const b = document.createElement('button');
    b.textContent = icon;
    b.style.cssText = 'width:22%;margin:3px';
    b.onclick = () => { T.pattern = k; paint(); };
    $('pats').append(b);
  });
  paint();
}
const photoCss = document.createElement('style');
photoCss.textContent = `
.p img,.p video{max-width:220px;max-height:260px;object-fit:cover;border-radius:12px;margin-top:4px}
.p img{cursor:pointer}
.p{width:fit-content;max-width:85%;min-width:130px}
.viewer{position:fixed;inset:0;background:#000;z-index:100;display:flex;align-items:center;justify-content:center}
.viewer img{max-width:100%;max-height:100%;object-fit:contain}
.viewer button{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;width:auto;padding:6px 16px;border-radius:20px;background:rgba(255,255,255,.18);color:#fff;font-size:22px;border:0}`;
document.head.append(photoCss);
document.addEventListener('click', e => {
  const img = e.target;
  if(img.tagName !== 'IMG' || !img.closest('.p')) return;
  const viewer = document.createElement('div');
  viewer.className = 'viewer';
  const big = document.createElement('img');
  big.src = img.src;
  const back = document.createElement('button');
  back.textContent = '←';
  back.onclick = () => viewer.remove();
  viewer.onclick = ev => { if(ev.target === viewer) viewer.remove(); };
  viewer.append(big, back);
  document.body.append(viewer);
});