// Local scroll components never change document scrolling or consume wheel events.
;(()=>{
const quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
function add(p,tag,text){
 const el=document.createElement(tag)
 if(text!=null)el.textContent=text
 if(tag==='button')el.type='button'
 p.append(el);return el
}
function picture(p,x){
 const img=add(p,'img');img.src=x.src;img.alt=x.alt||'';img.draggable=false;return img
}
function layout(root,css){
 add(root,'style',`
 :host{container-type:inline-size}
 button,a{font:inherit;color:inherit;background:none;padding:10px 16px;border:1px solid;border-radius:32px;cursor:pointer;text-decoration:none}
 button[aria-current=true],button[aria-pressed=true]{background:#242922;color:white}
 nav{display:flex;align-items:center;gap:8px;overflow:auto;padding:6px 0;white-space:nowrap}
 output{margin-right:auto;font:14px monospace}
 img,video{width:100%;height:100%;object-fit:cover;display:block}
 figure,h3,p{margin:0}h3{font:clamp(26px,5cqw,70px)/1.05 Georgia;letter-spacing:-.04em;overflow-wrap:anywhere}
 section{position:relative;overflow:auto;height:clamp(360px,55cqw,72vh)}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 `+css)
}
function watch(el,signal,paint){
 el.addEventListener('scroll',paint,{passive:true,signal})
 const ro=new ResizeObserver(paint);ro.observe(el)
 signal.addEventListener('abort',()=>ro.disconnect());paint()
}
function jump(el,top){el.scrollTo({top,behavior:quiet()?'instant':'smooth'})}
register(26,(root,items,opts,signal)=>{
 layout(root,`
 article{height:100%;position:relative}
 h3{position:absolute;inset:auto 0 0;color:white;background:linear-gradient(transparent,#111b);padding:10% 5% 5%}
 progress{width:100%;height:6px;accent-color:#627954}`)
 const nav=add(root,'nav'),meter=add(root,'progress'),rail=add(root,'section')
 rail.tabIndex=0;rail.ariaLabel='Chapter scroll';meter.ariaLabel='Reading progress'
 const tabs=items.map((x,i)=>{
 const card=add(rail,'article');picture(card,x);add(card,'h3',x.title)
 const b=add(nav,'button',x.title)
 b.onclick=()=>jump(rail,card.offsetTop)
 return b
 })
 watch(rail,signal,()=>{
 const h=rail.clientHeight||1
 meter.value=(rail.scrollTop+h)/(rail.scrollHeight||1)
 tabs.forEach((b,i)=>b.setAttribute('aria-current',Math.round(rail.scrollTop/h)===i))
 })
})
register(27,(root,items,opts)=>{
 layout(root,`
 .shell{position:relative;overflow:hidden;--width:min(78%,350px);background:#15251e;color:white}
 article{position:relative;transition:transform .48s cubic-bezier(.2,.8,.2,1);background:#15251e;min-height:340px}
 slot>img{position:absolute;inset:0}
 article>button,aside button{position:absolute;right:16px;top:16px;background:white;color:#18281a}
 aside{position:absolute;right:0;top:0;width:var(--width);height:100%;transform:translateX(100%);padding:82px 20px 20px;overflow:auto;transition:transform .48s}
 a{display:block;font:28px Georgia;border:0;border-top:1px solid #ffffff50;border-radius:0;overflow-wrap:anywhere}
 .open article{transform:translateX(calc(-1 * var(--width)));filter:brightness(.5);cursor:pointer}
 .open aside{transform:none}
 `)
 const shell=add(root,'div'),main=add(shell,'article')
 shell.className='shell'
 const slot=add(main,'slot');picture(slot,items[0])
 const open=add(main,'button','Menu'),panel=add(shell,'aside'),close=add(panel,'button','Close')
 panel.inert=true;open.setAttribute('aria-expanded','false')
 function toggle(on){
 shell.classList.toggle('open',on);panel.inert=!on;slot.inert=on;open.hidden=on;open.setAttribute('aria-expanded',on)
 if(on&&!quiet())panel.querySelectorAll('a').forEach((a,i)=>a.animate([{opacity:0,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:310,delay:100+45*i,fill:'backwards'}))
 ;(on?close:open).focus({preventScroll:true})
 }
 for(const x of items){
 const a=add(panel,'a',x.title)
 if(/^(https?:\/\/|mailto:|tel:|#|\/|\.\.?\/)/i.test(x.href))a.href=x.href
 a.onclick=()=>toggle(false)
 }
 open.onclick=e=>{e.stopPropagation();toggle(true)}
 close.onclick=()=>toggle(false)
 main.onclick=()=>{if(!panel.inert)toggle(false)}
 shell.onkeydown=e=>{if(e.key==='Escape'&&!panel.inert)toggle(false)}
})
for(const rank of [30,34])register(rank,(root,items,opts,signal)=>{
 const reel=rank===34
 layout(root,`
 section{background:#151717;color:#fff}
 .pin{position:sticky;top:0;height:100%;overflow:hidden}
 article{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;align-items:center;background:#222720;overflow:hidden}
 img{min-height:0}
 article div{padding:8%;max-height:100%;overflow:auto}
 p{margin-top:1em}
 figure{position:absolute;inset:6% 14%;overflow:hidden}
 figcaption{position:absolute;inset:auto 0 0;padding:12% 5% 4%;font:26px Georgia;background:linear-gradient(transparent,#111c)}
 progress{width:40%;accent-color:#779176}
 @container(max-width:600px){article{grid-template-columns:1fr;grid-template-rows:52% 48%}article div{padding:4%}}`)
 const rail=add(root,'section'),pin=add(rail,'div')
 rail.tabIndex=0;rail.ariaLabel=reel?'Scroll to scrub filmstrip':'Scroll story';pin.className='pin'
 const frames=items.map(x=>{
 const f=add(pin,reel?'figure':'article')
 picture(f,x)
 if(reel)add(f,'figcaption',x.title)
 else{const text=add(f,'div');add(text,'h3',x.title);add(text,'p',x.description)}
 return f
 })
 add(rail,'div').style.height=(items.length-1)*100+'%'
 const nav=add(root,'nav'),out=add(nav,'output'),bar=add(nav,'progress')
 bar.ariaLabel='Sequence progress'
 let pos=0
 for(const n of [-1,1]){
 const b=add(nav,'button',n<0?'←':'→');b.ariaLabel=n<0?'Previous':'Next'
 b.onclick=()=>jump(rail,(Math.round(pos)+n)*rail.clientHeight)
 }
 watch(rail,signal,()=>{
 pos=rail.scrollTop/(rail.clientHeight||1)
 out.textContent=(Math.round(pos)+1)+' / '+items.length;bar.value=(pos+1)/items.length
 frames.forEach((f,i)=>{
 const d=i-(quiet()?Math.round(pos):pos)
 f.style.transform=reel?'translateX('+d*104+'%)':'translateY('+d*22+'%)'
 f.style.opacity=reel?1:Math.max(0,1-Math.abs(d)*1.05)
 f.inert=Math.abs(d)>.5
 })
 })
})
register(44,(root,items)=>{
 layout(root,`
 .wall{columns:3;column-gap:12px}
 figure{break-inside:avoid;margin-bottom:12px;position:relative;overflow:hidden}
 img{height:auto;transition:transform .6s}
 figure:hover img{transform:scale(1.07)}
 figcaption{position:absolute;inset:auto 0 0;padding:20% 12px 12px;background:linear-gradient(transparent,#111c);color:white}
 .wall.depth{columns:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;perspective:900px}
 .depth figure{aspect-ratio:3/4;transform:rotateY(-18deg);transition:transform .5s}
 .depth figure:nth-child(3n+2){transform:none}.depth figure:nth-child(3n){transform:rotateY(18deg)}
 .depth figure:hover{transform:none}.depth img{height:100%}
 @container(max-width:580px){.wall{columns:2}.wall.depth{grid-template-columns:repeat(2,1fr)}}`)
 const nav=add(root,'nav'),btn=add(nav,'button','Depth view'),wall=add(root,'div')
 wall.className='wall';btn.setAttribute('aria-pressed','false')
 btn.onclick=()=>btn.setAttribute('aria-pressed',wall.classList.toggle('depth'))
 items.forEach((x,i)=>{
 const f=add(wall,'figure'),img=picture(f,x)
 img.style.aspectRatio=['4/5','3/2','4/3','3/4'][i%4];add(f,'figcaption',x.title)
 })
})
register(47,(root,items,opts,signal)=>{
 layout(root,`
 .row{height:clamp(380px,68cqw,74vh);position:relative;overflow:hidden;background:#171714}
 figure{position:absolute;inset:4% 0;margin:auto;width:min(66%,36vh);transition:transform .45s,opacity .4s;overflow:hidden;border-radius:18px}
 figcaption{position:absolute;top:10px;left:10px;color:white;background:#111b;padding:4px 8px;pointer-events:none}`)
 const row=add(root,'div'),nav=add(root,'nav'),out=add(nav,'output');row.className='row'
 let index=0
 const frames=items.map((x,i)=>{
 const f=add(row,'figure')
 if(x.video){
 const v=add(f,'video');v.src=x.video;v.poster=x.src;v.playsInline=true;v.controls=true;v.preload='metadata'
 v.onended=()=>{if(i===index&&i+1<items.length)show(i+1)}
 signal.addEventListener('abort',()=>v.pause())
 }else picture(f,x)
 add(f,'figcaption',x.title)
 f.onclick=()=>{if(index!==i)show(i)}
 return f
 })
 function show(n){
 index=(n+items.length)%items.length
 out.textContent=(index+1)+' / '+items.length+' · '+(items[index].video?'Video':'Poster')
 frames.forEach((f,i)=>{
 let d=i-index
 if(items.length>2)d-=Math.round(d/items.length)*items.length
 f.style.transform='translateX('+d*94+'%) scale('+(d?.8:1)+')'
 f.style.opacity=Math.abs(d)>1?0:d?.55:1;f.style.zIndex=d?0:1
 f.style.visibility=Math.abs(d)>1?'hidden':'visible'
 const v=f.querySelector('video')
 if(v){v.inert=!!d;if(d)v.pause()}
 })
 }
 for(const n of [-1,1]){const b=add(nav,'button',n<0?'←':'→');b.ariaLabel=n<0?'Previous':'Next';b.onclick=()=>show(index+n)}
 show(0)
})
})()
