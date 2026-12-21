const $ = selector => document.querySelector(selector);
const projects = [
  ['Re:start','Re-start','#dbe6ff','Розробляв функції мобільного банкінгу для керування картками, бюджетом і автоматичними заощадженнями. Інтегрував Socure та Veriff для перевірки особи.','I built mobile banking features for card management, budgeting and automatic savings. I integrated Socure and Veriff for identity verification.'],
  ['OK Trip AI','OK-Trip-AI','#dedafa','Створив конструктор маршрутів із Google Maps і багатомовні аудіогіди. Виніс складні обчислення в окремі ізоляти Dart, щоб інтерфейс працював плавніше.','I built an itinerary planner with Google Maps and multilingual audio guides. I moved heavy calculations into Dart isolates to keep the interface responsive.'],
  ['Alongside','Alongside-world','#f7dfcc','Працював над мобільним застосунком Alongside, а також над клієнтською та серверною частинами продукту.','I contributed to the Alongside mobile app and worked across the frontend and backend.'],
  ['CSS Coin','CSS-Coin','#bcf2df','Брав участь у розробці мобільного застосунку CSS Coin як Flutter-розробник.','I worked on the CSS Coin mobile app as a Flutter developer.']
];
let en = false;
const dialog = $('dialog');
for (const [title,file,color,ua,english] of projects) {
  const button = document.createElement('button');
  button.className = 'card';
  const images = [1,2].map(i => `<img loading="lazy" src="assets/${file}-${i}.jpg" alt="${title} ${i}">`).join('');
  button.innerHTML = `<span class="cover" aria-hidden="true" style="background:${color}">${images}</span><span class="caption">${title}</span>`;
  button.onclick = () => {
    $('#project-title').textContent = title;
    $('dialog p').textContent = en ? english : ua;
    $('.shots').innerHTML = images;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  $('.grid').append(button);
}
dialog.onclick = e => {
  const box = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) dialog.close();
};
const nav = $('nav');
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e => {if (!e.target.closest('#menu')) toggleMenu(false)});
document.addEventListener('keydown',e => {if(e.key === 'Escape') toggleMenu(false)});
const storage = {
  get(key){try{return localStorage.getItem('vf-'+key)}catch{}},
  set(key,value){try{localStorage.setItem('vf-'+key,value)}catch{}}
};
const bubble = $('.bubble');
let timer;
function language(english) {
  clearTimeout(timer);
  en = english;
  document.documentElement.lang = en ? 'en' : 'uk';
  $('#lang').firstChild.nodeValue = en ? 'EN ' : 'UA ';
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.ua ??= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.ua;
  });
  $('#theme').ariaLabel = en ? 'Dark mode' : 'Темна тема';
  $('#copy').ariaLabel = en ? 'Copy email' : 'Скопіювати пошту';
  $('.art').ariaLabel = en ? 'Pet the cat' : 'Погладити кота';
}
language(storage.get('language') === 'en');
$('#lang').onclick = () => {language(!en);storage.set('language',document.documentElement.lang)};
const moon = $('#theme').innerHTML;
function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').setAttribute('aria-pressed',dark);
  $('#theme').innerHTML = dark ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>' : moon;
}
theme(storage.get('theme') === 'dark');
$('#theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  theme(dark);
  storage.set('theme',dark ? 'dark' : 'light');
};
$('.art').onclick = () => {
  clearTimeout(timer);
  bubble.textContent = en ? 'Purr!' : 'Мур!';
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = '♥';
  $('.art').append(heart);
  setTimeout(()=>heart.remove(),1000);
  timer = setTimeout(()=>bubble.textContent = en ? bubble.dataset.en : bubble.dataset.ua,1700);
};
$('#copy').onclick = async () => {
  const status = $('[role=status]');
  try {
    await navigator.clipboard.writeText($('.email').textContent);
    status.textContent = en ? 'Copied!' : 'Скопійовано!';
  } catch {
    getSelection().selectAllChildren($('.email'));
    status.textContent = en ? 'Press Ctrl+C or ⌘C' : 'Натисни Ctrl+C або ⌘C';
  }
  setTimeout(()=>status.textContent='',3000);
};

// A browser-only LED display. Each 8 × 8 tile has its own gutter.
{
  const canvas = $('.console canvas');
  const ctx = canvas.getContext('2d');
  const run = $('#run');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  let visible = false;
  let head = 30, active = false, phase = 0, frame;
  const route = [];
  const points = [[1,1],[9,1],[9,4],[4,4],[4,7],[13,7],[13,2],[18,2],[18,8],[1,8],[1,1]];
  let [x,y] = points[0];
  for(const [tx,ty] of points.slice(1)){
    while(x!==tx || y!==ty){
      route.push([x,y]);
      x+=Math.sign(tx-x);
      y+=Math.sign(ty-y);
    }
  }
  function dot(x,y,color){
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.arc(28+36*x+20*Math.floor(x/5),28+36*y+20*Math.floor(y/5),14,0,Math.PI*2);
    ctx.fill();
  }
  function draw(){
    for(let y=0;y<10;y++) for(let x=0;x<20;x++){
      const arrow = (x+Math.abs(y%5-2)+5-phase)%5===3;
      dot(x,y,active && arrow?'#ffdd71':'#212c44');
    }
    if(active) return;
    dot(...route[(Math.floor(head/10)*10+10)%route.length],'#ff5267');
    for(let i=21;i>=0;i--){
      dot(...route[(head-i+route.length)%route.length],i===0?'#fff':`hsl(${154+i*3} 96% ${64-i*1.4}%)`);
    }
  }
  function schedule(){
    clearInterval(frame);
    $('.console').classList.toggle('active',active);
    run.setAttribute('aria-pressed',playing);
    $('#push').disabled=active;
    $('#reset').disabled=!active;
    draw();
    if(!visible || document.hidden || !playing) return;
    frame=setInterval(()=>{
      if(active) phase=(phase+1)%5;
      else head=(head+1)%route.length;
      draw();
    },active?170:120);
  }
  run.onclick=()=>{playing=!playing;schedule()};
  $('#push').onclick=()=>{active=true;phase=0;schedule()};
  $('#reset').onclick=()=>{active=false;schedule()};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(canvas);
  document.addEventListener('visibilitychange',schedule);
  schedule();
}
