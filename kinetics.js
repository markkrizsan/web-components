;(()=>{
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
function setup(r,css,html){
 r.innerHTML=`<style>
 :host{container-type:inline-size;display:block}
 button,a{background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer}
 img{object-fit:cover;display:block;width:100%;height:100%;pointer-events:none}
 section{overflow:hidden;position:relative;isolation:isolate;display:grid;place-items:center}
 nav{display:flex;align-items:center;gap:8px;padding-top:12px}
 output{margin-right:auto;font:14px system-ui;overflow-wrap:anywhere}
 nav button{flex:none;width:44px;height:44px;border:1px solid;border-radius:50%}
 ${css}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style>`+html
 return s=>r.querySelector(s)
}
function photo(el,x){const im=new Image();im.src=x.src;im.alt=x.alt||x.title||'';el.append(im);return im}
const controls='<nav><output></output><button aria-label="Previous">←</button><button aria-label="Next">→</button></nav>'
function steps(root,items,paint){
 let index=0
 function shift(by){
 index=(index+by+items.length)%items.length
 const x=items[index]
 root.querySelector('output').textContent=(index+1)+' / '+items.length+' · '+(x.title||x.alt)
 paint(index,by)
 }
 root.querySelector('[aria-label=Previous]').onclick=()=>shift(-1)
 root.querySelector('[aria-label=Next]').onclick=()=>shift(1)
 root.querySelector('section').onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
 }
 shift(0);return shift
}
for(const n of [32,50])register(n,(root,items,opts,signal)=>{
 const pet=n===32
 const q=setup(root,`
 section{height:330px;background:radial-gradient(ellipse at 50% 81%,#12172266,transparent 28%),#c6d6fa}
 button,a{display:inline-flex;align-items:center;justify-content:center;gap:4px}
 a{max-width:100%;padding:14px 24px;background:#171923;color:#fff;border-radius:55px;text-decoration:none}
 span{margin-left:10px;overflow-wrap:anywhere}
 button{position:relative;width:130px;height:158px;gap:6px;border-radius:60% 60% 43% 43%;background:radial-gradient(ellipse at 33% 22%,#fff0bb,#ff8e43 47%,#a33312 90%);box-shadow:inset 0 -6px 14px #5e210659;transition:translate .55s ease}
 button:after{content:'';position:absolute;bottom:30%;width:20px;height:8px;border-bottom:3px solid #582714;border-radius:50%}
 button:before{content:'';position:absolute;top:-20px;width:29px;height:33px;background:#637f34;border-radius:90% 0;rotate:20deg}
 i{display:grid;place-items:center;background:white;width:22px;height:26px;border-radius:50%;transition:scale .3s}
 button i{width:35px;height:44px;animation:blink 5s infinite}
 @keyframes blink{47%,52%{scale:1}50%{scale:1 .07}}
 button.sleep i{animation:none;scale:1 .08}
 i:after{content:'';width:52%;aspect-ratio:1;background:#161b26;border-radius:50%;translate:var(--look,0 0);transition:translate .13s}
 `,pet?'<section><button aria-label="Bounce mascot"><i></i><i></i></button></section>':'<a><i></i><i></i><span></span></a>')
 const face=q('button,a')
 let timer
 function wake(){
 if(!pet)return
 face.classList.remove('sleep');clearTimeout(timer)
 if(!reduced())timer=setTimeout(()=>face.classList.add('sleep'),9000)
 }
 if(pet){
 face.onclick=()=>{
 wake()
 if(!reduced())face.animate([{transform:'none'},{transform:'translateY(-54px) rotateY(180deg)'},{transform:'rotateY(360deg)'}],{duration:670,easing:'ease-in-out'})
 }
 wake();signal.addEventListener('abort',()=>clearTimeout(timer))
 }else{
 q('span').textContent=opts.label||'Explore'
 const href=opts.href||items[0]?.href||'#'
 if(/^(https?:\/\/|\/|#|mailto:|tel:|\.\.?\/)/i.test(href))face.href=href
 }
 window.addEventListener('pointermove',e=>{
 if(reduced()||!face.getClientRects().length)return
 const b=face.getBoundingClientRect()
 if(b.bottom<0||b.top>innerHeight)return
 const eye=q('i').getBoundingClientRect(),x=e.clientX-eye.left-eye.width,y=e.clientY-eye.top-eye.height/2
 const k=(pet?7:4)/Math.max(16,Math.hypot(x,y))
 face.style.setProperty('--look',k*x+'px '+k*y+'px')
 if(pet){
 wake()
 const box=q('section').getBoundingClientRect()
 const dx=clamp(e.clientX-box.left-box.width/2,-box.width*.3,box.width*.3)
 face.style.translate=dx+'px '+clamp(y*.07,-18,27)+'px'
 }
 },{signal,passive:true})
})
register(41,(root,items)=>{
 const q=setup(root,`
 section{height:clamp(310px,56cqw,490px);background:#d2d2cd;perspective:1000px}
 div{position:absolute;top:13%;width:86%;height:74%;background:linear-gradient(120deg,#272824,#7c8279,#161713);border:4px solid #595958;border-radius:18px;box-shadow:0 13px 24px #0004}
 div:before{content:'';position:absolute;top:64%;left:-4%;width:108%;height:14%;background:linear-gradient(#555,#ddd,#111);border-radius:5px}
 article{position:absolute;top:18%;width:74%;height:51%;background:#fff9e7;color:#232623;border-radius:7px;display:grid;grid-template-columns:40% 1fr;gap:5%;align-items:center;padding:4%;box-shadow:0 -3px 0 #ada995,0 -6px 0 #faf1d9,0 -9px 0 #aaa690,0 -12px 0 #f8eed5;transform-origin:bottom}
 article:after{content:'';position:absolute;left:26%;bottom:-15%;width:48%;height:20%;background:linear-gradient(90deg,#232323 4%,transparent 4% 96%,#232323 96%)}
 img{min-height:0;border-radius:4px}
 strong{font:clamp(18px,5cqw,56px)/1 Georgia;overflow-wrap:anywhere}
 aside{position:absolute;top:75%;width:72%;display:flex;overflow:auto;gap:4px}
 aside button{background:#fff9e7;color:#1f221e;min-width:36px;padding:8px;border-radius:4px}
 aside button[aria-pressed=true]{background:#ffd764}
 `,'<section tabindex="0" aria-label="Card file"><div></div><article></article><aside></aside></section>'+controls)
 let active=0
 const tabs=items.map((x,i)=>{
 const b=document.createElement('button')
 b.textContent=(x.title||x.alt||String(i+1)).slice(0,1);b.ariaLabel=x.title||x.alt||String(i+1)
 b.onclick=()=>shift(i-active);q('aside').append(b);return b
 })
 const shift=steps(root,items,(i,d)=>{
 active=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const card=q('article'),x=items[i]
 card.getAnimations().forEach(a=>a.cancel())
 card.replaceChildren();photo(card,x)
 const name=document.createElement('strong');name.textContent=x.title||x.alt;card.append(name)
 if(d&&!reduced())card.animate([{transform:'rotateX('+(d>0?-104:104)+'deg)',opacity:.3},{transform:'rotateX(0deg)'}],{duration:490,easing:'cubic-bezier(.15,.7,.17,1)'})
 })
})
register(43,(root,items)=>{
 const q=setup(root,`
 section{height:clamp(310px,68cqw,610px);background:#e6e0d4}
 section button{width:clamp(160px,46cqw,380px);height:72%;position:absolute;box-shadow:0 8px 23px #29160544;background:#fff;padding:8px 8px 24px}
 `,'<section></section>'+controls)
 const stage=q('section')
 const shift=steps(root,items,(i,d)=>{
 const old=stage.firstChild
 stage.replaceChildren()
 for(let j=0;j<Math.min(5,items.length);j++){
 const b=document.createElement('button')
 b.style.transform='rotate('+(j%2?-1:1)*j*4+'deg)'
 b.style.zIndex=5-j;b.inert=j>0;b.ariaLabel='Next photo'
 photo(b,items[(i+j)%items.length]);b.onclick=()=>shift(1);stage.append(b)
 }
 if(old&&d&&!reduced()){
 old.inert=true;old.style.zIndex=8;stage.append(old)
 old.animate([{transform:'none'},{transform:'translateX('+(d*95)+'%) rotate('+(d*22)+'deg)',opacity:0}],{duration:470,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.remove()
 }
 })
})
register(51,(root,items,opts,signal)=>{
 const q=setup(root,`
 section{height:455px;background:radial-gradient(circle at 50% 20%,#323953,#10111b)}
 button{position:absolute;top:164px;background:linear-gradient(132deg,#ffffffe0,#bcc6d6);color:#171d26;width:174px;height:228px;border-radius:14px;transform-origin:center -164px;box-shadow:0 15px 40px #0007;cursor:grab;touch-action:none;padding:17px;user-select:none}
 button:active{cursor:grabbing}
 button:before{content:'';position:absolute;bottom:98%;height:168px;width:20px;left:calc(50% - 10px);background:repeating-linear-gradient(45deg,#cb5528 0 2px,#ff6730 2px 4px)}
 button:after{content:'';position:absolute;top:-15px;width:22px;height:19px;left:calc(50% - 14px);border:3px solid silver;border-radius:8px}
 img{height:72%;border-radius:7px;margin-bottom:10px}
 `,'<section><button aria-label="Swing pass"></button></section>')
 const pass=q('button');photo(pass,items[0]);pass.append(opts.label||items[0].title||'Visitor')
 let angle=0,v=0,last,frame,drag=false
 function paint(){pass.style.transform='rotate('+angle+'rad)'}
 function tick(t){
 const dt=clamp((t-last)/1000,0,.032);last=t
 v+=(-24*Math.sin(angle)-3.2*v)*dt;angle+=v*dt
 if(reduced()||Math.abs(angle)+Math.abs(v)<.002){angle=v=0;paint();return}
 paint();frame=requestAnimationFrame(tick)
 }
 function toss(){cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(tick)}
 pass.onpointerdown=e=>{
 if(reduced())return
 cancelAnimationFrame(frame);drag=true;pass.setPointerCapture(e.pointerId);last=e.timeStamp;v=0
 }
 pass.onpointermove=e=>{
 if(!drag)return
 const b=q('section').getBoundingClientRect()
 const a=clamp(Math.atan2(b.left+b.width/2-e.clientX,e.clientY-b.top),-1.3,1.3)
 v=clamp((a-angle)*1000/Math.max(10,e.timeStamp-last),-3,3);angle=a;last=e.timeStamp;paint()
 }
 pass.onlostpointercapture=()=>{drag=false;toss()}
 pass.onclick=e=>{if(!e.detail&&!reduced()){v=2;toss()}}
 signal.addEventListener('abort',()=>cancelAnimationFrame(frame))
})
register(64,(root,items,opts,signal)=>{
 const q=setup(root,`
 section{height:clamp(330px,56cqw,610px);perspective:1200px;background:#18191c}
 div{position:relative;width:min(36%,300px);height:56%;transform-style:preserve-3d;transition:transform .84s cubic-bezier(.23,.73,.18,1)}
 section button{position:absolute;inset:0;transition:filter .5s}
 img{border-radius:10px}
 `,'<section tabindex="0" aria-label="Orbit"><div></div></section>'+controls)
 const ring=q('div')
 let rot=0,active=0
 const cards=items.map((x,i)=>{
 const b=document.createElement('button');photo(b,x);ring.append(b)
 b.onclick=()=>{const delta=i-active;shift(delta===0?1:Math.abs(delta)>items.length/2?delta-Math.sign(delta)*items.length:delta)}
 return b
 })
 function layout(){
 const r=Math.min(360,q('section').clientWidth*.32)
 cards.forEach((b,i)=>b.style.transform='rotateY('+i*360/items.length+'deg) translateZ('+r+'px) rotateY('+(-i*360/items.length-rot)+'deg)')
 }
 const shift=steps(root,items,(i,d)=>{
 active=i;rot-=d*360/items.length
 ring.style.transform='rotateX(-16deg) rotateY('+rot+'deg)'
 cards.forEach((b,j)=>{b.style.filter=i===j?'none':'brightness(.55)';b.style.transition='transform .84s cubic-bezier(.23,.73,.18,1),filter .5s';b.setAttribute('aria-pressed',i===j)})
 layout()
 })
 const ro=new ResizeObserver(layout);ro.observe(q('section'));signal.addEventListener('abort',()=>ro.disconnect())
})
})()
