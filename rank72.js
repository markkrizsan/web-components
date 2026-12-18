// Original interpretation of Motion Overlay Menu (Trending rank 72).
// Designed against the live closed and open preview at motion-overlay-menu.framer.website.
;(() => {
 const item = window.STUDIO_CATALOG?.find(x => x.rank === 72)
 if (!item || customElements.get(item.tag)) return
 customElements.define(item.tag, class extends HTMLElement {
  static observedAttributes = ['items', 'label']
  constructor() { super(); this.attachShadow({mode:'open'}) }
  connectedCallback() { this.render() }
  attributeChangedCallback() { if (this.isConnected) this.render() }
  disconnectedCallback() { this.cleanup?.() }
  render() {
   this.cleanup?.()
   const root=this.shadowRoot
   root.innerHTML=`<style>
    @font-face{font-family:StudioInter;src:url('./media/fonts/inter-500-latin.woff2') format('woff2');font-style:normal;font-weight:500;font-display:swap}
    :host{display:block;min-height:90vh;color:#f2f1ef;font:14px StudioInter,Inter,Arial,sans-serif}
    *{box-sizing:border-box}
    .scene{position:relative;min-height:max(90vh,650px);padding:20px clamp(20px,8.33vw,120px);background:#f0efed;color:#141414;transition:background .65s,color .65s}
    .bar{position:relative;z-index:5;height:66px;border-radius:44px;background:#fff;box-shadow:0 12px 25px #0002;display:flex;align-items:center;padding:8px 12px 8px 24px;transition:background .5s,border .5s;border:1px solid #ffffff88}
    .brand{margin-right:auto;font-size:16px;display:flex;align-items:center;gap:12px}.mark{font-size:22px}
    .toggle{display:flex;align-items:center;gap:14px;color:inherit;font-size:12px;background:none;border:0;cursor:pointer}.circle{height:40px;width:40px;border:1px solid #1112;background:#1111;border-radius:50%;display:grid;place-items:center;font-size:21px}
    .overlay{position:fixed;z-index:2;inset:0;background:#151515;opacity:0;visibility:hidden;transition:opacity .56s,visibility .56s;display:grid;grid-template-rows:1fr auto;padding:220px 10% 34px}
    .links{display:grid;align-content:center;justify-items:start;row-gap:7px;width:max-content;max-width:100%;transform:translateY(-66px)}.link{color:#f2f1ef;text-decoration:none;display:flex;align-items:baseline;gap:18px;font-size:clamp(44px,5vw,72px);font-weight:500;letter-spacing:-.03em;line-height:1.09;filter:blur(8px);opacity:0;transform:translateY(18px);transition:filter .55s,opacity .55s,transform .65s}.link small{font-size:12px;letter-spacing:.1em;color:#777}
    .foot{border-top:1px solid #ffffff25;padding-top:26px;display:flex;justify-content:space-between;color:#707074;font-size:12px}.social{display:flex;gap:28px}
    .open .overlay{opacity:1;visibility:visible}.open{background:#151515;color:#f2f1ef}.open .bar{background:#222;border-color:#ffffff28;box-shadow:none}.open .link{filter:none;opacity:1;transform:none}.link:nth-child(1){transition-delay:.17s}.link:nth-child(2){transition-delay:.25s}.link:nth-child(3){transition-delay:.33s}.link:nth-child(4){transition-delay:.41s}
    @media(max-width:600px){.scene{padding:12px;min-height:100svh}.bar{height:58px}.overlay{padding:150px 8% 24px}.link{font-size:clamp(38px,10vw,58px)}.foot{font-size:10px}.social{gap:12px}}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}
   </style><section class="scene"><header class="bar"><div class="brand"><span class="mark">◐</span><span class="name">Meridian</span></div><button class="toggle" aria-expanded="false"><span class="word">Menu</span><span class="circle">☰</span></button></header><div class="overlay"><nav class="links"></nav><footer class="foot"><span>© Made by Matt</span><span class="social"><span>Instagram</span><span>LinkedIn</span><span>X</span></span></footer></div></section>`
   const data=JSON.parse(this.getAttribute('items')||'[]')
   const labels=data.length?data.slice(0,4).map(x=>x.title||x.alt):['Work','Studio','Journal','Contact']
   const nav=root.querySelector('.links')
   labels.slice(0,8).forEach((title,i)=>{const a=document.createElement('a');a.className='link';a.href=data[i]?.href||'#'+title.toLowerCase();const n=document.createElement('small');n.textContent=String(i+1).padStart(2,'0');const t=document.createElement('span');t.textContent=title;a.append(n,t);nav.append(a)})
   root.querySelector('.name').textContent=this.getAttribute('label')||'Meridian'
   const scene=root.querySelector('.scene'),toggle=root.querySelector('.toggle')
   const set=open=>{scene.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);root.querySelector('.word').textContent=open?'Close':'Menu';root.querySelector('.circle').textContent=open?'×':'☰';if(open)nav.querySelector('a')?.focus({preventScroll:true})}
   toggle.onclick=()=>set(toggle.getAttribute('aria-expanded')!=='true')
   root.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})
  }
 })
})()
