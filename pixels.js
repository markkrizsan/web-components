{
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function picture(x){
 const img=new Image()
 img.alt=x.alt||x.title||''
 img.draggable=false
 img.src=x.src
 return img
}
function sheets(root,css){
 const style=document.createElement('style')
 style.textContent='button{font:inherit;color:inherit;cursor:pointer;padding:0;border:0;background:none}button:focus-visible{outline:3px solid #208bff;outline-offset:-4px}img{display:block;object-fit:cover}'+css+'@media(prefers-reduced-motion:reduce){*{transition:none!important}}'
 root.append(style)
}
// Sample once. Preserve the original picture when the origin disallows sampling.
for(const rank of [37,48])register(rank,(root,items,opts,signal)=>{
 sheets(root,'button{display:block;width:100%;overflow:hidden;border-radius:8px}canvas,img{width:100%;display:block;aspect-ratio:3/2}')
 const b=document.createElement('button'),img=picture(items[0])
 b.append(img);root.append(b)
 const dots=rank===37,w=840,h=560
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const g=c.getContext('2d')
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 let x=w/2,y=h/2,active=false,frame=0,started=-Infinity
 img.decode().then(()=>{
 if(signal.aborted)return
 const k=Math.max(w/img.naturalWidth,h/img.naturalHeight)
 g.drawImage(img,(w-k*img.naturalWidth)/2,(h-k*img.naturalHeight)/2,k*img.naturalWidth,k*img.naturalHeight)
 const source=g.getImageData(0,0,w,h),data=source.data
 const light=i=>(.21*data[i]+.72*data[i+1]+.07*data[i+2])/255
 function paint(now){
 frame=0
 if(dots){
 const age=now-started
 g.fillStyle='#141519';g.fillRect(0,0,w,h)
 for(let j=3;j<h;j+=6)for(let i=3;i<w;i+=6){
 const n=4*(i+j*w)
 if(!data[n+3])continue
 const l=light(n),dx=i-x,dy=j-y,d=Math.hypot(dx,dy)||1
 const ripple=age<850&&!still()?32*Math.exp(-(((d-age*.78)/52)**2))*(1-age/850):0
 const drift=(ripple+(active?35*Math.exp(-d*d/8500):0))*(.5+l)
 g.fillStyle='rgb('+[data[n]+50,data[n+1]+48,data[n+2]+42]+')'
 g.beginPath();g.arc(i+dx/d*drift,j+dy/d*drift,1.1+l*2.8,0,2*Math.PI);g.fill()
 }
 if(age<850&&!still())queue()
 }else{
 g.putImageData(source,0,0)
 if(!active)return
 for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){
 const angle=Math.atan2(j-y,i-x)
 if(Math.hypot(i-x,j-y)>161+14*Math.sin(69*angle)+13*Math.sin(137*angle))continue
 g.fillStyle=light(4*(i+j*w))>(bayer[(i/4%4)+4*(j/4%4)]+.5)/16?'#fffef4':'#151515'
 g.fillRect(i,j,4,4)
 }
 }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(paint)}
 b.setAttribute('aria-label',(dots?'Ripple ':'Dither ')+img.alt)
 b.replaceChildren(c)
 b.onpointermove=e=>{
 if(still())return
 const r=c.getBoundingClientRect()
 x=w*(e.clientX-r.left)/r.width;y=h*(e.clientY-r.top)/r.height
 active=true;queue()
 }
 b.onpointerleave=()=>{active=false;queue()}
 b.onclick=e=>{if(!e.detail){x=w/2;y=h/2}started=performance.now();active=!active;queue()}
 signal.addEventListener('abort',()=>cancelAnimationFrame(frame),{once:true})
 paint(performance.now())
 }).catch(()=>{b.replaceWith(img)})
})
register(42,(root,items,opts,signal)=>{
 sheets(root,`section{display:block;position:relative;overflow:hidden;height:clamp(320px,48vw,650px);background:#131315;touch-action:none;cursor:grab;perspective:950px;border-radius:12px}section:active{cursor:grabbing}img{position:absolute;top:50%;left:50%;border-radius:6px;user-select:none}section:focus-visible{outline:3px solid #3978ed;outline-offset:-3px}`)
 const wall=document.createElement('section')
 wall.tabIndex=0;wall.setAttribute('aria-label','Drag or use arrow keys to explore images')
 root.append(wall)
 const tiles=Array.from({length:63},()=>{const im=new Image();im.draggable=false;wall.append(im);return im})
 let x=0,y=0,tx=0,ty=0,drag,frame=0,size=100
 function draw(){
 frame=0
 const w=wall.clientWidth,h=wall.clientHeight
 size=Math.max(w/5,h/4,118)
 const s=still()?1:.22
 x+=(tx-x)*s;y+=(ty-y)*s
 for(let n=0;n<tiles.length;n++){
 const i=n%9-4-Math.round(x),j=Math.floor(n/9)-3-Math.round(y),im=tiles[n]
 const idx=((i+3*j)%items.length+items.length)%items.length
 if(im.dataset.index!==String(idx)){im.src=items[idx].src;im.alt=items[idx].alt;im.dataset.index=idx}
 const u=i+x,v=j+y,d=u*u+v*v,f=1+.24*Math.exp(-.54*d)
 im.style.width=im.style.height=size*.93+'px'
 im.style.transform='translate(-50%,-50%) translate('+u*size*f+'px,'+v*size*f+'px) rotateY('+(-u*12)+'deg) rotateX('+v*10+'deg) scale('+(f-.015*Math.min(12,d))+')'
 }
 if(Math.abs(tx-x)+Math.abs(ty-y)>.001)queue()
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 wall.onpointerdown=e=>{wall.setPointerCapture(e.pointerId);drag=e}
 wall.onpointermove=e=>{if(drag){tx+=(e.clientX-drag.clientX)/size;ty+=(e.clientY-drag.clientY)/size;drag=e;queue()}}
 wall.onlostpointercapture=()=>drag=null
 wall.onkeydown=e=>{
 const delta={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key]
 if(delta){e.preventDefault();tx+=delta[0];ty+=delta[1];queue()}
 }
 const ro=new ResizeObserver(queue);ro.observe(wall)
 signal.addEventListener('abort',()=>{ro.disconnect();cancelAnimationFrame(frame)},{once:true})
 draw()
})
register(52,(root,items)=>{
 sheets(root,`button{display:grid;place-items:center;width:100%;background:#dedad1;overflow:hidden;perspective:840px;padding:6%;gap:16px}
 div{width:min(100%,620px);aspect-ratio:1.45;position:relative;filter:drop-shadow(0 15px 10px #22180a55)}
 i{position:absolute;overflow:hidden;transition:transform .85s cubic-bezier(.22,.77,.19,1),filter .8s;transform:var(--fold);filter:brightness(var(--shade))}
 img{width:600%;height:500%;position:absolute}
 button[aria-expanded=true] i{transform:none;filter:brightness(1)}
 i:after{content:'';position:absolute;inset:0;background:linear-gradient(var(--angle),#16110920,transparent 44%,#fff2 49%,#13110a20 52%,transparent)}
 span{font:14px system-ui;color:#221e18}`)
 const b=document.createElement('button'),d=document.createElement('div'),text=document.createElement('span')
 b.append(d,text);root.append(b)
 for(let i=0;i<30;i++){
 const col=i%6,row=Math.floor(i/6),p=document.createElement('i'),img=picture(items[0])
 img.alt='';img.style.left=-100*col+'%';img.style.top=-100*row+'%'
 p.style.cssText='width:16.85%;height:20.2%;left:'+col*100/6+'%;top:'+row*20+'%;--angle:'+(i*137)+'deg;--shade:'+(.6+(i%5)*.17)+';--fold:translate('+(2.5-col)*71+'%,'+(2-row)*70+'%) rotate('+(i*47%130-65)+'deg) scale(.68);transition-delay:'+(i%5)*27+'ms'
 p.append(img);d.append(p)
 }
 function set(open){b.setAttribute('aria-expanded',open);text.textContent=open?'Crumple print':'Unfold print';b.setAttribute('aria-label',text.textContent+' · '+items[0].alt)}
 set(false);b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true')
})
register(58,(root,items)=>{
 sheets(root,`div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
 article{overflow:hidden;position:relative;isolation:isolate;aspect-ratio:4/5;background:#232927;color:white}
 article:nth-child(even){background:#945032}
 button{position:absolute;inset:0;width:100%;height:100%;color:white;text-align:left;font:1.6rem Georgia}
 i{height:100%;width:10.15%;position:absolute;top:0;overflow:hidden;transform:perspective(380px) rotateY(90deg);transition:transform .45s ease;transform-origin:left}
 img{position:absolute;width:1000%;height:100%;top:0}
 button:is(:hover,:focus-visible,[aria-pressed=true]) i{transform:none}
 span{position:absolute;inset:auto 0 0;padding:30% 6% 8%;background:linear-gradient(transparent,#111c)}
 a{position:absolute;top:10px;right:10px;background:white;color:black;border-radius:50%;padding:11px;text-decoration:none}`)
 const grid=document.createElement('div');root.append(grid)
 for(const item of items){
 const box=document.createElement('article'),b=document.createElement('button'),s=document.createElement('span')
 for(let i=0;i<10;i++){
 const p=document.createElement('i'),img=picture(item)
 img.alt='';img.style.left=-100*i+'%';p.style.left=10*i+'%';p.style.transitionDelay=i*32+'ms';p.append(img);b.append(p)
 }
 s.textContent=item.title||item.alt;b.append(s);box.append(b);grid.append(box)
 b.setAttribute('aria-pressed','false');b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
 if(/^(https?:\/\/|#|\/[^/])/i.test(item.href)){
 const a=document.createElement('a');a.textContent='↗';a.href=item.href;a.setAttribute('aria-label','Open '+s.textContent);box.append(a)
 }
 }
})
}
