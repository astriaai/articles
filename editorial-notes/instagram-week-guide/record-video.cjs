const {chromium}=require('/Users/burg/git/sdbooth/node_modules/playwright-core');
const fs=require('fs');const {install,root,scratch}=require('./video-demo.cjs');
const dry=process.argv.includes('--dry');const timed=JSON.parse(fs.readFileSync(scratch+'/timed.json'));
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:!dry});
const context=await browser.newContext({storageState:'/Users/burg/git/sdbooth/tmp/instagram-guide/auth.json',viewport:{width:1440,height:1000},deviceScaleFactor:1,timezoneId:'Asia/Jerusalem',locale:'en-US',...(dry?{}:{recordVideo:{dir:scratch+'/recording',size:{width:1440,height:1000}}})});
const demo=await install(context);const videoEpoch=Date.now();const page=await context.newPage();page.setDefaultTimeout(5000);
await context.addInitScript("document.addEventListener('mousemove',e=>{let c=document.getElementById('guide-cursor');if(!c){c=document.createElement('div');c.id='guide-cursor';c.style.cssText='position:fixed;width:18px;height:24px;background:white;clip-path:polygon(0 0,0 85%,22% 65%,40% 100%,57% 92%,40% 57%,75% 57%);filter:drop-shadow(1px 1px 1px black);z-index:2147483647;pointer-events:none';document.body.appendChild(c)}c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'});");
let cursor={x:-40,y:100};
async function move(to){const from=cursor,dx=to.x-from.x,dy=to.y-from.y,n=Math.hypot(dx,dy)||1,bow=n*.16;
for(let i=1;i<=22;i++){const t=i/22,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,u=1-e;
const a={x:from.x+dx*.35-dy/n*bow*.6,y:from.y+dy*.35+dx/n*bow*.6},b={x:from.x+dx*.65+dy/n*bow*.4,y:from.y+dy*.65-dx/n*bow*.4};
await page.mouse.move(u*u*u*from.x+3*u*u*e*a.x+3*u*e*e*b.x+e*e*e*to.x,u*u*u*from.y+3*u*u*e*a.y+3*u*e*e*b.y+e*e*e*to.y);await page.waitForTimeout(dry?1:9)}cursor=to}
async function click(locator){const ready=await locator.waitFor({state:'visible',timeout:1500}).then(()=>true).catch(()=>false);if(!ready)throw Error('Recording target missing: '+locator);await locator.scrollIntoViewIfNeeded();const b=await locator.boundingBox();await move({x:b.x+b.width/2,y:b.y+b.height/2});await page.waitForTimeout(dry?10:160);await locator.click({timeout:1500});}

const badge=async()=>{await page.addStyleTag({content:'button[aria-label^="Account"]{visibility:hidden}'});await page.getByRole('button').filter({hasText:'Instagram week — Demo'}).locator('img').evaluateAll(es=>es.forEach(e=>e.style.visibility='hidden'));return page.evaluate(`(()=>{if(document.getElementById('guide-demo-badge'))return;let el=document.createElement('div');el.id='guide-demo-badge';el.textContent='TUTORIAL DEMO · No posts sent to Instagram';el.style.cssText='position:fixed;bottom:12px;left:64px;padding:8px 12px;background:#1c2827;color:white;font:13px Arial;border-radius:6px;z-index:2147483646;pointer-events:none';document.body.appendChild(el)})()`);};
async function app(){await page.goto('http://localhost:3000/?mode=generate&ws=107');await page.locator('[aria-label="Select video 1 from prompt 99000"]').waitFor({state:'attached',timeout:25000});await page.waitForTimeout(5000);const nav=page.getByRole('button',{name:'Collapse navigation',exact:true});if(await nav.isVisible())await click(nav);const exp=page.getByRole('button',{name:'Expand prompts',exact:true});if(await exp.isVisible())await click(exp);await page.waitForTimeout(500);await page.addStyleTag({content:'button[aria-label^="Account"]{visibility:hidden} button:has([aria-label*="balance"]) img{visibility:hidden}'});await page.getByRole('button',{name:'סגירת ההודעה',exact:true}).click({timeout:500}).catch(()=>null);await page.locator('[data-action="announcement-banner#dismiss"]').click({timeout:500}).catch(()=>null);await badge();}
async function select(i){const el=page.locator(`[aria-label="Select video 1 from prompt ${99000+i}"]`);await el.locator('xpath=..').hover();await click(el);}
async function menu(){await click(page.getByRole('button',{name:'More download and upload options',exact:true}));}
async function shot(name){
 await page.screenshot({path:scratch+'/'+name+'-full.png'});
 const dialog=page.getByRole('dialog');const box=await dialog.count()?await dialog.boundingBox():null;
 const clip=box?{x:Math.max(0,box.x-24),y:Math.max(0,box.y-24),width:box.width+48,height:box.height+48}:name==='10-connect'?{x:64,y:0,width:1376,height:600}:{x:64,y:0,width:1376,height:1000};
 await page.screenshot({path:root+'/static/img/instagram-week-guide/'+name+'.png',clip});}

const beats=[];
async function beat(id,action){const config=timed.find(b=>b.id===id),start=Date.now();await action();if(config.shot)await shot(config.shot);const spent=(Date.now()-start)/1000,duration=dry?spent+.2:Math.max(config.duration,spent+.8); // target: beat start + narration duration + reading pause
await page.waitForTimeout(Math.max(0,duration*1000-(Date.now()-start)));beats.push({...config,startWall:start,durationActual:(Date.now()-start)/1000});console.log(id,spent.toFixed(1),duration.toFixed(1));}
try{
await app();
await beat('connect',async()=>{await click(page.getByRole('button',{name:'Download and export',exact:true}));});
await beat('authorize',async()=>{await click(page.getByRole('menuitem',{name:'Connect Instagram',exact:true}));await page.waitForURL('**/guide-authorization');});
demo.connect();await app();await click(page.getByRole('button',{name:'New chat',exact:true}).first());await page.getByRole('button',{name:/^Connectors/}).waitFor({timeout:20000});await badge();
await beat('connected',async()=>{await click(page.getByRole('button',{name:/^Connectors/}));await click(page.getByRole('menuitem',{name:'Manage connectors',exact:true}));await page.getByText('@your_brand_demo',{exact:true}).waitFor();});
await app();
await beat('single',async()=>{await select(0);await menu();await shot('12-select-reel');await click(page.getByRole('menuitem',{name:'Post to Instagram',exact:true}));});
await beat('caption',async()=>{await click(page.getByRole('radio',{name:'Reel',exact:true}));const el=page.getByRole('textbox',{name:/^Caption/});await click(el);await el.pressSequentially('A closer look at our favorite dress. Discover the collection.',{delay:dry?1:25});await click(page.getByRole('radio',{name:'Post now',exact:true}));});
await beat('post',async()=>{await click(page.getByRole('button',{name:'Post now',exact:true}));await click(page.getByRole('button',{name:'View Instagram posts',exact:true}));await page.getByLabel('Reel Publishing',{exact:true}).waitFor();});
await app();
await beat('seven',async()=>{for(let i=0;i<7;i++)await select(i);await menu();await click(page.getByRole('menuitem',{name:'Post to Instagram',exact:true}));});
await beat('separate',async()=>{await click(page.getByRole('radio',{name:'Separate posts',exact:true}));});
await beat('shared',async()=>{const el=page.getByRole('textbox',{name:/^Caption/});await click(el);await el.pressSequentially('Seven days, one favorite dress. Which detail catches your eye?',{delay:dry?1:30});});
await beat('date',async()=>{await click(page.getByRole('radio',{name:'Schedule',exact:true}));await page.getByLabel('First post at',{exact:true}).fill('2026-11-23T10:00');});
await beat('interval',async()=>{await click(page.getByRole('combobox',{name:'Time between posts',exact:true}));console.log('Interval options:',await page.getByRole('listbox').innerText());await click(page.getByRole('option',{name:'1 day',exact:true}));});
await beat('submit',async()=>{await click(page.getByRole('button',{name:'Schedule 7 posts',exact:true}));await page.getByRole('status').waitFor();});
await beat('check',async()=>{await click(page.getByRole('button',{name:'View Instagram posts',exact:true}));await page.getByLabel('Reel Scheduled',{exact:true}).first().waitFor();console.log('Scheduled rows:',await page.getByLabel('Reel Scheduled',{exact:true}).count());});
await beat('finish',async()=>{await click(page.getByRole('button',{name:'Close',exact:true}));await click(page.getByRole('button',{name:'Download and export',exact:true}));await click(page.getByRole('menuitem',{name:'Instagram posts',exact:true}));});
fs.writeFileSync(scratch+(dry?'/dry.json':'/recorded.json'),JSON.stringify({videoEpoch,beats,submissions:demo.submissions},null,2));
const video=page.video();await context.close();if(video)fs.writeFileSync(scratch+'/video-path.txt',await video.path());
}catch(e){await page.screenshot({path:scratch+'/error.png'});console.error((await page.locator('body').innerText()).slice(-2500));throw e}finally{await browser.close()}
})();
