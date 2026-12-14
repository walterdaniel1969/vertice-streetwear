// Gorra paramétrica. Frente en +Z y eje vertical Y.
function visor(el){
 const T=THREE, canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
 if(!gl){el.innerHTML=product(4);return c=>el.innerHTML=product(4,c)}
 const r=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}), scene=new T.Scene(), cam=new T.PerspectiveCamera(33,1,.1,50),hat=new T.Group()
 el.append(canvas); scene.add(hat); cam.position.set(0,1.7,7);cam.lookAt(0,0,0)
 const fabric=new T.MeshStandardMaterial({color:tonos[0],roughness:.82,side:T.DoubleSide}),thread=new T.MeshStandardMaterial({color:0x191919}),white=new T.MeshStandardMaterial({color:0xffffff})
 function add(g,m=fabric,x=0,y=0,z=0){let a=new T.Mesh(g,m);hat.add(a);a.position.set(x,y,z);return a}
 add(new T.SphereGeometry(1,80,48,0,Math.PI*2,0,Math.PI/2),fabric,0,-.52).scale.set(1,1.22,1.1)
 add(new T.SphereGeometry(.085),fabric,0,.7).scale.y=.5
 const brim=new T.CylinderGeometry(1,1,.055,80)
 let p=brim.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-.23*p.getX(i)**2)
 brim.computeVertexNormals();add(brim,fabric,0,-.46,1.02).scale.x=.94
 function stitch(pts){add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.008,6,false),thread)}
 for(let j=0;j<6;j++){
 let a=j*Math.PI/3
 stitch(Array.from({length:21},(_,k)=>{let b=k*Math.PI/40;return new T.Vector3(Math.cos(a)*Math.sin(b),1.22*Math.cos(b)-.52,1.1*Math.sin(a)*Math.sin(b))}))
 add(new T.TorusGeometry(.035,.012,8,24),thread,.65*Math.cos(a+.52),.41,.715*Math.sin(a+.52)).lookAt(3*Math.cos(a+.52),3,3*Math.sin(a+.52))
 }
 for(let s of [-1,1]){const mark=add(new T.BoxGeometry(.095,.4,.04),white,s*.1,.01,1);mark.rotation.order='YXZ';mark.rotation.set(-.43,s*.12,-s*.55)}
 scene.add(new T.HemisphereLight(0xffffff,0x999999,1.25))
 for(let s of [-1,1]){let l=new T.DirectionalLight(0xffffff,2);l.position.set(4*s,3,-3*s);scene.add(l)}
 r.setPixelRatio(Math.min(devicePixelRatio,2));new ResizeObserver(()=>r.setSize(el.clientWidth,el.clientWidth)).observe(el)
 let x,until=0,visible=false
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(el)
 hat.rotation.y=-.55
 el.onpointerdown=e=>{x=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(x!=null){hat.rotation.y+=(e.clientX-x)*.014;x=e.clientX}}
 el.onlostpointercapture=()=>{x=null;until=performance.now()+2500}
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){hat.rotation.y+=e.key==='ArrowLeft'?-.3:.3;until=performance.now()+3000}}
 r.setAnimationLoop(t=>{if(!visible)return;if(!reduced&&x==null&&t>until&&!paused)hat.rotation.y+=.004;r.render(scene,cam)})
 return c=>fabric.color.set(c)
}
