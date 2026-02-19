// ============================================================
//  NAVEGACIÓN
// ============================================================
function goTo(id) {
  const vid1 = document.getElementById('vid1');
  if (vid1 && !vid1.paused) {
    vid1.pause();
    vid1.currentTime = 0;
    const overlay = document.getElementById('vidOverlay1');
    if (overlay) overlay.style.display = 'flex';
    const music = document.getElementById('bgMusic');
    if (music && music.src) music.play().catch(() => {});
  }

  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  const target = document.getElementById(id);
  if (!target) return;
  target.style.display = 'block';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    target.classList.add('active');
    target.scrollTop = 0;
  }));
  onSectionEnter(id);
}

function onSectionEnter(id) {
  setStickersFor(id);
  if (id === 'sec-intro')  { buildStars('starsIntro', 100); buildShooting(); }
  if (id === 'sec-bday')   { spawnConfetti(); }
  if (id === 'sec-jorge')  { buildStars('skyFull', 160); }
  if (id === 'sec-letter') { buildStars('starsLetter', 120); }
  if (id === 'sec-rosita') { initRosita(); }
}

// ============================================================
//  ESTRELLAS
// ============================================================
function buildStars(containerId, count) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star-dot';
    const sz = Math.random() * 2.5 + .5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${(Math.random()*3).toFixed(2)}s;animation-duration:${(1.5+Math.random()*2.5).toFixed(2)}s;`;
    c.appendChild(s);
  }
}

function buildShooting() {
  const c = document.getElementById('shootingStars');
  if (!c) return;
  c.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('div');
    s.className = 'shooting';
    s.style.cssText = `top:${Math.random()*40}%;left:${Math.random()*60}%;animation-delay:${(Math.random()*6).toFixed(1)}s;animation-duration:${(2+Math.random()*2).toFixed(1)}s;opacity:${(0.4+Math.random()*0.6).toFixed(2)};`;
    c.appendChild(s);
  }
}

// ============================================================
//  CONFETTI
// ============================================================
function spawnConfetti() {
  const cc = document.getElementById('confettiLayer');
  const fl = document.getElementById('flowersLayer');
  if (!cc || !fl) return;
  cc.innerHTML = ''; fl.innerHTML = '';
  const colors = ['#ff85b3','#ce93d8','#ffe066','#a5d6a7','#fff','#ffb3d1','#c3b1e1'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('div');
    p.className = 'cp';
    p.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${6+Math.random()*9}px;height:${6+Math.random()*9}px;border-radius:${Math.random()>.5?'50%':'3px'};animation-duration:${2.5+Math.random()*3}s;animation-delay:${Math.random()*2}s;`;
    cc.appendChild(p);
  }
  const emojis = ['🌻','🌸','🌼','🌺','🌷','💗','✨'];
  for (let i = 0; i < 25; i++) {
    const f = document.createElement('div');
    f.className = 'fp';
    f.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    f.style.cssText = `left:${Math.random()*100}%;animation-duration:${3.5+Math.random()*4}s;animation-delay:${Math.random()*3}s;font-size:${1+Math.random()*1.2}rem;`;
    fl.appendChild(f);
  }
}

// ============================================================
//  STICKERS
// ============================================================
const STICKER_ROOT = 'assets/stickers/';
const STICKERS = {
  hello:     STICKER_ROOT + 'hello.png',
  hello2:    STICKER_ROOT + 'hello2.png',
  kuromi:    STICKER_ROOT + 'kuromi.png',
  kuromi2:   STICKER_ROOT + 'kuromi2.png',
  sunflower: STICKER_ROOT + 'sunflower.png',
  rosita:    STICKER_ROOT + 'rosita.png'
};

function makeSticker(src, left, top, cls, delay) {
  const img = document.createElement('img');
  img.className = 'sticker ' + (cls || '');
  img.src = src;
  img.style.left = left; img.style.top = top;
  img.style.animationDelay = (delay != null ? delay : (Math.random()*2).toFixed(1)) + 's';
  img.loading = 'lazy';
  img.onerror = () => { img.style.display = 'none'; };
  return img;
}

function setStickersFor(sectionId) {
  const layer = document.getElementById('stickersLayer');
  if (!layer) return;
  layer.innerHTML = '';
  if (sectionId === 'sec-rosita') return;

  const add = (key, left, top, cls, delay) =>
    layer.appendChild(makeSticker(STICKERS[key], left, top, cls, delay));

  if (sectionId !== 'sec-jorge') {
    add('sunflower', '4%',  '73%', 'small', 0);
    add('sunflower', '88%', '75%', 'small', 1.2);
  }

  if (sectionId === 'sec-intro') {
    add('hello',   '2%',  '10%', 'big',   0);
    add('kuromi',  '82%', '12%', 'big',   0.8);
    add('hello2',  '2%',  '55%', 'small', 1.4);
    add('kuromi2', '88%', '50%', 'small', 1.8);
  }

  if (sectionId === 'sec-bday') {
    add('hello',   '2%',  '10%', 'big',   0.2);
    add('kuromi',  '82%', '12%', 'big',   1.0);
    add('hello2',  '2%',  '55%', 'small', 1.6);
    add('rosita',  '44%', '2%',  'small', 0.5);
  }

  if (sectionId === 'sec-timeline') {
    add('rosita',  '2%',  '6%',  'small', 0.3);
    add('hello',   '88%', '6%',  'small', 1.0);
    add('kuromi2', '2%',  '55%', 'small', 1.5);
    add('hello2',  '88%', '55%', 'small', 1.9);
  }

  if (sectionId === 'sec-gallery') {
    add('hello',   '2%',  '8%',  'small', 0);
    add('kuromi',  '88%', '8%',  'small', 0.7);
    add('kuromi2', '2%',  '60%', 'small', 1.3);
    add('hello2',  '88%', '60%', 'small', 1.7);
  }

  if (sectionId === 'sec-game') {
    add('hello2',  '2%',  '10%', 'small', 0.4);
    add('kuromi2', '88%', '10%', 'small', 1.0);
  }

  if (sectionId === 'sec-19') {
    add('hello',   '2%',  '14%', 'small', 0);
    add('kuromi',  '88%', '14%', 'small', 0.9);
    add('hello2',  '2%',  '60%', 'small', 1.4);
    add('kuromi2', '88%', '60%', 'small', 1.8);
    add('sunflower','44%', '2%', 'small', 0.4);
  }

  if (sectionId === 'sec-letter') {
    add('hello',   '3%',  '14%', 'small', 0.2);
    add('kuromi',  '87%', '14%', 'small', 1.1);
    add('hello2',  '3%',  '60%', 'small', 1.5);
    add('kuromi2', '87%', '60%', 'small', 1.9);
  }
}

// ============================================================
//  GALERÍA
// ============================================================
function openLB(src) { const lb=document.getElementById('lightbox'); document.getElementById('lb-img').src=src; lb.classList.add('show'); }
function closeLB()   { document.getElementById('lightbox').classList.remove('show'); }

function playVid(id, overlayId) {
  const v = document.getElementById(id);
  const o = document.getElementById(overlayId);
  if (v) v.play();
  if (o) o.style.display = 'none';
}

function toggleGalVideo(id, btn) {
  const v = document.getElementById(id);
  if (!v) return;
  if (v.paused) {
    v.muted = false;
    v.volume = 1;
    v.play().catch(() => { v.muted = true; v.play(); });
    btn.classList.add('playing');
  } else {
    v.pause();
    btn.classList.remove('playing');
  }
}

// ============================================================
//  CARTA
// ============================================================
function openEnv() {
  const scene = document.getElementById('envScene');
  if (scene.classList.contains('opened')) return;
  scene.classList.add('opened');
  setTimeout(() => {
    document.getElementById('envWrap').style.display = 'none';
    document.getElementById('letterReveal').classList.add('show');
  }, 700);
}

// ============================================================
//  MÚSICA
// ============================================================
let musicPlaying  = false;
let musicUnlocked = false;
const music = document.getElementById('bgMusic');

function unlockAndPlay() {
  if (musicUnlocked) return;
  musicUnlocked = true;
  const p = music.play();
  if (p !== undefined) {
    p.then(() => { musicPlaying = true; updateMusicUI(); })
     .catch(() => {
       try {
         const ac = new (window.AudioContext||window.webkitAudioContext)();
         const buf = ac.createBuffer(1,1,22050);
         const src = ac.createBufferSource();
         src.buffer = buf; src.connect(ac.destination); src.start(0);
         ac.resume().then(() => music.play().then(()=>{ musicPlaying=true; updateMusicUI(); }).catch(()=>{}));
       } catch(e){}
     });
  }
}

function updateMusicUI() {
  document.getElementById('musicIcon').textContent = musicPlaying ? '🎵' : '🔇';
  document.getElementById('musicFab').classList.toggle('paused', !musicPlaying);
}

function toggleMusic() {
  if (!musicUnlocked) { unlockAndPlay(); return; }
  if (musicPlaying) { music.pause(); musicPlaying = false; }
  else { music.play().then(()=>{ musicPlaying=true; }).catch(()=>{}); }
  updateMusicUI();
}

// ============================================================
//  19 RAZONES
// ============================================================
const reasons = [
  "Te amaré tanto más porque me encantan tus ojos.",
  "Te amaré tanto más porque tu sonrisa me llenaba de vida.",
  "Te amaré tanto más porque verte maquillar era la manera más linda de gastar mi tiempo.",
  "Te amaré tanto más porque tomarte de la mano se sentía mi lugar seguro.",
  "Te amaré tanto más porque a tu lado fueron mis primeras veces en todo.",
  "Te amaré tanto más porque tenerte a mi lado se sentía como un sueño.",
  "Te amaré tanto más porque escucharte contarme tus sueños era tan entretenido que era mi plan favorito.",
  "Te amaré tanto más porque ir a comer papitas contigo y ver tu bailecito de felicidad era como una recarga de energía a mi vida.",
  "Te amaré tanto más porque verte cerrar tus ojitos y hacer ese gesto que me encanta siempre fue como estar atrapado en un 'me encantas tantooo' que no te decía.",
  "Te amaré tanto más porque hacerte parte de mi vida fue de lo mejor que pude vivir.",
  "Te amaré tanto más porque amé tu primer abrazo esa noche que te acompañé por copias, y desde ese momento se volvieron mis favoritos en el mundo.",
  "Te amaré tanto más porque estuve en momentos lindos de tu vida y verte ahí siendo feliz simplemente me hizo muy feliz.",
  "Te amaré tanto más porque por ti, por sacarte una sonrisa y verte feliz, aprendí a hacer tus pastas favoritas.",
  "Te amaré tanto más porque estar contigo por horas era escapar de este mundo a un lugar donde solo estábamos tú y yo.",
  "Te amaré tanto más porque sencillamente besarte, sentirte cerca… fue y tal vez sigue siendo la sensación más mágica que he sentido.",
  "Te amaré tanto más porque a tu lado me sentía invencible.",
  "Te amaré tanto más porque eres todo lo que algún día soñé.",
  "Te amaré tanto más porque eres tú... y ya.",
  "Te amaré tanto más porque siempre serás mi AMIGUITA."
];

let remaining = [...reasons], shownCount = 0;

function spinReason() {
  const card=document.getElementById('reasonCard'), t=document.getElementById('reasonTitle'),
        p=document.getElementById('reasonText'), prog=document.getElementById('reasonProgress'),
        btn=document.getElementById('spinBtn');
  if (!card||!t||!p) return;
  if (remaining.length===0) { t.textContent='Se acabaron las 19…'; p.innerHTML='Y aún así, te seguiría queriendo igual. 🤍'; if(btn){btn.disabled=true;btn.style.opacity=.5;} return; }
  if (btn) btn.disabled=true;
  const snd=document.getElementById('spinSound'); if(snd){snd.currentTime=0;snd.play().catch(()=>{});}
  card.classList.remove('reveal'); void card.offsetWidth; card.classList.add('spinning');
  const idx=Math.floor(Math.random()*remaining.length), picked=remaining.splice(idx,1)[0];
  setTimeout(()=>{ shownCount++; t.textContent='Razón '+shownCount; p.textContent=picked; prog.textContent=shownCount+' / 19'; card.classList.remove('spinning'); void card.offsetWidth; card.classList.add('reveal'); if(btn)btn.disabled=false; }, 900);
}

function resetReasons() {
  remaining=[...reasons]; shownCount=0;
  const card=document.getElementById('reasonCard'), t=document.getElementById('reasonTitle'),
        p=document.getElementById('reasonText'), prog=document.getElementById('reasonProgress'), btn=document.getElementById('spinBtn');
  if(card)card.classList.remove('spinning','reveal');
  if(t)t.textContent='Lista para girar…';
  if(p)p.innerHTML='Cuando salga una razón, léela despacio.<br>Es de esas que se quedan.';
  if(prog)prog.textContent='0 / 19';
  if(btn){btn.disabled=false;btn.style.opacity=1;}
}

// ============================================================
//  INTRO
// ============================================================
function skipIntro() {
  const overlay = document.getElementById('videoIntro');
  if (!overlay) return;
  const audio = document.getElementById('introVideo');
  if (audio) audio.pause();
  overlay.classList.add('fade-out');
  setTimeout(() => {
    overlay.remove();
    unlockAndPlay();
  }, 1200);
}

function startIntroVideo() {
  const readyScreen = document.getElementById('readyScreen');
  const audio       = document.getElementById('introVideo');
  const visual      = document.getElementById('introVisual');
  if (!audio) return;

  readyScreen.classList.add('fade-out');
  setTimeout(() => readyScreen.style.display = 'none', 800);

  visual.style.display = 'flex';
  spawnIvParticles();

  audio.currentTime = 0;
  audio.volume      = 1;
  audio.muted       = false;
  audio.playsInline = true;

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => { setTimeout(skipIntro, 5000); })
      .catch(() => {
        audio.muted = true;
        audio.play()
          .then(() => { audio.muted = false; setTimeout(skipIntro, 5000); })
          .catch(() => { setTimeout(skipIntro, 5000); });
      });
  }

  audio.addEventListener('ended', skipIntro, { once: true });
}

function spawnIvParticles() {
  const container = document.getElementById('ivParticles');
  if (!container) return;
  const emojis = ['🌸','✨','🤍','🌷','💗','⭐','🌺','🌼'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'iv-p';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.cssText = `left:${Math.random()*100}%;bottom:-20px;animation-duration:${3+Math.random()*3}s;animation-delay:${Math.random()*4}s;font-size:${0.8+Math.random()*1.2}rem;`;
    container.appendChild(p);
  }
}

// ============================================================
//  NOTA FINAL
// ============================================================
function reiniciarTodo() {
  const nota = document.getElementById('notaFinal');
  if (nota) {
    nota.style.opacity = '1';
    nota.style.pointerEvents = 'all';
    const scroll = nota.querySelector('.nota-scroll');
    if (scroll) scroll.scrollTop = 0;
  }
}

function cerrarNota() {
  const nota = document.getElementById('notaFinal');
  if (nota) {
    nota.style.opacity = '0';
    nota.style.pointerEvents = 'none';
  }

  // Mostrar cupón
  const cupon = document.getElementById('cuponOverlay');
  if (cupon) {
    cupon.style.opacity = '1';
    cupon.style.pointerEvents = 'all';
  }
}

function guardarCupon() {
  location.reload();
}

// ============================================================
//  INIT
// ============================================================
window.addEventListener('load', () => {
  const c = document.getElementById('readyStars');
  if (c) {
    for (let i = 0; i < 80; i++) {
      const s = document.createElement('div');
      s.className = 'star-dot';
      const sz = Math.random() * 2.5 + .5;
      s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${(Math.random()*3).toFixed(2)}s;animation-duration:${(1.5+Math.random()*2.5).toFixed(2)}s;`;
      c.appendChild(s);
    }
  }

  buildStars('starsIntro', 100);
  buildShooting();
  setStickersFor('sec-intro');
});
