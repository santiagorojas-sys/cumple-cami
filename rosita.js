// ============================================================
//  ROSITA FRESITA — Animación completa
// ============================================================

// ---- Los mensajes de los globos de diálogo ----
const rositaMessages = [
  {
    emoji: '⭐',
    text: '¡Feliz cumpleaños a mi estrellita, la que ilumina y brilla más en todo el sistema solar!'
  },
  {
    emoji: '🍑',
    text: '¡Feliz cumpleaños a la niña de los cachetes más lindos que jamás he tenido el privilegio de NO morder jsjs!'
  },
  {
    emoji: '✨',
    text: '¡Feliz cumpleaños a la princesa que lleva esos lunares tan lindos en esa hermosa carita! Cada uno es perfecto, igual que tú.'
  },
  {
    emoji: '💪',
    text: '¡Feliz cumpleaños, guerrera! Porque eres una mujer increíble, fuerte y valiente, de esas que el mundo necesita más.'
  },
  {
    emoji: '🌻',
    text: '¡Feliz cumpleaños a la niña que hacía su bailecito de felicidad al ver papitas! Nunca dejes de hacer ese baile. Es la cosa más linda del mundo.'
  },
  {
    emoji: '🌙',
    text: '¡Feliz cumpleaños a la que me hizo mirar al cielo diferente! Donde Jorge brille, allá está guardado todo el amor que te tengo.'
  },
  {
    emoji: '🍕',
    text: '¡Feliz cumpleaños a la pizza de mi vida! A la que me hizo reír, crecer y querer ser mejor versión de mí mismo todos los días.'
  }
];

// ---- Estado interno ----
let rositaStep     = 0;  // 0=TV, 1=corriendo, 2..N=paradas, N+1=loquito, N+2=glitch
let rositaRunning  = false;
let petalInterval  = null;

const STOPS = [18, 45, 72]; // % left donde para (3 paradas)

// ---- Entrada a la sección ----
function initRosita() {
  rositaStep = 0;
  rositaRunning = false;

  const sprite  = document.getElementById('rositaSprite');
  const tvWrap  = document.getElementById('tvWrap');
  const tvScr   = document.getElementById('tvScreen');
  const crack   = document.getElementById('tvCrack');
  const bubble  = document.getElementById('speechBubble');
  const farewell= document.getElementById('loquitoFarewell');
  const glitch  = document.getElementById('finalGlitch');

  // Reset
  sprite.style.left = '-120px';
  sprite.style.transition = 'left 1.2s cubic-bezier(.25,.46,.45,.94)';
  sprite.className = 'rosita-sprite';
  tvWrap.className = 'tv-wrap';
  tvScr.className  = 'tv-screen';
  crack.className  = 'tv-crack';
  bubble.className = 'speech-bubble';
  farewell.className = 'loquito-farewell';
  glitch.className = 'final-glitch-overlay';
  clearPetals();

  // ---- PASO 1: TV glitchea ----
  setTimeout(() => {
    tvScr.classList.add('glitching');
    crack.classList.add('show');
  }, 800);

  // ---- PASO 2: Rosita rompe y sale ----
  setTimeout(() => {
    tvWrap.classList.add('hidden');
    rositaStart();
  }, 2400);
}

function rositaStart() {
  const sprite = document.getElementById('rositaSprite');

  // Sale desde el centro del TV
  sprite.style.transition = 'none';
  sprite.style.left = 'calc(50% - 70px)';

  // Efecto explosivo al salir
  sprite.style.transform = 'scale(1.4)';
  setTimeout(() => { sprite.style.transform = ''; }, 250);

  sprite.classList.add('running');
  petalInterval = setInterval(dropPetal, 120);
  rositaRunning = true;
  rositaStep = 1;

  // Pequeña pausa para que se vea saliendo del TV, luego corre
  setTimeout(() => {
    sprite.style.transition = 'left 1.4s cubic-bezier(.25,.46,.45,.94)';
    runToStop(0);
  }, 300);
}


function runToStop(stopIndex) {
  const sprite   = document.getElementById('rositaSprite');
  const stageW   = document.getElementById('rositaStage').offsetWidth;
  const targetPct = STOPS[stopIndex];
  const targetPx  = (stageW * targetPct / 100) - 45;

  sprite.style.transition = 'left 1.4s cubic-bezier(.25,.46,.45,.94)';
  sprite.style.left = targetPx + 'px';

  setTimeout(() => {
    clearInterval(petalInterval);
    sprite.classList.remove('running');
    sprite.classList.add('stopped');
    showBubble(stopIndex);
  }, 1450);
}

function showBubble(msgIndex) {
  const bubble = document.getElementById('speechBubble');
  const emoji  = document.getElementById('bubbleEmoji');
  const text   = document.getElementById('bubbleText');
  const sprite = document.getElementById('rositaSprite');
  const stageW = document.getElementById('rositaStage').offsetWidth;

  const msg = rositaMessages[msgIndex % rositaMessages.length];
  emoji.textContent = msg.emoji;
  text.textContent  = msg.text;

  // Posicionar burbuja sobre Rosita
  const spriteLeft = parseFloat(sprite.style.left) || 0;
  let bubbleLeft = spriteLeft - 80;
  if (bubbleLeft < 10) bubbleLeft = 10;
  if (bubbleLeft + 290 > stageW) bubbleLeft = stageW - 295;
  bubble.style.left = bubbleLeft + 'px';

  bubble.classList.add('show');
  rositaStep = msgIndex + 2;
}

// Llamado al pulsar "Continuar →" en cada burbuja
function rositaNext() {
  const bubble = document.getElementById('speechBubble');
  const sprite = document.getElementById('rositaSprite');

  bubble.classList.remove('show');
  sprite.classList.remove('stopped');

  const stopsDone = rositaStep - 2; // cuántas paradas ya pasaron

  if (stopsDone < STOPS.length - 1) {
    // Hay más paradas
    petalInterval = setInterval(dropPetal, 120);
    sprite.classList.add('running');
    setTimeout(() => runToStop(stopsDone + 1), 200);
  } else {
    // Última parada — correr hasta el borde y mostrar despedida
    petalInterval = setInterval(dropPetal, 120);
    sprite.classList.add('running');
    const stageW = document.getElementById('rositaStage').offsetWidth;
    sprite.style.transition = 'left 1.2s ease-in';
    sprite.style.left = (stageW - 100) + 'px';
    setTimeout(() => {
      clearInterval(petalInterval);
      sprite.classList.remove('running');
      sprite.classList.add('stopped');
      // Pequeña ola de despedida
      sprite.style.transform = 'scaleX(-1)'; // da la vuelta como despidiéndose
      showFarewell();
    }, 1250);
  }
}

function showFarewell() {
  document.getElementById('loquitoFarewell').classList.add('show');
}

function rositaGlitchFinal() {
  const overlay = document.getElementById('finalGlitch');
  overlay.classList.add('show');

  // Efecto glitch intenso por 1.5s
  let glitchCount = 0;
  const glitchInterval = setInterval(() => {
    overlay.style.filter = `hue-rotate(${Math.random()*360}deg) saturate(${2+Math.random()*3}) brightness(${.8+Math.random()*.6})`;
    overlay.style.transform = `translateX(${(Math.random()-0.5)*8}px) skewX(${(Math.random()-0.5)*3}deg)`;
    glitchCount++;
    if (glitchCount > 18) {
      clearInterval(glitchInterval);
      overlay.style.filter   = 'none';
      overlay.style.transform = 'none';
      overlay.classList.add('ready');
      spawnFinalConfetti();
    }
  }, 80);
}

// ---- Pétalos en la estela ----
function dropPetal() {
  const trail  = document.getElementById('petalTrail');
  const sprite = document.getElementById('rositaSprite');
  if (!trail || !sprite) return;

  const flowers = ['🌸','🌺','🌼','🌷','✨','💗'];
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = flowers[Math.floor(Math.random()*flowers.length)];
  const left = parseFloat(sprite.style.left || 0) + Math.random()*40;
  p.style.left   = left + 'px';
  p.style.bottom = (90 + Math.random()*30) + 'px';
  p.style.animationDuration = (.8+Math.random()*.8) + 's';
  trail.appendChild(p);
  setTimeout(() => p.remove(), 1600);
}

function clearPetals() {
  const t = document.getElementById('petalTrail');
  if (t) t.innerHTML = '';
  clearInterval(petalInterval);
}

// ---- Confetti final ----
function spawnFinalConfetti() {
  const container = document.getElementById('fgConfetti');
  if (!container) return;
  const colors = ['#ff85b3','#ce93d8','#ffe066','#fff','#ff4499','#b3f0ff','#ffb3d1'];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement('div');
    p.className = 'fg-cp';
    const sz = 6 + Math.random()*10;
    p.style.cssText = `
      left:${Math.random()*100}%;
      top:-20px;
      width:${sz}px; height:${sz}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>.5?'50%':'2px'};
      animation-duration:${2+Math.random()*3}s;
      animation-delay:${Math.random()*1.5}s;
    `;
    container.appendChild(p);
  }
}