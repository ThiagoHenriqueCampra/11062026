
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w, h, particles = [];
function resize(){w = canvas.width = innerWidth; h = canvas.height = innerHeight}
window.addEventListener('resize', resize); resize();

class Particle{
  constructor(){
    this.x = Math.random()*w; this.y = Math.random()*h;
    this.vx = (Math.random()-0.5)*0.6; this.vy = (Math.random()-0.5)*0.6;
    this.r = Math.random()*2+0.8;
  }
  move(){
    this.x += this.vx; this.y += this.vy;
    if(this.x<0||this.x>w) this.vx *= -1;
    if(this.y<0||this.y>h) this.vy *= -1;
  }
  draw(){
    ctx.beginPath(); ctx.fillStyle='rgba(255,255,255,0.7)'; ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill();
  }
}

function initParticles(n=90){particles = []; for(let i=0;i<n;i++) particles.push(new Particle())}
initParticles();

function loop(){
  ctx.clearRect(0,0,w,h);
  for(let p of particles){p.move(); p.draw()}
  // linhas entre partículas próximas
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx = a.x-b.x, dy = a.y-b.y; const d = Math.hypot(dx,dy);
      if(d<100){ ctx.strokeStyle = `rgba(123,97,255,${1 - d/100})`; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke() }
    }
  }
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)


const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show') })
},{threshold:0.12})
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))


window.addEventListener('scroll', ()=>{
  const sc = window.scrollY;
  document.querySelectorAll('[data-speed]').forEach(el=>{
    const s = parseFloat(el.getAttribute('data-speed'))||0;
    el.style.transform = `translateY(${sc*s * -0.08}px)`
  })
})

document.querySelectorAll('.tile').forEach(tile=>{
  tile.addEventListener('mousemove',(e)=>{
    const rX = (e.offsetY - tile.clientHeight/2)/10; const rY = (e.offsetX - tile.clientWidth/2)/-10;
    tile.style.transform = `perspective(800px) rotateX(${rX}deg) rotateY(${rY}deg)`;
  })
  tile.addEventListener('mouseleave',()=>{ tile.style.transform = 'none' })
})


window.addEventListener('blur',()=>{particles = particles.slice(0,40)})
window.addEventListener('focus',()=>{if(particles.length<90) initParticles(90)})
