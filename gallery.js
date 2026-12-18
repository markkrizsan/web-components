(()=>{
const base=`
:host{display:block;color:inherit;font:inherit;min-width:0}
*{box-sizing:border-box}
button,a{font:inherit;color:inherit;cursor:pointer;background:none;border:1px solid;border-radius:40px;padding:10px 17px;min-height:44px}
:focus-visible{outline:3px solid var(--studio-accent,#cf603a);outline-offset:3px}
img{width:100%;display:block;object-fit:cover}
nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}
output{margin-right:auto;font:14px system-ui}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`
function define(tag,attrs,render){
 if(customElements.get(tag))return
 customElements.define(tag,class extends HTMLElement{
 static observedAttributes=attrs
 constructor(){super();this.attachShadow({mode:'open'})}
 connectedCallback(){this.update()}
 attributeChangedCallback(){if(this.isConnected)this.update()}
 disconnectedCallback(){this.cleanup?.()}
 update(){
 this.cleanup?.()
 const root=this.shadowRoot
 root.querySelector('dialog')?.close()
 root.innerHTML='<style>'+base+'</style>'
 render(this,root,k=>this.getAttribute(k)||'')
 }
 })
}
function make(root,html,css){
 root.querySelector('style').textContent+=css
 root.append(document.createRange().createContextualFragment(html))
 return s=>root.querySelector(s)
}
function photos(el,r,get){
 const grid=el.localName==='studio-grid'
 let items
 try{items=JSON.parse(get('items')).filter(x=>x&&typeof x.src==='string'&&typeof x.alt==='string')}catch{}
 if(!items?.length){r.append('Add images with descriptions.');return}
 const q=make(r,(grid?'<nav class="filters"></nav><div class="grid"></div><dialog aria-label="Photo viewer"><button class="close">Close</button>':'')+
 '<div class="stage" tabindex="0" aria-label="Use left and right arrows"><img></div><nav><output aria-live="polite"></output><button aria-label="Previous">←</button><button aria-label="Next">→</button></nav>'+(grid?'</dialog>':''),`
 :host{container-type:inline-size}
 .grid{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:12px}
 .grid button{padding:0;border:0;border-radius:0;overflow:hidden}
 .grid img{aspect-ratio:4/5;transition:transform .7s}
 .grid button:hover img{transform:scale(1.06)}
 button[aria-pressed=true]{background:var(--studio-accent,#d5f292);color:#181818;border-color:transparent}
 dialog{width:min(92vw,1100px);background:#141513;color:#fff;border:none}
 dialog::backdrop{background:#101010e6}
 .close{margin-bottom:10px}
 .stage{overflow:hidden;touch-action:pan-y}
 .stage img{height:clamp(245px,48cqw,72vh);user-select:none}
 dialog .stage img{object-fit:contain;height:60vh}
 @container(max-width:580px){.grid{grid-template-columns:1fr}.stage img{height:105cqw}}`)
 let index=0,list=items,start
 const stage=q('.stage'),img=q('.stage img'),dialog=q('dialog')
 img.draggable=false
 function show(i){
 index=(i+list.length)%list.length
 const item=list[index]
 img.src=item.src;img.alt=item.alt
 q('output').textContent=(index+1)+' / '+list.length+'    '+item.alt
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 img.getAnimations().forEach(a=>a.cancel())
 img.animate([{transform:'scale(1.065)',opacity:.5},{transform:'scale(1)',opacity:1}],{duration:540,easing:'cubic-bezier(.18,.74,.22,1)'})
 }
 el.dispatchEvent(new CustomEvent('studio-change',{bubbles:true,detail:{index:items.indexOf(item)}}))
 }
 q('[aria-label=Next]').onclick=()=>show(index+1)
 q('[aria-label=Previous]').onclick=()=>show(index-1)
 el.onkeydown=e=>{if((!grid||dialog.open)&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}}
 stage.onpointerdown=e=>{start=e.clientX;stage.setPointerCapture(e.pointerId)}
 stage.onpointercancel=()=>start=null
 stage.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>40)show(index+(start>e.clientX?1:-1));start=null}
 if(!grid)return show(0)
 q('.close').onclick=()=>dialog.close()
 const filters=q('.filters'),tiles=q('.grid')
 tiles.style.setProperty('--columns',Math.min(6,Math.max(1,parseInt(get('columns'))||3)))
 for(const group of new Set(['All',...items.map(x=>x.group).filter(Boolean)])){
 const b=document.createElement('button');b.textContent=group;filters.append(b)
 b.onclick=()=>{
 for(const f of filters.children)f.setAttribute('aria-pressed',f===b)
 list=items.filter(x=>group==='All'||x.group===group)
 tiles.replaceChildren(...list.map((x,i)=>{
 const t=document.createElement('button'),pic=new Image();pic.src=x.src;pic.alt=x.alt;t.append(pic)
 t.onclick=()=>{dialog.showModal();show(i)}
 return t
 }))
 }
 }
 filters.hidden=filters.children.length===1
 if(filters.hidden)filters.style.display='none'
 filters.firstChild.click()
}
define('studio-grid',['items','columns'],photos)
// Studio OS favorites. Use inside the shared components.js closure.
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const label=x=>x.title||x.alt
function node(parent,tag,text){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;parent.append(n);return n
}
function photo(parent,x){
 const img=node(parent,'img');img.alt=x.alt;img.src=x.src;img.draggable=false;return img
}
function action(parent,text,fn){
 const b=node(parent,'button',text);b.type='button';b.onclick=fn;return b
}
function motion(el,frames,ms=550){
 if(!reduced())return el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.75,.22,1)'})
}
const shelf=`
:host{container-type:inline-size}
.track{display:flex;gap:8px;height:clamp(290px,46cqw,630px);align-items:center;overflow:hidden;touch-action:pan-y;position:relative}
.card{position:relative;min-width:0;overflow:hidden;padding:0;border:0;border-radius:4px;height:100%;flex:1;transition:flex .55s,height .55s,transform .65s,filter .55s,opacity .45s}
.card img{height:100%}
.card span{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#000c);color:white;text-align:left;padding:45px 10px 10px;overflow-wrap:anywhere}
.card:focus-visible{outline-offset:-4px}
h3{font:clamp(24px,4cqw,56px)/1.05 Georgia;margin:.35em 0}
p{max-width:55ch}
a{display:inline-block;text-decoration:none}
@container(max-width:520px){.track{height:380px}.card:not([aria-pressed=true]) span{display:none}}`
function link(parent,x){
 if(!x.href||! /^(https?:\/\/|\/[^/]|#)/i.test(x.href))return
 node(parent,'a',x.cta||'Explore ↗').href=x.href
}
function collection(kind,run){
 define('studio-'+kind,['items'],(el,r,get)=>{
 let xs
 try{xs=JSON.parse(get('items')).filter(x=>x?.src&&typeof x.alt==='string')}catch{}
 if(!xs?.length){r.append('Choose images with descriptions.');return}
 r.querySelector('style').textContent+=shelf
 run(el,r,xs,kind)
 })
}
for(const id of ['arcflow','highlight','focus','depth'])collection(id,(el,r,items,kind)=>{
 const expand=kind==='highlight'
 const track=node(r,'div'),nav=node(r,'nav'),count=node(nav,'output'),body=node(r,'div')
 track.className='track';count.setAttribute('aria-live','polite')
 let xs=items,index=0,cards=[],start
 function select(n){
 index=(n+xs.length)%xs.length
 const x=xs[index]
 cards.forEach((b,i)=>{
 let d=i-index
 if(xs.length>2)d=((d+Math.floor(xs.length/2)+xs.length)%xs.length)-Math.floor(xs.length/2)
 const a=Math.abs(d)
 b.setAttribute('aria-pressed',!a)
 if(expand){
 b.style.flex=a?'1':'3.5'

 }else{
 const arc=kind==='arcflow'
 const previous=Number(b.dataset.distance)
 b.dataset.distance=d
 const jumped=Math.abs(previous-d)>1
 if(jumped)b.style.transition='none'
 Object.assign(b.style,{position:'absolute',width:arc?'38%':'54%',left:arc?'31%':'23%',height:arc?'76%':'96%',zIndex:10-Math.min(9,a),opacity:a>2?0:a&&kind==='focus'?.58:1,pointerEvents:a>2?'none':'auto',transform:arc?
 'translate('+d*105+'%,'+a*a*13+'%) rotate('+d*13+'deg)':
 'perspective(900px) translateX('+d*87+'%) translateZ('+(-a*130)+'px) rotateY('+(-d*17)+'deg)',filter:kind==='depth'?'blur('+a*4+'px)':'none'})
 if(jumped){
 void b.offsetWidth
 b.style.transition=''
 motion(b,[{opacity:0},{opacity:Number(b.style.opacity)}],380)
 }
 b.tabIndex=a>1?-1:0
 }
 })
 count.textContent=(index+1)+' / '+xs.length+'  '+label(x)
 body.replaceChildren()
 if(x.description)node(body,'p',x.description)
 link(body,x)
 el.dispatchEvent(new CustomEvent('studio-change',{bubbles:true,detail:{index:items.indexOf(x)}}))
 }
 function draw(){
 track.replaceChildren()
 cards=xs.map((x,i)=>{
 const b=action(track,null,()=>select(i));b.className='card';photo(b,x);node(b,'span',label(x))

 return b
 })
 select(0)
 }
 action(nav,'←',()=>select(index-1)).ariaLabel='Previous'
 action(nav,'→',()=>select(index+1)).ariaLabel='Next'
 track.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(index+(e.key==='ArrowLeft'?-1:1));cards[index].focus()}}
 track.onpointerdown=e=>{start=e.clientX}
 track.onpointercancel=()=>start=null
 track.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>45){
 select(index+(start>e.clientX?1:-1));track.addEventListener('click',ev=>ev.stopPropagation(),{once:true,capture:true,signal:AbortSignal.timeout(200)})}start=null}
 draw()
})
collection('vertical',(el,r,xs)=>{
 const rail=make(r,'<div class="rail" tabindex="0" aria-label="Scroll through projects"></div>',`
 .rail{position:relative;height:clamp(340px,56cqw,690px);overflow:auto;scroll-snap-type:y proximity;scrollbar-width:thin}
 figure{height:80%;margin:0 0 3%;position:relative;overflow:hidden;scroll-snap-align:center}
 img{height:100%}
 figcaption{position:absolute;bottom:12px;left:12px;color:white;background:#111a;padding:8px}`)('.rail')
 const entries=xs.map(x=>{
 const f=node(rail,'figure');photo(f,x);node(f,'figcaption',label(x));return f
 })
 function paint(){
 const h=rail.clientHeight;if(!h)return
 const center=rail.scrollTop+h/2
 entries.forEach(b=>{
 const d=(b.offsetTop+b.offsetHeight/2-center)/h
 b.firstChild.style.transform=reduced()?'none':'scale('+Math.max(1,1.18-Math.abs(d)*.42)+')'
 })
 }
 rail.onscroll=paint
 const observer=new ResizeObserver(paint);observer.observe(rail);el.cleanup=()=>observer.disconnect()
})
})()
