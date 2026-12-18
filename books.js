// A spread turns at the center seam. The reader preserves the aspect of full pages.
register(11,(root,items)=>{
 root.innerHTML=`<style>
 :host{display:block}*{box-sizing:border-box}.book{display:flex;perspective:1600px;position:relative;background:#191915;padding:4%}
 figure{position:relative;flex:1;margin:0;min-width:0;background:#f9f5eb;color:#191915;padding:3%;box-shadow:0 8px 20px #0004}
 figure:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0003,transparent 12%,transparent 96%,#0001)}
 img{width:100%;display:block;aspect-ratio:4/5;object-fit:cover} figcaption{padding-top:10px;font:italic 1em Georgia;overflow-wrap:anywhere}
 nav{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
 button{font:inherit;color:inherit;border:1px solid;background:none;border-radius:50%;width:46px;height:46px;cursor:pointer}button:disabled{opacity:.38}
 </style><div class="book"></div><nav><button aria-label="Previous spread">←</button><output></output><button aria-label="Next spread">→</button></nav>`
 const book=root.querySelector('.book'),[prev,next]=root.querySelectorAll('button')
 let start=0
 function draw(dir){
 const old=dir>0?book.lastElementChild:book.firstElementChild
 book.replaceChildren()
 for(let i=start;i<start+2;i++){
 const page=document.createElement('figure'),x=items[i]
 if(x){
 const img=new Image();img.src=x.src;img.alt=x.alt
 const text=document.createElement('figcaption');text.textContent=x.title
 page.append(img,text)
 }
 book.append(page)
 }
 if(old&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const leaf=dir>0?book.firstElementChild:book.lastElementChild
 Object.assign(old.style,{position:'absolute',top:'6%',bottom:'6%',width:'46%',left:dir>0?'50%':'4%',transformOrigin:dir>0?'left':'right',zIndex:1})
 book.append(old)
 old.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(-90*dir)+'deg)'}],{duration:270,fill:'forwards'}).onfinish=()=>old.remove()
 leaf.style.transformOrigin=dir>0?'right':'left'
 leaf.animate([{transform:'rotateY('+(90*dir)+'deg)'},{transform:'rotateY(0)'}],{duration:300,delay:265,fill:'backwards',easing:'ease-out'})
 }
 prev.disabled=start===0;next.disabled=start+2>=items.length
 root.querySelector('output').textContent=(start+1)+'–'+Math.min(start+2,items.length)+' / '+items.length
 }
 prev.onclick=()=>{start-=2;draw(-1)}
 next.onclick=()=>{start+=2;draw(1)}
 draw(0)
})
register(24,(root,items,opts)=>{
 root.innerHTML=`<style>:host{display:block}section{background:#282828;overflow:auto;height:clamp(310px,60vh,820px);perspective:1100px}img{display:block;margin:auto;height:100%;transform-origin:left}nav{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:10px 0}button,a{font:inherit;padding:10px 14px;border:1px solid;border-radius:22px;background:transparent;color:inherit;cursor:pointer}iframe{width:100%;height:100%;border:0}output{margin-right:auto}</style><section></section><nav></nav>`
 const stage=root.querySelector('section'),nav=root.querySelector('nav')
 if(opts.pdf){
 const view=document.createElement('iframe'),open=document.createElement('a')
 view.title='Document';view.src=open.href=opts.pdf;open.textContent='Open PDF ↗';open.target='_blank';open.rel='noopener'
 stage.append(view);nav.append(open);return
 }
 nav.innerHTML='<output></output><button>Previous</button><button>Next</button><button aria-label="Zoom out">−</button><button aria-label="Zoom in">+</button>'
 const [back,next,less,more]=nav.querySelectorAll('button'),img=new Image()
 stage.append(img)
 let i=0,z=1
 function show(step=0){
 i+=step;img.src=items[i].src;img.alt=items[i].alt;img.style.height=z*100+'%'
 if(step){
 stage.scrollTo(0,0)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{transform:'rotateY('+(-50*step)+'deg)',opacity:.25},{transform:'none',opacity:1}],{duration:330})
 }
 nav.firstChild.textContent=(i+1)+' / '+items.length+' · '+z*100+'%'
 back.disabled=i===0;next.disabled=i===items.length-1;more.disabled=z>=3;less.disabled=z<=.5
 }
 back.onclick=()=>show(-1);next.onclick=()=>show(1)
 less.onclick=()=>{z-=.25;show()};more.onclick=()=>{z+=.25;show()};show()
})
