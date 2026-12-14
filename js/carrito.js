// Datos comerciales de demostración. Número internacional solo con dígitos.
const config={whatsapp:'',instagram:'',newsletter:''}
const $=s=>document.querySelector(s),money=v=>'$ '+v.toLocaleString('es-AR')
const items=['Buzo Bloque','Campera Pulso','Cargo Distrito','Zapatillas Eje','Gorra V01','Lentes Prisma','Look Urbano','Look Deportivo','Look Noche','Look Oversize'].map((name,i)=>({name,price:[84000,156000,96000,123000,42000,54000,276000,282000,252000,210000][i],old:({1:189000,5:72000})[i],sizes:i===3?['35','36','37','38','39','40']:i===4?['S/M','L/XL']:i===5?['Único']:['XS','S','M','L','XL']}))
const colors=['Naranja','Piedra','Grafito','Negro']
let basket=[]
try{basket=JSON.parse(localStorage.vertice||'[]')}catch{}
const dialog=$('dialog'),panel=$('#panel')
function openPanel(html){panel.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close()
function send(text){window.open('https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(text),'_blank','noopener')}
function update(){
 $('#count').textContent=basket.reduce((s,p)=>s+p.qty,0)
 try{localStorage.vertice=JSON.stringify(basket)}catch{}
}
update()
function options(root,i,paint){
 const p=items[i],idx=i>=6?i-6:i%4
 root.innerHTML=`<h3>${p.name}</h3><h4>${money(p.price)}</h4>3 cuotas sin interés de ${money(p.price/3)}<p>En stock</p>
 <label>Talle <select>${p.sizes.map(s=>'<option>'+s+'</option>').join('')}</select></label>
 <label>Color <select class="color">${colors.map((s,j)=>'<option '+(j===idx?'selected':'')+'>'+s+'</option>').join('')}</select></label>
 <label>Cantidad <input type="number" value="1" min="1" max="99" required></label>
 <button class="btn orange">Agregar al carrito +</button>`
 const [size,color,qty]=root.querySelectorAll('select,input')
 color.onchange=()=>paint(tonos[color.selectedIndex])
 root.querySelector('button').onclick=()=>{
 if(!qty.reportValidity())return
 const name=p.name+' · '+size.value+' · '+color.value,exists=basket.find(b=>b.name===name)
 if(exists)exists.qty+=+qty.value
 else basket.push({name,qty:+qty.value,price:p.price})
 cart()
 }
}
function quick(i){
 openPanel('<div class="preview"></div><div id="choices"></div>')
 function paint(c){$('.preview').innerHTML=i<6?product(i,c):model(i-6).replaceAll(tonos[i-6],c)}
 paint(tonos[i<6?i%4:i-6]);options($('#choices'),i,paint)
}
function adjust(i,n){basket[i].qty+=n;if(basket[i].qty<=0)basket.splice(i,1);cart();panel.querySelector('.row button')?.focus()}
function cart(){
 update()
 let sub=basket.reduce((s,b)=>s+b.qty*b.price,0),fee=sub>=180000?0:6500
 openPanel('<h3>Tu carrito</h3>'+(sub?basket.map((b,i)=>`<div class="row">${b.name}<br><button aria-label="Restar" onclick="adjust(${i},-1)">−</button> ${b.qty} <button aria-label="Sumar" onclick="adjust(${i},1)">+</button> ${money(b.price*b.qty)} <button onclick="adjust(${i},-${b.qty})">Quitar</button></div>`).join('')+`<p>Subtotal · ${money(sub)}</p>Envío estimado · ${money(fee)}<h4>Total · ${money(sub+fee)}</h4><button id="order" class="btn orange">Pedir por WhatsApp ↗</button>${config.whatsapp?'':'<p>Modo demo. Elegí el contacto en WhatsApp.</p>'}`:'<p>Todavía no agregaste prendas.</p>')+'<button class="btn" onclick="dialog.close();filterBy(0);location.hash=\'#tienda\'">Seguir comprando</button>')
 if(sub)$('#order').onclick=()=>send(['Hola Vértice, quiero pedir',...basket.map(b=>b.qty+' × '+b.name+' '+money(b.qty*b.price)),'Envío estimado '+money(fee),'Total estimado '+money(sub+fee)].join('\n'))
}
$('#bag').onclick=cart
$('#search').onclick=()=>{
 openPanel('<h3>Buscar</h3><input type="search" aria-label="Buscar prendas" placeholder="Ej. campera"><div id="results"></div>')
 let input=panel.querySelector('input');input.focus()
 input.oninput=()=>$('#results').innerHTML=cards(p=>p.name.toLowerCase().includes(input.value.toLowerCase().trim()))
 input.oninput()
}
$('form').onsubmit=async e=>{
 e.preventDefault()
 let email=$('form input').value,msg=$('#message')
 try{
 if(config.newsletter){
 const res=await fetch(config.newsletter,{method:'POST',body:new URLSearchParams({email})})
 if(!res.ok)throw Error()
 msg.textContent='¡Listo! Ya estás en la lista.'
 }else{localStorage.verticeDemo=email;msg.textContent='Demo · Correo guardado solo en este navegador.'}
 $('form').reset()
 }catch{msg.textContent='No pudimos guardar tu correo. Volvé a intentar.'}
 if(!paused)msg.animate([{opacity:0},{opacity:1}],450)
}
