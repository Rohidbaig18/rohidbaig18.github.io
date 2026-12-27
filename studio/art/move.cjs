// checks that things really move with the cursor. node move.cjs  -> mv.png
const {chromium}=require('C:/claude/.claude/kit/node_modules/playwright');const U='http://localhost:5185/'
const run=async(b)=>{const er=[];
const mk=async(o)=>{const c=await b.newContext(o);const p=await c.newPage();p.on('pageerror',e=>er.push('ERR '+e.message));await p.goto(U,{waitUntil:'load',timeout:15000});await p.waitForTimeout(2600);return p}
const D={viewport:{width:1440,height:900}}
await Promise.all([
(async()=>{const p=await mk(D);const clip={x:720,y:68,width:720,height:790};
 await p.mouse.move(60,450,{steps:10});await p.waitForTimeout(3600);await p.screenshot({path:'m0.png',clip});
 await p.mouse.move(1430,880,{steps:3});await p.waitForTimeout(3600);await p.screenshot({path:'m1.png',clip});
 for(let i=0;i<=16;i++)await p.mouse.move(1010+(i%2)*150,300+i*24,{steps:3});await p.screenshot({path:'m2.png',clip});await p.screenshot({path:'m3.png'})})(),
(async()=>{const p=await mk(D);await p.evaluate(()=>scrollTo({top:850,behavior:'instant'}));await p.waitForTimeout(2200);await p.screenshot({path:'m4.png'});await p.mouse.move(560,560,{steps:10});await p.waitForTimeout(900);await p.screenshot({path:'m5.png'});
 console.log('door angle',await p.evaluate(()=>[...document.querySelectorAll('[data-door]')].map(e=>e.style.getPropertyValue('--r'))));
 await p.mouse.move(700,560,{steps:10});await p.waitForTimeout(700);console.log('door angle',await p.evaluate(()=>[...document.querySelectorAll('[data-door]')].map(e=>e.style.getPropertyValue('--r'))));
 await p.evaluate(()=>scrollTo({top:2500,behavior:'instant'}));await p.waitForTimeout(1500);await p.screenshot({path:'m6.png'});await p.evaluate(()=>scrollTo({top:99999,behavior:'instant'}));await p.waitForTimeout(900);await p.screenshot({path:'m7.png'})})(),
(async()=>{const p=await mk(D);await p.locator('.cardb').click();await p.waitForTimeout(1800);await p.mouse.move(300,200,{steps:10});await p.waitForTimeout(900);await p.screenshot({path:'m8.png'});await p.locator('[data-flip]').click();await p.waitForTimeout(1200);await p.mouse.move(1200,700,{steps:10});await p.waitForTimeout(900);await p.screenshot({path:'m9.png'});await p.keyboard.press('Escape');await p.locator('.cord button').click({force:true});await p.waitForTimeout(1200);await p.screenshot({path:'m10.png'})})(),
(async()=>{const p=await mk({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});await p.screenshot({path:'m11.png'});for(const [i,s] of [[12,'.fig'],[13,'.wall'],[14,'.story ol>li:nth-child(3)']]){await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'center',behavior:'instant'}),s);await p.waitForTimeout(1300);await p.screenshot({path:`m${i}.png`})}console.log('overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth))})()]);
console.log(er.join('\n')||'no js errors')}
;(async()=>{const b=await chromium.launch({channel:'chrome'});await run(b);await b.close()})()
