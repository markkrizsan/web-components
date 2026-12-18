{
const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function links(parent,items){
 return items.map(item=>{
  const a=document.createElement('a')
  a.textContent=item.title||item.alt||'View'
  const url=String(item.href||'').trim()
  if(url && ['https:','http:','mailto:','tel:'].includes(new URLSafe(url).protocol))a.href=url
  else if(url.startsWith('#'))a.href=url
  else {a.tabIndex=0;a.role='button';a.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();a.click()}}}
  parent.append(a);return a
 })
}
function URLSafe(url){try{return new URL(url,document.baseURI)}catch{return {}}}
register(10,(root,items,opts,signal)=>{
 root.innerHTML=`<style>
 nav{display:flex;position:relative;isolation:isolate;margin:auto;max-width:100%;width:max-content;overflow:auto;padding:5px;background:#e8e9e8;border-radius:40px;scrollbar-width:none}
 a{border:none;color:#202324;font:500 15px system-ui;padding:13px 20px;text-decoration:none;cursor:pointer;white-space:nowrap;transition:color .24s}
 a[aria-current]{color:white}a:focus-visible{outline-offset:-4px}
 i{position:absolute;top:5px;bottom:5px;left:0;border-radius:30px;z-index:-1;background:#202324;transition:transform .44s cubic-bezier(.22,.86,.24,1),width .4s}
 @media(prefers-reduced-motion:reduce){a,i{transition:none}}</style><nav aria-label="Sections"><i></i></nav>`
 const nav=root.querySelector('nav'),pill=nav.firstChild,tabs=links(nav,items)
 let current=tabs[0]
 function position(){
  if(!current)return
  pill.style.width=current.offsetWidth+'px'
  pill.style.transform='translateX('+current.offsetLeft+'px)'
 }
 function select(a){
  current?.removeAttribute('aria-current');current=a;a.setAttribute('aria-current','page')
  position()
 }
 if(current)select(current)
 for(const a of tabs)a.onclick=()=>{select(a);nav.scrollTo({left:a.offsetLeft+(a.offsetWidth-nav.clientWidth)/2,behavior:quiet()?'instant':'smooth'})}
 const ro=new ResizeObserver(position)
 tabs.forEach(a=>ro.observe(a));signal.addEventListener('abort',()=>ro.disconnect())
})
register(13,(root,items,opts)=>{
 root.innerHTML=`<style>
 :host{container-type:inline-size}
 nav,div{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
 nav{background:#182020;color:white;border-radius:27px;padding:9px 17px;font:15px system-ui}
 b{margin-right:auto;overflow-wrap:anywhere;max-width:100%}
 a{color:inherit;text-decoration:none;cursor:pointer;border:none;padding:0;min-height:0;line-height:1.5}
 span{display:block;height:1.5em;overflow:hidden}
 i{display:block;font-style:normal;transition:transform .35s}
 a:is(:hover,:focus-visible) i{transform:translateY(-100%)}
 button,nav>a{color:#172121;background:#dcf5bd;border:0;border-radius:30px;padding:11px 16px}
 button{display:none}
 @container(max-width:740px){button{display:block}div{order:4;width:100%;align-items:start;flex-direction:column;padding:16px}button[aria-expanded=false]~div{display:none}}
 @media(prefers-reduced-motion:reduce){i{transition:none}}</style>
 <nav><b></b><button type="button" aria-expanded="false" aria-controls="sections">Menu</button><div id="sections"></div></nav>`
 const nav=root.querySelector('nav'),toggle=root.querySelector('button')
 root.querySelector('b').textContent=opts.label||'Studio'
 const all=links(root.querySelector('div'),items)
 if(opts.href)all.push(...links(nav,[{title:'Contact ↗',href:opts.href}]))
 function open(on){toggle.setAttribute('aria-expanded',String(on));toggle.textContent=on?'Close':'Menu'}
 toggle.onclick=()=>open(toggle.getAttribute('aria-expanded')==='false')
 nav.onkeydown=e=>{if(e.key==='Escape'&&toggle.offsetWidth){open(false);toggle.focus()}}
 for(const a of all){
  const i=document.createElement('i'),s=document.createElement('span')
  i.textContent=a.textContent;const copy=i.cloneNode(true);copy.setAttribute('aria-hidden','true')
  s.append(i,copy);a.replaceChildren(s);a.onclick=()=>open(false)
 }
})
register(16,(root,items,opts,signal)=>{
 root.innerHTML=`<style>p{margin:0;font:clamp(30px,6vw,92px)/1.05 Georgia;letter-spacing:-.04em;overflow-wrap:anywhere}span{display:inline-block;max-width:100%}</style><p></p>`
 const p=root.querySelector('p')
 const words=String(opts.label||items.map(x=>x.title).join(' ')).trim().split(/\s+/).map(w=>{
  const s=document.createElement('span');s.textContent=w;p.append(s,' ');return s
 })
 function paint(){
  const box=p.getBoundingClientRect()
  const progress=(innerHeight*.89-box.top)/(innerHeight*.47+box.height*.45)
  words.forEach((s,i)=>{
   const k=quiet()?1:Math.max(0,Math.min(1,progress*(words.length+2)-i))
   s.style.opacity=.35+k*.65;s.style.transform='translateY('+(1-k)*.25+'em)'
  })
 }
 document.addEventListener('scroll',paint,{signal,capture:true,passive:true})
 window.addEventListener('resize',paint,{signal})
 const ro=new ResizeObserver(paint);ro.observe(p);signal.addEventListener('abort',()=>ro.disconnect());paint()
})
for(const rank of [14,20])register(rank,(root,items,opts,signal)=>{
 const arc=rank===14
 root.innerHTML=`<style>
 section{overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;position:relative;outline-offset:-4px}
 section:active{cursor:grabbing}
 figure{margin:0;position:absolute;left:0;top:0}
 img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:9px;display:block;pointer-events:none}
 figcaption{margin:10px 0;font:14px system-ui;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
 nav{display:flex;align-items:center;gap:10px;padding:12px 0}
 output{margin-right:auto}
 button{cursor:pointer;font:16px system-ui;color:inherit;background:none;border:1px solid;border-radius:32px;padding:10px 16px;min-height:44px}
 </style><section tabindex="0" aria-label="Drag or use arrow keys"></section><nav><output></output><button aria-label="Previous">←</button><button aria-label="Next">→</button><button>Play</button></nav>`
 if(!items.length)return
 const view=root.querySelector('section'),out=root.querySelector('output'),[prev,next,play]=root.querySelectorAll('button')
 const cards=Array.from({length:arc?Math.max(7,items.length):items.length},()=>{
  const f=document.createElement('figure');f.append(document.createElement('img'),document.createElement('figcaption'));view.append(f);return f
 })
 let width,step,visible,pos=0,target=0,drag=null,raf,velocity=0,timer,playing=false
 const mod=x=>((x%items.length)+items.length)%items.length
 const bound=x=>arc?x:Math.max(0,Math.min(x,items.length-visible))
 function draw(){
  out.textContent=(mod(Math.round(pos))+1)+' / '+items.length
  cards.forEach((card,i)=>{
   const n=arc?Math.floor(pos)-2+i:i
   const index=mod(n)
   if(card.dataset.i!==String(index)){
    const item=items[index],img=card.firstChild
    img.src=item.src;img.alt=item.alt||'';card.lastChild.textContent=item.title||item.alt
    card.dataset.i=index
   }
   const x=(n-pos)*step,d=(x+(step-12)/2)/width-.5
   card.style.transform='translate('+x+'px,'+(arc?width*.31*d*d+10:0)+'px) rotate('+(arc?d*30:0)+'deg)'
  })
 }
 function layout(){
  width=view.clientWidth||1;visible=arc?width<560?1.65:3.6:Math.min(items.length,width<520?1:width<800?2:3)
  step=(width+12)/visible
  cards.forEach(c=>c.style.width=step-12+'px')
  view.style.height=((step-12)*1.25+48+(arc?width*.17+24:0))+'px'
  pos=target=bound(pos);draw()
 }
 function animate(){
  pos=quiet()?target:pos+(target-pos)*.15
  if(Math.abs(pos-target)<.002)pos=target
  draw();if(pos!==target)raf=requestAnimationFrame(animate)
 }
 function move(delta){
  cancelAnimationFrame(raf);target=bound(Math.round(target)+delta);animate()
 }
 prev.onclick=()=>move(-1);next.onclick=()=>move(1)
 view.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}
 view.onpointerdown=e=>{cancelAnimationFrame(raf);view.setPointerCapture(e.pointerId);drag=e;velocity=0}
 view.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.pointerId)return
  const delta=(drag.clientX-e.clientX)/step
  velocity=delta/Math.max(8,e.timeStamp-drag.timeStamp);pos=bound(pos+delta);drag=e;draw()
 }
 view.onpointerup=view.onpointercancel=e=>{
  if(!drag)return
  target=pos+(arc&&!quiet()&&e.timeStamp-drag.timeStamp<80?Math.max(-2,Math.min(2,velocity*145)):0)
  drag=null;move(0)
 }
 play.onclick=()=>{
  clearInterval(timer);playing=!playing;play.textContent=playing?'Pause':'Play'
  if(playing)timer=setInterval(()=>{
   if(!drag&&!document.hidden&&!view.matches(':hover,:focus'))move(!arc&&target>=items.length-visible?-Math.round(target):1)
  },3100)
 }
 const ro=new ResizeObserver(layout);ro.observe(view);layout()
 signal.addEventListener('abort',()=>{ro.disconnect();clearInterval(timer);cancelAnimationFrame(raf)})
})
}
