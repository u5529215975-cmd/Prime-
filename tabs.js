const p = location.pathname;
const page = p.includes('feed') ? 0 : p.includes('profile') ? 3 : p.includes('fam') ? 2 : 1;
const style = document.createElement('style');
style.textContent = `
body{padding-bottom:90px!important}
footer{bottom:64px!important}
nav{position:fixed;left:0;right:0;bottom:0;height:64px;display:flex;background:#17212b;z-index:10}
nav a{flex:1;display:flex;align-items:center;justify-content:center;color:#8a9aa9;text-decoration:none;font-weight:600;font-size:14px}
nav a.on{color:#4fd1d9}
`;
if(document.querySelector('footer')) style.textContent += 'body{padding-bottom:200px!important}';
document.head.append(style);
const nav = document.createElement('nav');
[['feed.html','🎬 Лента'],['index.html','💬 Чаты'],['family.html','👨‍👩‍👧 Семья'],['profile.html','👤 Профиль']].forEach(([href, text], i) => {
  const a = document.createElement('a');
  a.href = href; a.textContent = text;
  if(i === page) a.className = 'on';
  nav.append(a);
});
document.body.append(nav);