const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {pathToFileURL}=require('node:url')
const {entries}=require('./catalog.json')
const pw=require(require.resolve('playwright',{paths:[__dirname,path.join(os.homedir(),process.platform==='darwin'?'Library/Caches':'.cache','studio-os/v1')]}))
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'studio-trending-'))
console.log(dir)
;(async()=>{
 const browser=await pw.chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({offline:true,viewport:{width:1280,height:900}})
 p.setDefaultTimeout(3000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.stack.slice(0,240)))
 await p.goto(pathToFileURL(path.resolve(__dirname,'index.html')).href)
 assert.equal(await p.locator('aside nav button').count(),51,errors.join())
 await p.click('#recent')
 assert.equal(await p.locator('aside nav button').count(),26)
 await p.click('#recent')
 for(const {rank:n,tag} of entries){
 await p.locator('aside nav button').nth(entries.findIndex(x=>x.rank===n)).click()
 const c=p.locator('#stage '+tag)
 await c.waitFor()
 await p.waitForTimeout(100)
 const pick=s=>c.locator(s).first()
 const click=s=>pick(s).click()
 const out=()=>pick('output').innerText()
 if(n===1||n===15){
 const area=pick(n===1?'.stack':'.rail')
 await area.evaluate(e=>e.scrollTop=e.scrollHeight)
 await p.waitForTimeout(150)
 assert(await area.evaluate(e=>e.scrollTop>0))
 }
 if(n===2){await click('button');assert.equal(await pick('button').getAttribute('aria-expanded'),'true')}
 if(n===3){const s=pick('.sticker'),l=await s.evaluate(e=>e.style.left);await s.press('ArrowRight');assert.notEqual(l,await s.evaluate(e=>e.style.left))}
 if([4,12,14,17,20].includes(n)){await click('[aria-label=Next]');await p.waitForFunction(t=>document.querySelector(t).shadowRoot.querySelector('output').textContent.startsWith('2'),tag)}
 if(n===5){await click('.grid button');await pick('dialog[open]').waitFor();await p.keyboard.press('Escape')}
 if(n===6||n===8){const b=c.locator('article button').nth(1);await b.click();assert.equal(await b.getAttribute('aria-expanded'),'true')}
 if(n===7){await click('button');assert.match(await out(),/^2/)}
 if(n===9){await c.locator('.card').nth(1).click();assert.match(await out(),/Headwind/)}
 if(n===10){const l=c.locator('nav a').nth(1);await l.click();assert(await l.getAttribute('aria-current'))}
 if(n===11){await click('[aria-label="Next spread"]');assert.match(await out(),/^3/)}
 if(n===16){const s=c.locator('span').last();await c.evaluate(e=>{e.style.marginBlock='110vh';e.scrollIntoView({block:'end'})});await p.waitForTimeout(100);const before=await s.evaluate(e=>e.style.opacity);await c.evaluate(e=>e.scrollIntoView({block:'start'}));await p.waitForTimeout(100);assert.notEqual(before,await s.evaluate(e=>e.style.opacity));await c.evaluate(e=>e.removeAttribute('style'))}
 if([18,19,22].includes(n)){
 const canvas=pick('canvas'),read=()=>canvas.evaluate(e=>e.toDataURL())
 const before=await read();await canvas.hover({position:{x:233,y:132}});await p.waitForTimeout(100);assert(before!==await read(),'canvas '+n)
 }
 if(n===21){await pick('footer div').hover();assert(await c.locator('footer img').evaluateAll(img=>img.some(x=>x.style.translate)))}
 if(n===23){await pick('a').hover();assert(await pick('a').evaluate(e=>e.style.transform))}
 if(n===24){await c.getByText('Next').click();await click('[aria-label="Zoom in"]');assert.match(await out(),/2 .*125%/)}
 if(n===25){await click('button');assert.equal(await c.locator('span').nth(1).evaluate(e=>e.style.visibility),'visible')}
 if(n===72){await c.locator('button.toggle').click();await c.locator('.scene.open').waitFor();assert.equal(await c.locator('.link').count(),4);await p.keyboard.press('Escape');await c.locator('.scene:not(.open)').waitFor()}
 if(n>25&&n<72)await require('./second-test.cjs')(n,c,p)
 if([4,9,18,33,70].includes(n))await p.click('#add')
 console.log(n)
 }
 await p.click('#show')
 assert.equal(await p.locator('#stage > *').count(),5)
 await p.locator('#queue button').filter({hasText:'Move earlier'}).first().click()
 assert.equal(await p.locator('#stage > *').first().evaluate(e=>e.localName),'studio-highlight')
 const download=p.waitForEvent('download')
 await p.click('#export')
 const file=path.join(dir,'mix.html')
 await (await download).saveAs(file)
 await p.goto(pathToFileURL(file).href)
 for(const tag of ['studio-arcflow','studio-highlight','studio-dots','studio-model','studio-bento'])await p.locator(tag).waitFor()
 await p.locator('studio-highlight .card').nth(1).click()
 assert.match(await p.innerText('studio-arcflow output'),/^1/)
 await p.setViewportSize({width:390,height:844})
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.goto(pathToFileURL(path.resolve(__dirname,'index.html')).href)
 for(const {rank:n,tag} of entries){
 await p.locator('aside nav button').nth(entries.findIndex(x=>x.rank===n)).click()
 const c=p.locator('#stage '+tag)
 if(n===13){const b=c.locator('button[aria-expanded]');await b.click();assert.equal(await b.getAttribute('aria-expanded'),'true')}
 await p.waitForTimeout(65)
 assert(await c.evaluate(e=>e.clientWidth>0&&e.clientHeight>0&&document.documentElement.scrollWidth<=innerWidth),tag)
 if(n===48)await c.locator('button').press('Enter')
 if(n===58)await c.locator('article button').first().click()
 if(n===27)await c.locator('article button').click()
 const capture=n===58?c.locator('article').first():c
 await capture.screenshot({path:path.join(dir,String(n).padStart(2,'0')+'.jpg'),animations:'disabled'})
 }
 assert.deepEqual(errors,[])
 assert(fs.readFileSync('CHATGPT.txt','utf8').includes(fs.readFileSync('studio.js','utf8')))
 console.log('PASS')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,300),e.stack.split('\n').find(l=>l.includes('test.cjs')));process.exitCode=1})
