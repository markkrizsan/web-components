// Pointer surfaces share repaint scheduling. No idle animation loop.
;(()=>{
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
function link(parent,text,url){
 const a=document.createElement('a')
 a.textContent=text
 if(url&&/^(https?:\/\/|mailto:|tel:|#|\.\.?\/|\/(?!\/))/i.test(url))a.href=url
 parent.append(a)
 return a
}
for(const rank of [18,19,22])register(rank,(root,items,opts,signal)=>{
 const mark=rank===19, pattern=rank===22
 root.innerHTML=`<style>
 canvas{display:block;width:100%;height:clamp(230px,32vw,460px);background:var(--surface-bg,#121720);color:var(--surface-ink,#d6eaff)}
 </style><canvas></canvas>`
 const c=root.querySelector('canvas'),ctx=c.getContext('2d')
 if(mark){c.role='img';c.ariaLabel=opts.label||'STUDIO'}
 else c.setAttribute('aria-hidden','true')
 let w,h,step,dots=[],x=0,y=0,power=0,hover=false,frame=0
 function paint(now){
  frame=0
  power+=((hover?1:0)-power)*.19
  if(power<.005&&!hover)power=0
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle=ctx.strokeStyle=getComputedStyle(c).color
  const radius=Math.min(w*.35,145)
  for(const [a,b,seed] of dots){
   let u=a,v=b,r=mark?step*.43:1.55
   const dx=a-x,dy=b-y,dist=Math.hypot(dx,dy)||1
   const f=power*Math.max(0,1-dist/radius)**2
   if(mark){
    u+=f*(dx-dy*.48)*radius*.6/dist
    v+=f*(dy+dx*.48)*radius*.6/dist
   }else if(pattern){
    ctx.globalAlpha=.26+f*.74
    const size=3+10*f
    ctx.save();ctx.translate(u,v);ctx.rotate(f*1.6)
    ctx.fillRect(-size,-.8,2*size,1.6)
    ctx.fillRect(-.8,-size,1.6,2*size)
    ctx.restore()
    continue
   }else{
    const phase=seed+now*.002
    u+=f*68*Math.cos(phase);v+=f*68*Math.sin(phase)*Math.cos(seed)
    r+=f*4*(1+Math.sin(phase))
    ctx.globalAlpha=.36+.64*f
   }
   ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.fill()
  }
  if((hover&&(rank===18||power<.995))||(!hover&&power))queue()
 }
 function queue(){if(!frame&&!signal.aborted)frame=requestAnimationFrame(paint)}
 function resize(){
  w=c.clientWidth;h=c.clientHeight
  if(!w||!h)return
  const d=Math.min(2,devicePixelRatio)
  c.width=w*d;c.height=h*d;ctx.scale(d,d)
  step=mark?Math.max(4,Math.round(w/154)):pattern?26:17
  dots=[]
  let mask
  if(mark){
   const m=document.createElement('canvas')
   m.width=w;m.height=h
   const g=m.getContext('2d')
   g.font='900 100px system-ui'
   const size=Math.min(h*.96,90*w/g.measureText(c.ariaLabel).width)
   g.font='900 '+size+'px system-ui';g.textAlign='center';g.textBaseline='middle'
   g.fillText(c.ariaLabel,w/2,h*.47)
   mask=g.getImageData(0,0,w,h).data
  }
  for(let a=Math.round(step/2);a<w;a+=step)for(let b=Math.round(step/2);b<h;b+=step)
   if(!mark||mask[(b*w+a)*4+3]>80)dots.push([a,b,Math.sin(a*8+b*33)*73])
  queue()
 }
 const ro=new ResizeObserver(resize)
 ro.observe(c)
 c.onpointermove=e=>{if(!motion())return;x=e.offsetX;y=e.offsetY;hover=true;queue()}
 c.onpointercancel=c.onpointerleave=()=>{hover=false;queue()}
 signal.addEventListener('abort',()=>{ro.disconnect();cancelAnimationFrame(frame)},{once:true})
})
register(21,(root,items,opts)=>{
 root.innerHTML=`<style>
 footer{background:var(--surface-bg,#f5bf66);color:var(--surface-ink,#38200e);padding:6%;overflow:hidden}
 div{display:flex;justify-content:center;padding:3% 0 7%}
 img{width:23%;aspect-ratio:1;object-fit:cover;border:4px solid white;border-radius:12%;margin:0 -1%;transition:translate .52s cubic-bezier(.22,1.8,.4,1)}
 img:nth-child(odd){rotate:-11deg}img:nth-child(even){rotate:12deg}
 strong{display:block;letter-spacing:-.06em;font:bold clamp(28px,6vw,84px)/1 system-ui;overflow-wrap:anywhere}
 nav{display:flex;gap:1em;flex-wrap:wrap;margin-top:24px}
 a{color:inherit;font:inherit;overflow-wrap:anywhere;padding:12px 0}
 </style><footer><div aria-hidden="true"></div><strong></strong><nav></nav></footer>`
 root.querySelector('strong').textContent=opts.label||'Stay close'
 const tray=root.querySelector('div')
 for(const item of items.slice(0,5)){
  const img=document.createElement('img');img.src=item.src;img.alt='';tray.append(img)
  if(item.href)link(root.querySelector('nav'),item.title||item.alt,item.href)
 }
 tray.onpointermove=e=>{
  if(!motion())return
  const box=tray.getBoundingClientRect()
  for(const img of tray.children){
   const dx=box.left+box.width/2+(Array.from(tray.children).indexOf(img)-(tray.children.length-1)/2)*box.width*.21-e.clientX
   const dy=box.top+box.height*.4-e.clientY
   const s=Math.max(0,1-Math.hypot(dx,dy)/135)
   img.style.translate=dx*s+'px '+dy*s+'px'
  }
 }
 tray.onpointerleave=()=>{for(const img of tray.children)img.style.translate='none'}
})
register(23,(root,items,opts)=>{
 root.innerHTML=`<style>
 a{display:inline-flex;align-items:center;gap:1em;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;border:1px solid #fff8;padding:16px 28px;text-decoration:none;color:inherit;border-radius:50px;backdrop-filter:blur(14px) saturate(160%);background:radial-gradient(ellipse at var(--x,30%) var(--y,0%),#fff7,transparent 58%),#979fb538;box-shadow:inset 0 2px 3px #fff7,inset 0 -2px 5px #0001,0 8px 28px #1016381c;transition:transform .18s}
 a:after{content:'↗'}a:active{scale:.96}
 </style>`
 const a=link(root,opts.label||'Explore',opts.href||items[0]?.href||'#')
 a.onpointermove=e=>{
  if(!motion())return
  const {left,top,width,height}=a.getBoundingClientRect()
  const x=(e.clientX-left)/width,y=(e.clientY-top)/height
  a.style.setProperty('--x',x*100+'%');a.style.setProperty('--y',y*100+'%')
  a.style.transform='perspective(500px) translateY(-2px) rotateX('+(5-y*10)+'deg) rotateY('+(x*10-5)+'deg)'
 }
 a.onpointerleave=()=>a.removeAttribute('style')
})
register(25,(root,items,opts,signal)=>{
 root.innerHTML=`<style>
 div{display:grid;overflow:hidden;font:600 clamp(36px,7vw,96px)/1.14 system-ui;letter-spacing:-.055em}
 span{grid-area:1/1;overflow-wrap:anywhere}
 button{color:inherit;background:none;border-radius:30px;border:1px solid;padding:10px 20px;cursor:pointer;margin:12px 8px 0 0}
 </style><div></div><button>Next</button><button>Play</button>`
 const [next,play]=root.querySelectorAll('button')
 const phrases=opts.label?.includes('|')?opts.label.split('|'):[opts.label,...items.map(x=>x.title||x.alt)]
 const words=[...new Set(phrases.filter(Boolean))].map((text,i)=>{
  const s=document.createElement('span');s.textContent=text.trim();s.style.visibility=i?'hidden':'visible'
  root.querySelector('div').append(s);return s
 })
 if(words.length<2){next.remove();play.remove();return}
 let index=0,timer
 next.onclick=()=>{
  words[index].style.visibility='hidden'
  const s=words[index=(index+1)%words.length];s.style.visibility='visible'
  if(motion())s.animate([{opacity:0,transform:'translateY(.8em) rotate(4deg)',filter:'blur(10px)'},{opacity:1,transform:'none',filter:'none'}],{duration:650,easing:'cubic-bezier(.15,.75,.23,1)'})
 }
 const stop=()=>{clearInterval(timer);timer=null;play.textContent='Play'}
 play.onclick=()=>{if(timer)return stop();timer=setInterval(()=>next.click(),2800);play.textContent='Pause'}
 if(motion())play.click()
 signal.addEventListener('abort',stop,{once:true})
})
})()
