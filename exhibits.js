{
 const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 function add(parent,tag,text){
  const el=document.createElement(tag)
  if(text!=null)el.textContent=text
  if(tag==='button')el.type='button'
  parent.append(el);return el
 }
 function image(target,x){
  const img=add(target,'img');img.src=x.src;img.alt=x.alt;img.draggable=false;return img
 }
 function setup(root,css){
  add(root,'style',`:host{container-type:inline-size}section{position:relative;overflow:hidden;color:#fff;background:#182427;border-radius:10px}img{display:block;width:100%;height:100%;object-fit:cover}button,a{border:1px solid currentColor;border-radius:40px;padding:10px 16px;min-height:44px;cursor:pointer;background:none;color:inherit;font:inherit;text-decoration:none}nav{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px}output{margin-right:auto}`+css)
  return add(root,'section')
 }
 function button(parent,text,fn){const b=add(parent,'button',text);b.onclick=fn;return b}
 // An indexed triangle mesh with an orthographic camera. Input vertices are normalized to a unit sphere.
 register(33,(root,items,opts,signal)=>{
  const box=setup(root,`section{background:#e4e6df;color:#283d37}canvas{display:block;width:100%;height:clamp(320px,54cqw,620px);cursor:grab;touch-action:pan-y}canvas:active{cursor:grabbing}@media(prefers-color-scheme:dark){section{background:#171e20;color:#d2e0df}}`)
  const c=add(box,'canvas'),ctx=c.getContext('2d'),nav=add(root,'nav'),out=add(nav,'output')
  c.tabIndex=0;c.ariaLabel='Drag or use arrow keys to rotate the model'
  let yaw=.3,pitch=.65,zoom=1,drag
  const vertices=[],facets=[],sin=Math.sin,cos=Math.cos
  let model=items[0]?.mesh
  if(!model){
   // A twisted, fluted torus as the default inspection object.
   const n=84,m=24
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=2*Math.PI*i/n,v=2*Math.PI*j/m,r=.34+.07*cos(5*v+7*u),rho=.74+r*cos(v)
    vertices.push([rho*cos(u),rho*sin(u),r*sin(v)+.16*cos(3*u)])
    const a=i*m+j,b=((i+1)%n)*m+j,d=i*m+(j+1)%m,e=((i+1)%n)*m+(j+1)%m
    facets.push([a,b,d],[b,e,d])
   }
   model={vertices,faces:facets}
  }
  const points=model.vertices,faces=model.faces
  if(!Array.isArray(points)||!points.length||!points.every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))||!Array.isArray(faces)||!faces.every(f=>Array.isArray(f)&&f.length===3&&f.every(k=>Number.isInteger(k)&&points[k]))){out.textContent='Expected vertices and triangular faces';return}
  const center=[0,1,2].map(k=>points.reduce((v,p)=>v+p[k],0)/points.length)
  const local=points.map(p=>p.map((x,k)=>x-center[k]))
  const scale=local.reduce((v,p)=>Math.max(v,Math.hypot(...p)),.001)
  const dark=matchMedia('(prefers-color-scheme:dark)')
  function draw(){
   const w=c.width,h=c.height,s=Math.min(w,h)*.46*zoom/scale
   ctx.clearRect(0,0,w,h)
   const points=local.map(([x,y,z])=>{
    const a=x*cos(yaw)-y*sin(yaw),b=x*sin(yaw)+y*cos(yaw)
    return [w/2+a*s,h/2+(b*cos(pitch)-z*sin(pitch))*s,(b*sin(pitch)+z*cos(pitch))*s]
   })
   const sorted=faces.map(f=>f.map(i=>points[i])).sort((a,b)=>a[0][2]+a[1][2]+a[2][2]-b[0][2]-b[1][2]-b[2][2])
   for(const [p,q,r] of sorted){
    const [a,b,d]=q.map((v,i)=>v-p[i]),[e,f,g]=r.map((v,i)=>v-p[i])
    const nx=b*g-d*f,ny=d*e-a*g,nz=a*f-b*e
    const t=Math.abs((-.32*nx-.75*ny+.58*nz)/(Math.hypot(nx,ny,nz)||1))
    const l=13+t*55+Math.pow(t,12)*27
    ctx.strokeStyle=ctx.fillStyle='hsl('+(dark.matches?175:194)+' 23% '+l+'%)'
    ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.lineTo(r[0],r[1]);ctx.closePath();ctx.fill();ctx.stroke()
   }
   out.textContent=Math.round(zoom*100)+'%'
  }
  c.onpointerdown=e=>{drag=e;c.setPointerCapture(e.pointerId)}
  c.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag.clientX)*.012;pitch+=(e.clientY-drag.clientY)*.012;drag=e;draw()}}
  c.onlostpointercapture=()=>drag=null
  c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=.18*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));pitch+=.18*((e.key==='ArrowDown')-(e.key==='ArrowUp'));draw()}
  button(nav,'−',()=>{zoom=Math.max(.5,zoom-.1);draw()})
  button(nav,'+',()=>{zoom=Math.min(2,zoom+.1);draw()})
  button(nav,'Reset',()=>{yaw=.3;pitch=.65;zoom=1;draw()})
  dark.addEventListener('change',draw,{signal})
  const ro=new ResizeObserver(()=>{c.width=c.clientWidth*1.5;c.height=c.clientHeight*1.5;draw()})
  ro.observe(c);signal.addEventListener('abort',()=>ro.disconnect())
 })
 register(46,(root,items)=>{
  const box=setup(root,`section{height:clamp(380px,60cqw,760px)}img{position:absolute;inset:0}article{position:absolute;bottom:5%;left:4%;width:min(440px,92%);padding:22px;background:#fbf6ee;color:#1e2825;mask:radial-gradient(circle 26px at 100% 50%,transparent 96%,black);overflow-wrap:anywhere}h3{font:clamp(32px,5cqw,65px)/1 Georgia;margin:0}p{max-width:90%}`)
  const nav=add(root,'nav'),out=add(nav,'output'),card=add(box,'article')
  let at=0,img,animation
  function show(step){
   at=(at+items.length+step)%items.length
   const x=items[at],old=img
   animation?.cancel();img=image(box,x);box.insertBefore(img,card)
   if(old&&!quiet()){
    animation=img.animate([{clipPath:'circle(0% at '+(step>0?100:0)+'% 50%)',transform:'scale(1.14)'},{clipPath:'circle(150% at 50% 50%)',transform:'none'}],{duration:760,easing:'cubic-bezier(.22,.72,.2,1)'})
    animation.onfinish=animation.oncancel=()=>old.remove()
   }else old?.remove()
   card.replaceChildren();add(card,'h3',x.title);add(card,'p',x.description||x.alt)
   out.textContent=(at+1)+' / '+items.length
  }
  button(nav,'←',()=>show(-1));button(nav,'→',()=>show(1));show(0)
 })
 register(63,(root,items,opts,signal)=>{
  const box=setup(root,`section{height:clamp(240px,44cqw,610px);background:#e4e5da}section:after{content:'';position:absolute;inset:0;background-image:linear-gradient(to right,var(--grid-ink,#ffffff96) 1px,transparent 1px),linear-gradient(to bottom,var(--grid-ink,#ffffff96) 1px,transparent 1px);background-size:var(--cell) var(--cell)}`)
  if(items[0]?.src)image(box,items[0])
  const nav=add(root,'nav'),out=add(nav,'output'),range=add(nav,'input')
  range.type='range';range.min=2;range.max=48;range.value=opts.columns||12;range.ariaLabel='Grid columns'
  const paint=()=>{box.style.setProperty('--cell',box.clientWidth/range.value+'px');out.textContent=range.value+' columns'}
  range.oninput=paint;const ro=new ResizeObserver(paint);ro.observe(box);signal.addEventListener('abort',()=>ro.disconnect())
 })
 register(66,(root,items,opts)=>{
  const box=setup(root,`section{height:clamp(290px,52cqw,640px)}strong{position:absolute;inset:0;display:grid;place-content:center;background:#1c2925;color:#d8ffaf;font:600 clamp(30px,8cqw,105px) system-ui;letter-spacing:-.06em;overflow-wrap:anywhere}`)
  image(box,items[0])
  const word=add(box,'strong',opts.label||'Studio'),nav=add(root,'nav')
  function play(){
   word.getAnimations().forEach(x=>x.cancel());word.hidden=false;word.style.display='grid'
   if(quiet()){word.style.display='none';return}
   const anim=word.animate([{opacity:0,transform:'scale(1.2)'},{opacity:1,transform:'none',offset:.28},{opacity:1,transform:'none',offset:.68},{opacity:0,transform:'translateY(-104%)'}],{duration:1900,easing:'ease-in-out'})
   anim.onfinish=()=>word.style.display='none'
  }
  button(nav,'Replay',play);button(nav,'Skip',()=>{word.getAnimations().forEach(x=>x.cancel());word.style.display='none'});play()
 })
 register(67,(root,items,opts,signal)=>{
  const box=setup(root,`section{height:clamp(300px,52cqw,720px);perspective:76cqw;background:radial-gradient(#38464a,#101616)}img{position:absolute;top:13%;height:74%;width:36%;left:32%}`)
  const cards=Array.from({length:Math.max(8,items.length*2)},(_,i)=>image(box,items[i%items.length]))
  let pos=0,last,raf,playing=!quiet(),visible=false
  function draw(){
   cards.forEach((img,i)=>{
    const side=i%2?1:-1,t=((Math.floor(i/2)*2/cards.length+pos)%1+1)%1
    img.style.transform='translate3d('+side*(14+t*166)+'%,0,'+(-170+200*t)+'cqw) rotateY('+(-side*45)+'deg)'
    img.style.opacity=Math.min(1,t*6,(1-t)*10)
   })
  }
  function tick(now){if(last)pos+=(now-last)/10800;last=now;draw();raf=requestAnimationFrame(tick)}
  const nav=add(root,'nav'),toggle=button(nav,'',()=>{playing=!playing;sync()})
  const sync=()=>{toggle.textContent=playing?'Pause':'Play';cancelAnimationFrame(raf);last=0;if(playing&&visible)raf=requestAnimationFrame(tick);draw()}
  button(nav,'Step',()=>{playing=false;pos+=.09;sync()})
  const ob=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
  ob.observe(box);sync();signal.addEventListener('abort',()=>{cancelAnimationFrame(raf);ob.disconnect()})
 })
 register(68,(root,items,opts,signal)=>{
  const box=setup(root,`section{display:grid;grid-template-columns:49% 1fr;height:clamp(380px,58cqw,740px);overflow:auto;scroll-snap-type:y proximity}img{position:sticky;top:0;height:clamp(380px,58cqw,740px)}article{padding:9%;min-height:clamp(380px,58cqw,740px);display:flex;flex-direction:column;justify-content:center;scroll-snap-align:start;overflow-wrap:anywhere}h3{font:clamp(22px,5cqw,62px)/1 Georgia;margin:0}`)
  box.tabIndex=0;box.ariaLabel='Scroll chapters'
  const img=image(box,items[0]),copy=add(box,'div')
  const chapters=items.map(x=>{const block=add(copy,'article');add(block,'h3',x.title);add(block,'p',x.description||x.alt);return block})
  let active=0
  function update(){
   const index=chapters.reduce((i,c,k)=>c.offsetTop<=box.scrollTop+box.clientHeight*.5?k:i,0)
   if(index===active)return
   active=index;img.src=items[index].src;img.alt=items[index].alt
   if(!quiet())img.animate([{opacity:.2},{opacity:1}],{duration:420})
  }
  box.onscroll=update;const ro=new ResizeObserver(update);ro.observe(box);signal.addEventListener('abort',()=>ro.disconnect())
 })
 register(70,(root,items)=>{
  const box=setup(root,`section{display:grid;gap:8px;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense;grid-auto-rows:clamp(80px,16cqw,290px);background:transparent}figure{margin:0;position:relative;overflow:hidden;border-radius:8px}figcaption{position:absolute;bottom:8px;left:8px;padding:4px;background:#14171caa;max-width:90%;overflow-wrap:anywhere}@container(max-width:510px){section{grid-template-columns:repeat(2,minmax(0,1fr))}}`)
  items.forEach((x,i)=>{
   const cell=add(box,'figure');cell.style.gridColumn='span '+(x.cols===1?1:x.cols===2||i%5===0||i%5===3?2:1)
   cell.style.gridRow='span '+(x.rows===1?1:x.rows===2||i%5===0?2:1)
   image(cell,x);add(cell,'figcaption',x.title)
  })
 })
 register(71,(root,items,opts,signal)=>{
  const box=setup(root,`section{display:grid;align-content:center;justify-items:center;min-height:310px;gap:14px;background:#dfe9d5;color:#182822}i{position:absolute;top:0;left:0;pointer-events:none;border-radius:50%;width:18px;height:18px;background:#fc602d;mix-blend-mode:multiply}a{font:clamp(24px,4cqw,50px) Georgia}`)
  const slot=add(box,'slot')
  for(const item of items.slice(0,3)){const a=add(slot,'a',item.title);if(/^(https?:|#|\/)/i.test(item.href))a.href=item.href}
  const dots=Array.from({length:9},()=>({el:add(box,'i')}))
  let x,y,frame,over=false
  function draw(){
   let tx=x,ty=y
   dots.forEach((p,i)=>{
    p.x+=(tx-p.x)*.47;p.y+=(ty-p.y)*.47
    p.el.style.transform='translate('+(p.x-9)+'px,'+(p.y-9)+'px) scale('+((1-i/10)*(over?2:1))+')'
    tx=p.x;ty=p.y
   })
   if(Math.hypot(x-tx,y-ty)>.25)frame=requestAnimationFrame(draw)
  }
  function clear(){cancelAnimationFrame(frame);dots.forEach(p=>p.el.hidden=true)}
  clear();box.onpointerleave=clear;signal.addEventListener('abort',clear)
  box.onpointermove=e=>{
   if(quiet()||e.pointerType==='touch')return
   const b=box.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;over=e.composedPath().some(n=>n.matches?.('a,button'))
   for(const p of dots)if(p.el.hidden){p.el.hidden=false;p.x=x;p.y=y}
   cancelAnimationFrame(frame);draw()
  }
 })
}
