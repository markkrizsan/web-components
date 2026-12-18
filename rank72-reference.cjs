const assert=require('node:assert/strict'),fs=require('node:fs'),pw=require(process.env.HOME+'/Library/Caches/studio-os/v1/node_modules/playwright')
;(async()=>{
 const b=await pw.chromium.launch({channel:'chrome'}),ref=await b.newPage({viewport:{width:1440,height:900}}),local=await b.newPage({viewport:{width:1440,height:900}})
 try{
 await ref.goto('https://motion-overlay-menu.framer.website');await ref.getByRole('button',{name:'Open menu'}).click();await ref.waitForTimeout(850)
 await local.goto('file://'+process.cwd()+'/index.html');await local.locator('aside nav button').last().click();const localMenu=local.locator('#stage studio-motion-overlay-menu')
 await localMenu.evaluate(e=>e.setAttribute('items',JSON.stringify(['Work','Studio','Journal','Contact'].map(title=>({title,href:'#'+title.toLowerCase()})))));await local.locator('#stage button.toggle').click();await local.waitForTimeout(850)
 const getRef=()=>ref.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>['Work','Studio','Journal','Contact'].some(t=>a.innerText.includes(t))).map(a=>{const r=a.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}}))
 const getLocal=()=>local.locator('studio-motion-overlay-menu').evaluate(e=>[...e.shadowRoot.querySelectorAll('.link')].map(a=>{const r=a.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}}))
 const [a,c]=await Promise.all([getRef(),getLocal()]);assert.equal(a.length,4);assert.equal(c.length,4)
 const delta=a.map((x,i)=>({x:Math.round(c[i].x-x.x),y:Math.round(c[i].y-x.y),width:Math.round(c[i].width-x.width),height:Math.round(c[i].height-x.height)}))
 if(delta.some(d=>Math.abs(d.x)>2||Math.abs(d.y)>2||Math.abs(d.width)>8||Math.abs(d.height)>2))throw Error(JSON.stringify(delta))
 await local.screenshot({path:'/tmp/local72refined.png'})
 console.log(JSON.stringify({viewport:'1440x900',linkBounds:delta}))
 await local.setViewportSize({width:390,height:844});await local.locator('#stage button.toggle').click();assert.equal(await local.locator('studio-motion-overlay-menu .link').count(),4);assert(await local.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await local.keyboard.press('Escape');await local.locator('.scene:not(.open)').waitFor();console.log('mobile, open, Escape, closed states passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
