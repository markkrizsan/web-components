// Independent custom element renderers. Only caller-supplied image data and labels.
{
function add(parent,tag,text){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(tag==='button')n.type='button'
 parent.append(n)
 return n
}
function photo(parent,x){
 const img=add(parent,'img')
 img.alt=x.alt||'';img.src=x.src;img.draggable=false
 return img
}
function heading(x,i){return x.title||x.alt||'Item '+(i+1)}
function setup(r,css){
 add(r,'style',`
 .surface{container-type:inline-size;isolation:isolate;position:relative;color:inherit}
 .surface *{box-sizing:border-box}
 .surface button{cursor:pointer;font:inherit;color:inherit;background:none;padding:0;border:0}
 .surface img{display:block;width:100%;height:100%;object-fit:cover}
 .surface strong{display:block;font:clamp(21px,4cqw,48px)/1.06 Georgia;letter-spacing:-.03em;overflow-wrap:anywhere}
 .surface p{line-height:1.45;overflow-wrap:anywhere}
 .surface :focus-visible{outline:3px solid #f48e28;outline-offset:-4px}
 `+css+'@media(prefers-reduced-motion:reduce){.surface *,.surface *::after{transition:none!important;animation:none!important}}')
 const s=add(r,'div');s.className='surface';return s
}
register(1,(root,items,opts,signal)=>{
 const s=setup(root,`
 .stack{height:clamp(345px,63cqw,70vh);overflow:auto;padding:0 3% 18px;scroll-snap-type:y proximity}
 article{position:sticky;top:var(--top);height:76%;margin:0 0 8%;overflow:hidden;border-radius:18px;box-shadow:0 -3px 16px #0003;scroll-snap-align:start;scroll-margin-top:var(--top)}
 article div{position:absolute;inset:auto 0 0;padding:12% 6% 4%;color:white;background:linear-gradient(transparent,#000e)}
 article p{margin:.5em 0;max-height:4.35em;overflow:auto}
 article small{position:absolute;top:0;left:5%;background:#181818;color:white;padding:4px 10px}
 `)
 const rail=add(s,'div');rail.className='stack';rail.tabIndex=0;rail.setAttribute('role','region');rail.setAttribute('aria-label',opts.label||'Scroll through cards')
 const cards=items.map((x,i)=>{
 const a=add(rail,'article');a.style.setProperty('--top',i*20/items.length+'%')
 photo(a,x);add(a,'small',String(i+1).padStart(2,'0'))
 const d=add(a,'div');add(d,'strong',heading(x,i));if(x.description)add(d,'p',x.description)
 return a
 })
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)rail.addEventListener('scroll',()=>{
 const y=rail.scrollTop/(rail.scrollHeight-rail.clientHeight||1)*(cards.length-1)
 cards.forEach((c,i)=>c.style.transform='scale('+(1-.035*Math.min(3,Math.max(0,y-i)))+')')
 },{signal})
})
register(2,(root,items,opts)=>{
 const s=setup(root,`
 .surface button{width:100%;height:clamp(290px,59cqw,540px);position:relative;overflow:hidden;perspective:900px}
 button:before,button span{position:absolute;inset:43% 21% 5%;border-radius:14px;background:#af6f20}
 button:before{content:'';clip-path:polygon(0 0,36% 0,43% 10%,100% 10%,100% 100%,0 100%)}
 .surface button img{position:absolute;left:35%;top:33%;width:30%;height:43%;border:4px solid ivory;box-shadow:0 5px 12px #0003;border-radius:7px;transform:translateX(calc(var(--x)*53%)) rotate(calc(var(--x)*6deg));transition:transform .58s cubic-bezier(.2,1.42,.4,1) var(--lag)}
 button span{inset:54% 21% 5%;padding:4%;background:linear-gradient(#ffcf67,#e89931);color:#281c0a;text-align:left;transform-origin:bottom;transition:transform .4s;overflow:auto}
 button.open img{transform:translate(calc(var(--x)*94%),calc(-57% + var(--y)*29%)) rotate(calc(var(--x)*15deg))}
 button.open span{transform:rotateX(-23deg)}
 `)
 const b=add(s,'button')
 items.forEach((x,i)=>{
 const img=photo(b,x),d=items.length===1?0:2*i/(items.length-1)-1
 img.style.setProperty('--x',d);img.style.setProperty('--y',d*d);img.style.setProperty('--lag',Math.min(i*37,300)+'ms')
 })
 const f=add(b,'span');add(f,'strong',opts.label||'Collection');add(f,'small',items.length+' items')
 let pinned=false
 function show(open){b.classList.toggle('open',open);b.setAttribute('aria-expanded',open)}
 b.onpointerenter=e=>{if(e.pointerType==='mouse')show(true)}
 b.onpointerleave=()=>show(pinned)
 b.onclick=()=>show(pinned=!pinned);show(false)
})
register(3,(root,items)=>{
 const s=setup(root,`
 .board{position:relative;height:clamp(310px,60cqw,570px);background:radial-gradient(#7775 1px,transparent 1px) 0 0/16px 16px;overflow:hidden}
 .surface .sticker{position:absolute;width:min(32%,30vh);aspect-ratio:1;touch-action:none;cursor:grab;border-radius:42% 48% 39% 45%;background:#fff;padding:5px;box-shadow:0 4px 8px #0003;transform:rotate(var(--angle));transition:transform .3s,box-shadow .3s}
 .sticker img{border-radius:inherit}
 .sticker:after{content:'';position:absolute;bottom:7%;right:7%;width:0;height:0;background:linear-gradient(135deg,#999,#fff 49%,transparent 51%);transition:width .2s,height .2s}
 .sticker:hover:after,.sticker:active:after{width:28%;height:28%}
 .surface .sticker:active{transform:scale(1.08) rotate(-8deg);cursor:grabbing;box-shadow:8px 17px 19px #0005}
 `)
 const board=add(s,'div');board.className='board'
 let top=0
 items.forEach((x,i)=>{
 const b=add(board,'button');b.className='sticker';photo(b,x)
 b.setAttribute('aria-label',heading(x,i)+' — drag or use arrow keys')
 b.style.setProperty('--angle',(i%2?10:-9)+'deg')
 b.style.left=3+(i%3)*30+'%';b.style.top=6+((i*23)%48)+'%'
 let start
 function place(x,y){
 b.style.left=Math.min(100-b.offsetWidth/board.clientWidth*100,Math.max(0,100*x/board.clientWidth))+'%'
 b.style.top=Math.min(100-b.offsetHeight/board.clientHeight*100,Math.max(0,100*y/board.clientHeight))+'%'
 }
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);start=[e.clientX-b.offsetLeft,e.clientY-b.offsetTop];b.style.zIndex=++top}
 b.onpointermove=e=>{if(start&&b.hasPointerCapture(e.pointerId))place(e.clientX-start[0],e.clientY-start[1])}
 b.onlostpointercapture=()=>start=null
 b.onkeydown=e=>{
 const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key]
 if(step){e.preventDefault();b.style.zIndex=++top;place(b.offsetLeft+step[0],b.offsetTop+step[1])}
 }
 })
})
register(6,(root,items)=>{
 const s=setup(root,`
 article{position:relative;margin-bottom:8px;border-radius:12px;overflow:hidden;color:white;background:#181818}
 .surface article img{position:absolute;inset:0;opacity:.54}
 .surface article button{width:100%;display:flex;justify-content:space-between;text-align:left;position:relative;padding:22px}
 button:after{content:'+';font-size:24px}button[aria-expanded=true]:after{content:'−'}
 section{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s;position:relative;background:linear-gradient(transparent,#000b)}
 section div{overflow:hidden;padding:0 22px}
 button[aria-expanded=true]+section{grid-template-rows:1fr}
 p{margin:clamp(60px,12cqw,160px) 0 24px;max-width:48ch}
 a{display:inline-block;color:inherit;padding:12px 0 24px}
 `)
 const cards=items.map((x,i)=>{
 const a=add(s,'article');photo(a,x)
 const b=add(a,'button');add(b,'strong',heading(x,i))
 const section=add(a,'section'),d=add(section,'div');add(d,'p',x.description||x.alt||'')
 const href=x.href||opts.href
 if(/^(https?:\/\/|\/|#)/i.test(href))add(d,'a',x.cta||'Explore ↗').href=href
 b.onclick=()=>open(b.getAttribute('aria-expanded')==='true'?-1:i)
 return {b,section}
 })
 function open(k){cards.forEach(({b,section},i)=>{b.setAttribute('aria-expanded',i===k);section.inert=i!==k})}
 open(0)
})
register(7,(root,items)=>{
 if(!items.length)return
 const s=setup(root,`
 .surface button{display:block;position:relative;width:min(82%,420px);aspect-ratio:4/5;margin:auto;perspective:1150px;box-shadow:5px 4px #ccc,9px 8px #eee,12px 14px 22px #0003}
 .surface button img{position:absolute;inset:0;border-radius:2px 10px 10px 2px;transform-origin:left}
 button:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0006,transparent 3%,#0003 4%,transparent 7%);pointer-events:none}
 output{display:block;text-align:center;padding:20px}
 `)
 const b=add(s,'button'),back=photo(b,items[0]),front=photo(b,items[0]),out=add(s,'output')
 let index=0
 function turn(next){
 const old=items[index],x=items[next]
 front.getAnimations().forEach(a=>a.cancel())
 front.src=old.src;front.alt='';back.src=x.src;back.alt=x.alt
 if(index!==next&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 front.hidden=false;front.style.visibility='visible'
 front.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-96deg)',filter:'brightness(.45)',opacity:0}],{duration:730,fill:'forwards',easing:'cubic-bezier(.2,.62,.25,1)'})
 }else front.style.visibility='hidden'
 index=next;b.setAttribute('aria-label','Next page');out.textContent=(index+1)+' / '+items.length+' · '+heading(x,index)
 }
 b.onclick=()=>turn((index+1)%items.length)
 b.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn((index+(e.key==='ArrowRight'?1:-1)+items.length)%items.length)}}
 turn(0)
})
register(8,(root,items)=>{
 const s=setup(root,`
 article{position:relative;margin-left:34px;padding:15px 0 18px 28px}
 article:before{content:'';position:absolute;inset:0 auto 0 -14px;width:18px;border-left:2px solid;border-radius:100% 0 0 100%;opacity:.35}
 article:nth-child(even):before{transform:scaleX(-1);left:-32px}
 article:first-child:before{top:24px}
 .surface button{position:relative;text-align:left;padding:5px 0;width:100%}
 button:before{content:'';position:absolute;left:-51px;top:8px;border-radius:50%;width:16px;height:16px;background:currentColor;transition:transform .3s}
 button[aria-expanded=true]:before{transform:scale(1.45);background:var(--studio-accent,#e48936)}
 small{letter-spacing:.13em;display:block;margin-bottom:6px}
 .surface img{height:clamp(150px,34cqw,450px);border-radius:10px}
 `)
 items.forEach((x,i)=>{
 const a=add(s,'article'),b=add(a,'button'),d=add(a,'div')
 add(b,'small',x.group||String(i+1).padStart(2,'0'));add(b,'strong',heading(x,i))
 photo(d,x);if(x.description)add(d,'p',x.description)
 d.hidden=i!==0;b.setAttribute('aria-expanded',!d.hidden)
 b.onclick=()=>{d.hidden=!d.hidden;b.setAttribute('aria-expanded',!d.hidden)}
 })
})
}
