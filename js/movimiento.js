// Navegación y animación progresiva
const paintCap=visor($('.viewer'))
options($('#feature'),4,paintCap)
$('.ticker div').textContent=' VÉRTICE  ✳  ENVÍOS A TODO EL PAÍS  ✳  3 CUOTAS SIN INTERÉS  ✳  '.repeat(10)
$('h1').innerHTML='NUEVO<br>DROP<span>.</span>'.replace(/[A-Z]/g,(l,i)=>'<b style="animation-delay:'+(.38+i*.035)+'s">'+l+'</b>')
function scrollState(){$('header').classList.toggle('solid',scrollY>30)}
addEventListener('scroll',scrollState);scrollState()
let smooth
function motion(){
 if(paused)return
 smooth=new Lenis({anchors:true})
 smooth.on('scroll',ScrollTrigger.update)
 gsap.ticker.add(t=>smooth.raf(t*1000))
 gsap.registerPlugin(ScrollTrigger)
 for(let el of document.querySelectorAll('section h2,article,#benefits'))gsap.from(el,{y:32,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 98%',once:true}})
 for(let el of document.querySelectorAll('.banner a,.banner-model'))gsap.fromTo(el,{yPercent:-10},{yPercent:10,scrollTrigger:{trigger:el.parentElement,scrub:true}})
 $('#inicio').onpointermove=e=>{if(!paused&&e.pointerType==='mouse')$('.hero-model').style.transform='translate('+((e.clientX/innerWidth-.5)*22)+'px,'+((e.clientY/innerHeight-.5)*14)+'px)'}
}
motion()
$('#pause').hidden=reduced
$('#pause').onclick=()=>{paused=!paused;grain[paused?'pause':'play']();document.body.classList.toggle('paused',paused);$('#pause').textContent=paused?'Play':'II';$('#pause').ariaLabel=paused?'Reanudar movimiento':'Pausar movimiento'}
const dust=$('#dust'),ctx=dust.getContext('2d')
dust.width=1200;dust.height=800
for(let j=0;j<24000;j++){ctx.fillStyle='#ffffff12';ctx.fillRect(Math.random()*1200,Math.random()*800,1,1)}
if(!reduced)window.grain=dust.animate([{transform:'translateY(-2%)'},{transform:'translateY(2%)'}],{duration:5000,iterations:Infinity,direction:'alternate'})
// Símbolos independientes de la cobertura de la fuente.
function symbols(){
 for(const el of document.querySelectorAll('strong,.banner a,#description button,#categories button,.card h4,#turn,#order,form button,.rail a,.ticker div')){
 if(el.querySelector('.symbol'))continue
 for(const n of [...el.childNodes])if(n.nodeType===3&&/[↗↻↓✳]/.test(n.data)){
 let wrap=document.createElement('span');wrap.className='symbol'
 wrap.innerHTML=n.data.replace(/[↗↻↓✳]/g,s=>icon({'↗':'M5 19L19 5H5M19 5V19','↻':'M20 10a8 8 0 1 0-2 8M20 4V10H14','↓':'M12 2V22L4 14M12 22L20 14','✳':'M12 1V23M1 12H23M4 4L20 20M4 20L20 4'}[s]))
 n.replaceWith(wrap)
 }
 }
}
symbols()
for(let el of [panel,$('#products'),$('#description')])new MutationObserver(symbols).observe(el,{childList:true,subtree:true})
