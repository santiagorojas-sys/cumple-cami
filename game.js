const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

const loquitoImg = new Image();
loquitoImg.src = 'assets/stickers/loquito.png';

let player, items, particles;
let score, lives, level, baseSpeed;
let gameRunning = false, animId, spawnTimer;
let keys={}, touchLeft=false, touchRight=false, sweetShown=false;

document.addEventListener('keydown', e=>{ keys[e.key]=true; });
document.addEventListener('keyup',   e=>{ keys[e.key]=false; });

const leftBtn=document.getElementById('leftBtn'), rightBtn=document.getElementById('rightBtn');
leftBtn .addEventListener('touchstart', e=>{touchLeft=true;  e.preventDefault();},{passive:false});
leftBtn .addEventListener('touchend',   ()=>{touchLeft=false;});
rightBtn.addEventListener('touchstart', e=>{touchRight=true; e.preventDefault();},{passive:false});
rightBtn.addEventListener('touchend',   ()=>{touchRight=false;});
leftBtn .addEventListener('mousedown',  ()=>{touchLeft=true;});
leftBtn .addEventListener('mouseup',    ()=>{touchLeft=false;});
rightBtn.addEventListener('mousedown', ()=>{touchRight=true;});
rightBtn.addEventListener('mouseup',   ()=>{touchRight=false;});

function startGame(){
  score=0;lives=3;level=1;baseSpeed=2.2;sweetShown=false;
  player={x:W/2-30,y:H-76,w:60,h:60,speed:6,vx:0};
  items=[];particles=[];gameRunning=true;
  document.getElementById('gOverlay').classList.remove('active');
  updateHUD();clearInterval(spawnTimer);
  spawnTimer=setInterval(spawnItem,spawnDelay());
  cancelAnimationFrame(animId);loop();
}
function spawnDelay(){ return Math.max(380,1300-level*90); }
function spawnItem(){
  if(!gameRunning)return;
  const isBomb=Math.random()<.13;
  items.push({x:20+Math.random()*(W-60),y:-44,r:16+Math.random()*8,speed:baseSpeed+Math.random()*1.8,isBomb});
}
function loop(){ if(!gameRunning)return; update(); draw(); animId=requestAnimationFrame(loop); }

function update(){
  if(keys['ArrowLeft']||keys['a']||touchLeft)  player.vx=-player.speed;
  else if(keys['ArrowRight']||keys['d']||touchRight) player.vx=player.speed;
  else player.vx=0;
  player.x=Math.max(0,Math.min(W-player.w,player.x+player.vx));

  for(let i=items.length-1;i>=0;i--){
    const it=items[i]; it.y+=it.speed;
    if(it.y+it.r>player.y+8 && it.x+it.r>player.x+4 && it.x-it.r<player.x+player.w-4 && it.y-it.r<player.y+player.h){
      burst(it.x,it.y,it.isBomb?'#ff4444':'#b0c4ff'); items.splice(i,1);
      if(it.isBomb){lives--;updateHUD();shakeCanvas();if(lives<=0){endGame();return;}}
      else{score++;updateHUD();if(score===19&&!sweetShown){sweetShown=true;showSweetMessage();return;} if(score%10===0)levelUp();}
      continue;
    }
    if(it.y>H+30){items.splice(i,1);if(!it.isBomb){lives--;updateHUD();if(lives<=0){endGame();return;}}}
  }
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.15;p.life-=2;if(p.life<=0)particles.splice(i,1);}
}

function drawRock(x,y,r,isBomb){
  ctx.save();
  if(isBomb){
    const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);
    g.addColorStop(0,'#555');g.addColorStop(1,'#111');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#888';ctx.lineWidth=1.5;ctx.stroke();
    ctx.beginPath();ctx.moveTo(x+r*.5,y-r*.5);ctx.lineTo(x+r*.9,y-r*1.1);
    ctx.strokeStyle='#c8a060';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#ffcc00';ctx.beginPath();ctx.arc(x+r*.9,y-r*1.15,4,0,Math.PI*2);ctx.fill();
  } else {
    const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);
    g.addColorStop(0,'#c8d8f8');g.addColorStop(.5,'#8090b8');g.addColorStop(1,'#404868');
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(x,y-r);
    ctx.bezierCurveTo(x+r*.8,y-r*.9,x+r,y-r*.1,x+r*.7,y+r*.6);
    ctx.bezierCurveTo(x+r*.3,y+r,x-r*.4,y+r,x-r*.8,y+r*.5);
    ctx.bezierCurveTo(x-r,y+r*.1,x-r*.9,y-r*.5,x,y-r);
    ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(x-r*.25,y-r*.3,r*.28,r*.18,-0.5,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(100,120,200,.4)';ctx.lineWidth=1;ctx.stroke();
  }
  ctx.restore();
}

function draw(){
  ctx.clearRect(0,0,W,H);
  const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#060410');bg.addColorStop(1,'#100520');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,133,179,0.03)';ctx.lineWidth=1;
  for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  for(let y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  for(const p of particles){ctx.globalAlpha=Math.max(0,p.life/100);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
  ctx.globalAlpha=1;
  for(const it of items) drawRock(it.x,it.y,it.r,it.isBomb);
  const px=player.x,py=player.y,pw=player.w,ph=player.h;
  if(loquitoImg.complete&&loquitoImg.naturalWidth>0){
    ctx.save();ctx.beginPath();ctx.arc(px+pw/2,py+ph/2,pw/2,0,Math.PI*2);ctx.clip();
    ctx.drawImage(loquitoImg,px,py,pw,ph);ctx.restore();
    ctx.beginPath();ctx.arc(px+pw/2,py+ph/2,pw/2,0,Math.PI*2);ctx.strokeStyle='#ff85b3';ctx.lineWidth=3;ctx.stroke();
  } else {
    const cx=px+pw/2,cy=py+ph/2;
    ctx.fillStyle='#ff85b3';ctx.beginPath();ctx.roundRect(cx-14,cy-4,28,28,6);ctx.fill();
    ctx.fillStyle='#ffd6c0';ctx.beginPath();ctx.arc(cx,cy-18,16,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#333';ctx.beginPath();ctx.arc(cx-6,cy-20,2.5,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(cx+6,cy-20,2.5,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#333';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy-16,6,.2,Math.PI-.2);ctx.stroke();
  }
  ctx.strokeStyle='rgba(255,133,179,0.12)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,py+ph+4);ctx.lineTo(W,py+ph+4);ctx.stroke();
}

function burst(x,y,color){for(let i=0;i<18;i++){const a=(Math.PI*2/18)*i,sp=2+Math.random()*3;particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1,r:3+Math.random()*4,color,life:100});}}
function shakeCanvas(){canvas.style.transform='translateX(6px)';setTimeout(()=>{canvas.style.transform='translateX(-6px)';},80);setTimeout(()=>{canvas.style.transform='none';},160);}

function levelUp(){
  level++;baseSpeed+=.4;clearInterval(spawnTimer);spawnTimer=setInterval(spawnItem,spawnDelay());updateHUD();
  let alpha=1;const f=setInterval(()=>{ctx.globalAlpha=alpha;ctx.fillStyle='#ff85b3';ctx.font='bold 22px Nunito,sans-serif';ctx.textAlign='center';ctx.fillText('¡Nivel '+level+'!',W/2,H/2);ctx.textAlign='left';ctx.globalAlpha=1;alpha-=.05;if(alpha<=0)clearInterval(f);},60);
}

function endGame(){
  gameRunning=false;clearInterval(spawnTimer);cancelAnimationFrame(animId);
  const ov=document.getElementById('gOverlay'),msg=document.getElementById('go-msg'),btn=document.getElementById('btnPlay');
  ov.classList.add('active');
  msg.innerHTML=`Se escaparon las piedritas... 😅<br><strong style="color:#ff85b3">Puntos: ${score} · Nivel ${level}</strong>`;
  btn.textContent='🔄 Otra vez';btn.onclick=startGame;
}

function showSweetMessage(){
  gameRunning=false;clearInterval(spawnTimer);cancelAnimationFrame(animId);
  const ov=document.getElementById('gOverlay'),msg=document.getElementById('go-msg'),btn=document.getElementById('btnPlay');
  ov.classList.add('active');
  msg.innerHTML=`<span style="font-size:1.6rem">🪨 × 19 ✨</span><br><br><span style="color:#ffd6e8">Te amaré tanto más porque existes. Y ya.</span><br><br><strong style="color:#ff85b3">Feliz cumpleaños, amiguita 🌸</strong>`;
  btn.textContent='Seguir jugando 🎮';
  btn.onclick=()=>{ov.classList.remove('active');gameRunning=true;clearInterval(spawnTimer);spawnTimer=setInterval(spawnItem,spawnDelay());loop();};
}

function updateHUD(){
  document.getElementById('score').textContent=score;
  document.getElementById('level').textContent=level;
  const el=document.getElementById('lives');el.textContent='';
  for(let i=0;i<lives;i++)el.textContent+='❤️';
  for(let i=lives;i<3;i++)el.textContent+='🖤';
}