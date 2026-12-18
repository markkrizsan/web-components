const assert=require('node:assert/strict')
module.exports=async function check(n,c,p){
 const first=s=>c.locator(s).first(),click=s=>first(s).click()
 const canvas=()=>first('canvas').evaluate(e=>e.toDataURL())
 const changed=async(sel,fn)=>{
 const el=first(sel),style=()=>el.evaluate(x=>x.style.transform)
 const before=await style();await fn();await p.waitForTimeout(100);assert.notEqual(await style(),before)
 }
 if(n===26){
 await c.locator('nav button').nth(1).click()
 await c.locator('nav button:nth-child(2)[aria-current=true]').waitFor()
 }
 if(n===27){await click('article button');await first('.shell.open').waitFor();await p.keyboard.press('Escape');await first('.shell:not(.open)').waitFor()}
 if([30,34,41,43,47,64].includes(n)){
 await click('[aria-label=Next]');await c.locator('output').filter({hasText:/^2 /}).waitFor()
 }
 if(n===32){await click('button');assert(await first('button').evaluate(x=>x.getAnimations().length))}
 if([33,37,48].includes(n)){
 await first('canvas').waitFor()
 const before=await canvas()
 if(n===33)await first('canvas').press('ArrowRight')
 else await first('canvas').hover()
 await p.waitForTimeout(110)
 assert(before!==await canvas(),'unchanged canvas '+n)
 }
 if(n===33){
 await c.evaluate(el=>el.setAttribute('items',JSON.stringify([{mesh:{vertices:[[0,0,0],[1,0,0],[0,1,0],[0,0,1]],faces:[[0,1,2],[1,2,3],[0,1,3],[0,2,3]]}}])))
 await p.waitForTimeout(100)
 const light=await canvas()
 await p.emulateMedia({colorScheme:'dark'})
 await p.waitForTimeout(120)
 assert(light!==await canvas(),'mesh palette')
 await p.emulateMedia({colorScheme:'light'})
 }
 if(n===42)await changed('img',()=>first('section').press('ArrowRight'))
 if(n===44){await click('button');await first('.wall.depth').waitFor()}
 if(n===46){await c.locator('nav button').last().click();assert.equal(await first('h3').innerText(),'Headwind')}
 if(n===47){
 // Exercise a real browser video source without external media requests.
 await c.evaluate(async el=>{
 const canvas=document.createElement('canvas'),stream=canvas.captureStream(12)
 const recorder=new MediaRecorder(stream,{mimeType:'video/webm'})
 const data=new Promise(resolve=>recorder.ondataavailable=e=>resolve(e.data))
 recorder.start()
 for(let i=0;i<5;i++){canvas.getContext('2d').fillRect(i*20,0,20,60);await new Promise(r=>setTimeout(r,70))}
 recorder.stop()
 const items=JSON.parse(el.getAttribute('items'))
 items[0].video=URL.createObjectURL(await data)
 el.setAttribute('items',JSON.stringify(items))
 stream.getTracks().forEach(t=>t.stop())
 })
 await first('video').evaluate(async v=>{v.muted=true;await v.play()})
 await click('[aria-label=Next]')
 assert(await first('video').evaluate(v=>v.paused))
 }
 if(n===50){await first('a').hover();assert(await first('a').evaluate(e=>e.style.getPropertyValue('--look')))}
 if(n===51)await changed('button',()=>first('button').press('Enter'))
 if(n===52||n===58){await click('button');assert.equal(await first('button').getAttribute(n===52?'aria-expanded':'aria-pressed'),'true')}
 if(n===63){await first('input').press('ArrowRight');assert.match(await first('output').innerText(),/13/)}
 if(n===66){await c.getByText('Skip').click();assert(await first('strong').isHidden())}
 if(n===67)await changed('img',()=>c.getByText('Step').click())
 if(n===68){
 await first('section').evaluate(e=>e.scrollTop=e.scrollHeight)
 await c.locator('img[alt="Portrait under a red hood"]').waitFor()
 }
 if(n===70){
 const tiles=await c.locator('figure').evaluateAll(xs=>xs.map(x=>x.clientWidth))
 assert(tiles[0]>tiles[1])
 }
 if(n===71){await first('a').hover();await first('i:not([hidden])').waitFor()}
}
