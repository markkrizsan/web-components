const path=require('node:path'),fs=require('node:fs'),os=require('node:os')
const pw=require(require.resolve('playwright',{paths:[__dirname,path.join(os.homedir(),process.platform==='darwin'?'Library/Caches':'.cache','studio-os/v1')]}))
;(async()=>{
 const b=await pw.chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:1400,height:900},offline:true})
 await p.setContent('<style>body{background:#efeee8;display:grid;grid-template-columns:repeat(5,1fr);gap:16px;padding:18px;color:#222a25;font:16px system-ui}img{width:100%;height:240px;object-fit:contain;background:white;border-radius:8px}div{padding:9px 0 12px}b{font:14px monospace;color:#536751;margin-right:10px}</style>'+require('./catalog.json').entries.slice(25).map(x=>{
 const num=String(x.rank).padStart(2,'0')
 return '<section><img src="data:image/jpeg;base64,'+fs.readFileSync(path.join(process.argv[2],num+'.jpg')).toString('base64')+'"><div><b>'+num+'</b>'+x.title+'</div></section>'
 }).join(''))
 await p.screenshot({path:'media/second.jpg',fullPage:true,quality:89})
 }finally{await b.close()}
})()
