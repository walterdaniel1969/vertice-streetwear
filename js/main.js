// Iconos de línea
const icon=d=>`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const chat=icon('M4 17A10 10 0 1 1 8 21L2 22Z M8 7Q6 10 11 15T17 15L14 13L13 14Q10 13 10 10L11 9L9 7Z')
$('#search').innerHTML=icon('M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0M16 16l6 6')
$('#bag').insertAdjacentHTML('afterbegin',icon('M4 7H20L21 22H3ZM9 9V5a3 3 0 0 1 6 0V9'))
for(let b of document.querySelectorAll('.wa')){b.insertAdjacentHTML('afterbegin',chat);b.onclick=()=>send('¡Hola! Quiero conocer la colección de Vértice.')}
if(config.instagram)$('#ig').innerHTML=` · <a href="https://instagram.com/${config.instagram}">Instagram</a>`
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{if($('nav').classList.contains('open'))$('#menu').click()})
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced,hero=0,look=0,angle=0
function showHero(n){
 hero=(n+4)%4
 $('.hero-model').innerHTML=model(hero,0,true)
 $('#page').innerHTML='0'+(hero+1)+' &nbsp; ─── &nbsp; 04'
}
showHero(0)
$('.pager button').onclick=()=>showHero(hero-1)
$('.pager button:last-child').onclick=()=>showHero(hero+1)
const styles=['Urbano','Deportivo','Noche','Oversize']
$('#thumbs').innerHTML=styles.map((s,i)=>`<button aria-label="${s}">${model(i,0,true)}</button>`).join('')
function figure(){ $('.figure').innerHTML=model(look,angle);$('.figure svg').setAttribute('aria-label',styles[look]+' '+['frente','perfil','espalda','perfil opuesto'][angle]) }
function change(n){
 look=(n+4)%4;angle=0;figure()
 $('#description').innerHTML=`<h3>${styles[look]}</h3><p>${['Nylon naranja y bolsillos amplios para cruzar la ciudad.','Capas livianas para moverte a tu ritmo.','Brillos de asfalto y líneas cortas para salir.','Volumen arriba y abajo. Espacio para moverte.'][look]}</p><p>${['Campera + cargo + lentes','Buzo + cargo + zapatillas','Campera + mini + lentes','Buzo + cargo + gorra'][look]}</p><h4>${money(items[6+look].price)}</h4><button class="btn orange">Elegir conjunto ↗</button>`
 $('#description button').onclick=()=>quick(look+6)
 document.querySelectorAll('#thumbs button').forEach((b,i)=>{b.ariaPressed=i===look;b.onclick=()=>change(i)})
}
change(0)
$('.controls button').onclick=()=>change(look-1)
$('.controls button:last-child').onclick=()=>change(look+1)
$('#turn').onclick=()=>{angle=(angle+1)%4;figure();if(!paused)$('.figure svg').animate([{transform:'perspective(600px) rotateY(-75deg)'},{transform:'none'}],{duration:450})}
function swipe(el,fn){let start;el.ontouchstart=e=>start=e.touches[0].clientX;el.ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>45)fn(Math.sign(dx))}}
swipe($('.figure'),d=>change(look+d));swipe($('.hero-model'),d=>showHero(hero+d))
// Colección
const cats=['Todo','Abrigos','Pantalones','Calzado','Accesorios']
$('#categories').innerHTML=cats.slice(1).map((c,i)=>`<button onclick="filterBy(${i+1});location.hash='tienda'"><div class="category-art">${product([1,2,3,5][i])}</div>${c} ↗</button>`).join('')
$('#filters').innerHTML=cats.map((c,i)=>`<button onclick="filterBy(${i})">${c}</button>`).join('')
function cards(fn){return items.slice(0,6).map((p,i)=>fn(p,i)?`<button class="card" onclick="quick(${i})"><div class="piece piece-${i}"><small>${p.old?'Sale':'Nuevo'}</small>${product(i)}<div class="alternate">${product(i,tonos[(i+1)%4])}</div></div><h4>${p.name} ↗</h4>${money(p.price)} <del>${p.old?money(p.old):''}</del></button>`:'').join('')||'<p>No encontramos esa prenda.</p>'}
function filterBy(i){$('#products').innerHTML=cards((p,j)=>!i||[1,1,2,3,4,4][j]===i);document.querySelectorAll('#filters button').forEach((b,j)=>b.ariaPressed=i===j);window.ScrollTrigger?.refresh()}
filterBy(0)
$('.sale a').onclick=()=>{$('#products').innerHTML=cards(p=>p.old);document.querySelectorAll('#filters button').forEach(b=>b.ariaPressed=false)}
document.querySelectorAll('a[href="#tienda"]:not(.sale a)').forEach(a=>a.onclick=()=>{filterBy(0);if($('nav').classList.contains('open'))$('#menu').click()})
$('.banner-model').innerHTML=model(3,0,true)
$('#street').innerHTML=styles.map((s,i)=>`<div class="scene scene-${i}">${art(Array.from({length:9},(_,k)=>path('M'+(k*70)+' 550v-'+(180+(k*113+i*70)%310)+'h67V550','#252526')+line('M'+(k*70+15)+' 510v-'+(130+(k*113+i*70)%310),'#888',7)).join('')+line('M0 40L500 200M0 60L500 210M45 0V500','#111',5),'','Ciudad')}${model(i,0,i%2===0)}<small>0${i+1} / ${['Chacarita','Palermo','San Telmo','Barracas'][i]}</small></div>`).join('')
$('#benefits').innerHTML=['Envíos a todo el país','Cambio de talle','3 cuotas sin interés','Compra protegida'].map((s,i)=>'<div>'+icon(['M2 17V5H15V17ZM15 10H19L22 14V17H15M8 19a2 2 0 1 1-4 0a2 2 0 1 1 4 0M21 19a2 2 0 1 1-4 0a2 2 0 1 1 4 0','M2 10Q8 -4 21 8H15M21 8V2M22 14Q16 28 3 16H9M3 16V22','M2 5H22V19H2ZM2 10H22M5 15H10','M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 12L11 15L17 9'][i])+s+'</div>').join('')
let review=0
function quote(d){review=(review+d+3)%3;$('#review').innerHTML='<h3>“'+['El cargo cae perfecto con mis zapas.','La campera me salva los días de viento.','El buzo tiene el largo justo.'][review]+'”</h3><div class="avatar">'+model(review,0,true)+'</div>'+['Luz · Rosario','Malena · Córdoba','Sol · Mendoza'][review]}
quote(0);$('#nextReview').onclick=()=>quote(1);swipe($('#review'),quote);setInterval(()=>{if(!paused&&!$('article').matches(':hover,:focus-within'))quote(1)},6500)
$('#pay').innerHTML=['VISA','Mastercard','Transferencia'].map(t=>`<svg width="100" height="36"><rect width="100" height="36" fill="white"/><text x="50" y="23" text-anchor="middle" font-size="12" font-weight="bold">${t}</text></svg>`).join('')
