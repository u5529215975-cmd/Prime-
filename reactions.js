const EMOJI = '❤️ 👍 🔥 😂 😮 😢 👎 🥰 😍 🤩 😎 🤔 😁 😅 🤣 😊 😉 😘 😭 😡 🤯 😱 🥳 🙏 👏 💪 🤝 👌 ✌️ 🤞 🫶 💔 💯 ✨ ⭐ 🎉 💰 💵 🚗 🏎️ 🍾 🥂 🌹 🐐 👀 🫡 😴 🤪 😏 🙌 💋 🖤 💜 💙 🤍 🧡 💚 ⚡ 🌟'.split(' ');
const rxCss = document.createElement('style');
rxCss.textContent = `
.rx{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.p .rx{padding:6px 12px 0}
.rx button{border:0;border-radius:14px;padding:3px 9px;background:rgba(255,255,255,.12);color:#fff;font-size:14px;width:auto;margin:0;font-weight:400}
.rx button.on{background:#00adb5}
.epick{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.55);display:flex;align-items:flex-end}
.epick div{width:100%;max-height:50vh;overflow:auto;background:#17212b;border-radius:18px 18px 0 0;padding:14px;display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
.epick button{border:0;background:none;font-size:26px;padding:4px;width:auto;margin:0}
.epick .own{grid-column:1/-1;font-size:16px;color:#4fd1d9;padding:12px}`;
document.head.append(rxCss);
function pickEmoji(done){
  const sheet = document.createElement('div');
  sheet.className = 'epick';
  sheet.onclick = e => { if(e.target === sheet) sheet.remove(); };
  const box = document.createElement('div');
  EMOJI.forEach(e => {
    const b = document.createElement('button');
    b.textContent = e;
    b.onclick = () => { sheet.remove(); done(e); };
    box.append(b);
  });
  const own = document.createElement('button');
  own.className = 'own';
  own.textContent = '✏️ Любой другой эмодзи';
  own.onclick = () => {
    const v = (prompt('Вставьте эмодзи с клавиатуры') || '').trim();
    if(v && /\p{Extended_Pictographic}/u.test(v) && [...v].length <= 12){ sheet.remove(); done(v); }
  };
  box.append(own);
  sheet.append(box);
  document.body.append(sheet);
}
function reactionBar(items, mine, toggle){
  const bar = document.createElement('div');
  bar.className = 'rx';
  const counts = new Map();
  items.forEach(e => counts.set(e, (counts.get(e) || 0) + 1));
  counts.forEach((n, e) => {
    const b = document.createElement('button');
    b.textContent = e + ' ' + n;
    if(e === mine) b.className = 'on';
    b.onclick = () => toggle(e);
    bar.append(b);
  });
  const add = document.createElement('button');
  add.textContent = '＋';
  add.onclick = () => pickEmoji(toggle);
  bar.append(add);
  return bar;
}