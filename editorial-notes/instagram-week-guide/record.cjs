const {chromium}=require('playwright-core');
const fs=require('fs');
const path=require('path');
const {cards}=require('./cards.cjs');
const root=path.resolve('tmp/instagram-guide');
const shots='/Users/burg/git/articles/static/img/instagram-week-guide';
const timed=JSON.parse(fs.readFileSync(root+'/beats-timed.json'));
const demo=JSON.parse(fs.readFileSync(root+'/demo.json'));
const dry=process.argv.includes('--dry');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:!dry});
const context=await browser.newContext({storageState:root+'/auth.json',viewport:{width:1440,height:1000},deviceScaleFactor:1,timezoneId:'Asia/Jerusalem',locale:'en-US',...(dry?{}:{recordVideo:{dir:root+'/video',size:{width:1440,height:1000}}})});
const videoEpoch=Date.now(); const page=await context.newPage(); page.setDefaultTimeout(5000);
let connected=false, posts=[], media=[];
await context.addInitScript("document.addEventListener('mousemove',e=>{let c=document.getElementById('guide-cursor');if(!c){c=document.createElement('div');c.id='guide-cursor';c.style.cssText='position:fixed;width:21px;height:27px;background:white;clip-path:polygon(0 0,0 85%,22% 65%,40% 100%,57% 92%,40% 57%,75% 57%);filter:drop-shadow(1px 1px 1px black);z-index:2147483647;pointer-events:none';document.body.appendChild(c)}c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'});");
await context.route('**/integrations/providers*',async route=>{
 const providers=JSON.parse(fs.readFileSync(root+'/providers.json'));
 providers.forEach(p=>{p.workspace_id=demo.workspace_id;if(p.id==='instagram')p.connections=connected?[{id:99001,label:'@your_brand_demo',connected:true}]:[]});
 await route.fulfill({json:providers});
});
await context.route('**/instagram/connections*',route=>route.fulfill({json:{url:'http://localhost:3000/instagram-guide-authorization'}}));
await context.route('**/instagram-guide-authorization',route=>route.fulfill({contentType:'text/html',body:cards.authorize}));
await context.route('**/instagram/posts*',async route=>{
 const req=route.request();
 if(req.method()==='POST'){
 const body=req.postDataJSON();
 posts=body.media.map((m,i)=>({id:99010+i,media_type:'IMAGE',caption:body.caption,status:'scheduled',publish_at:new Date(new Date(body.publish_at).getTime()+i*body.series_interval_minutes*60000).toISOString(),published_at:null,permalink:null,error:null,series_id:'guide-demo',media:[{kind:'image',thumbnail_url:media[i]}],scheduled_by:'Demo'}));
 await route.fulfill({status:201,json:{posts}});
 }else await route.fulfill({json:{posts:[...posts].reverse()}});
});
await context.route('**/guide-card/*',route=>route.fulfill({contentType:'text/html',body:cards[route.request().url().split('/').pop()]}));
const badge=async()=>{await page.evaluate(`(()=>{if(document.getElementById('guide-demo-badge'))return; const d=document.createElement('div');d.id='guide-demo-badge';d.textContent='DEMO · No posts sent to Instagram';d.style.cssText='position:fixed;bottom:8px;left:12px;background:#252520;color:#fff;padding:8px 12px;border-radius:6px;font:12px Arial;z-index:2147483646;pointer-events:none';document.body.appendChild(d)})()`)};
let cursor={x:-40,y:100};
async function move(to){const from=cursor,dx=to.x-from.x,dy=to.y-from.y,n=Math.hypot(dx,dy)||1,bow=n*.16;
for(let i=1;i<=22;i++){const t=i/22,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,u=1-e;
const a={x:from.x+dx*.35-dy/n*bow*.6,y:from.y+dy*.35+dx/n*bow*.6},b={x:from.x+dx*.65+dy/n*bow*.4,y:from.y+dy*.65-dx/n*bow*.4};
await page.mouse.move(u*u*u*from.x+3*u*u*e*a.x+3*u*e*e*b.x+e*e*e*to.x,u*u*u*from.y+3*u*u*e*a.y+3*u*e*e*b.y+e*e*e*to.y);await page.waitForTimeout(dry?1:9)}cursor=to}
async function click(locator){const ready=await locator.waitFor({state:'visible',timeout:1500}).then(()=>true).catch(()=>false);if(!ready)throw Error('Recording target missing: '+locator);await locator.scrollIntoViewIfNeeded();const b=await locator.boundingBox();await move({x:b.x+b.width/2,y:b.y+b.height/2});await page.waitForTimeout(dry?10:160);await page.mouse.down();await page.waitForTimeout(45);await page.mouse.up();}
async function shoot(name){await badge();await page.screenshot({path:shots+'/'+name+'.png'});}
async function app(){await page.goto('http://localhost:3000/?mode=generate&ws='+demo.workspace_id);await page.locator('.prompt-image img').first().waitFor({state:'visible'});await page.waitForTimeout(800);const nav=page.getByRole('button',{name:'Collapse navigation',exact:true});if(await nav.isVisible())await click(nav);await badge();}
async function feed(){const exp=page.getByRole('button',{name:'Expand prompts',exact:true});if(await exp.isVisible())await click(exp);await page.waitForTimeout(700);}
const beats=[];
async function beat(id,action){const config=timed.find(b=>b.id===id);const start=Date.now();const vstart=await page.evaluate(()=>performance.now());await action();const spent=(Date.now()-start)/1000;const duration=dry?Math.max(spent,.3):Math.max(config.duration,spent+.2);await page.waitForTimeout(Math.max(0,duration*1000-(Date.now()-start)));beats.push({...config,startWall:start,durationActual:(Date.now()-start)/1000});console.log(id,spent.toFixed(1),'/',duration.toFixed(1));}
try{
 await page.goto('http://localhost:3000/guide-card/plan');
 await beat('plan',async()=>{await page.screenshot({path:shots+'/00-plan.png'});});
 await beat('create',async()=>{const data=fs.readFileSync('/Users/burg/git/articles/static/img/workshops/generate-multiple-styled-looks-astria/02-two-rows.webp').toString('base64');await page.setContent(`<!doctype html><body style="margin:0;background:#f4f1ea;padding:46px 70px;font-family:Arial"><h1 style="font-family:Georgia;font-size:44px;font-weight:400;margin:0 0 15px">Prepare one outfit per row.</h1><p style="font-size:23px;margin:0 0 20px">Keep your brand’s creative direction. Generate, then review against the product photos.</p><img style="width:100%;max-height:740px;object-fit:contain" src="data:image/webp;base64,${data}"><p style="font-size:15px">Previously recorded Astria workshop example · Choose 4:5 for the feed images in this guide</p></body>`);});
 await beat('connect',async()=>{await app();await feed();await click(page.getByRole('button',{name:'Download and export',exact:true}));await page.getByRole('menuitem',{name:'Connect Instagram',exact:true}).waitFor();await shoot('01-connect');});
 await beat('authorize',async()=>{await click(page.getByRole('menuitem',{name:'Connect Instagram',exact:true}));await page.waitForURL('**/instagram-guide-authorization');});
 await beat('connected',async()=>{connected=true;await app();await click(page.getByRole('button',{name:'New chat',exact:true}));await page.getByRole('button',{name:/^Connectors/}).waitFor({timeout:12000});await click(page.getByRole('button',{name:/^Connectors/}));await click(page.getByRole('menuitem',{name:'Manage connectors',exact:true}));await page.getByText('@your_brand_demo',{exact:true}).waitFor();await shoot('02-connected');});
 await beat('select',async()=>{await click(page.getByRole('button',{name:'Close',exact:true}));await feed();const selectors=await page.locator('button[aria-label^="Select image"]').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')));if(selectors.length!==7)throw Error('Expected 7 sample images, got '+selectors.length);for(const name of selectors){const el=page.getByRole('button',{name,exact:true});await el.locator('xpath=..').hover();await click(el);}await click(page.getByRole('button',{name:'More download and upload options',exact:true}));await shoot('03-select');await click(page.getByRole('menuitem',{name:'Post to Instagram',exact:true}));media=await page.locator('ul[aria-label="Selected media"] img').evaluateAll(es=>es.map(e=>e.src));});
 await beat('type',async()=>{await click(page.getByRole('radio',{name:'Separate posts',exact:true}));});
 await beat('caption',async()=>{const el=page.getByRole('textbox',{name:/^Caption/});await click(el);await el.pressSequentially('A week in our favorite pieces. Easy shapes, familiar colors, a little room to play. Explore the collection through the link in our bio.',{delay:dry?1:32});});
 await beat('schedule',async()=>{await click(page.getByRole('radio',{name:'Schedule',exact:true}));await page.getByLabel('First post at',{exact:true}).fill('2026-11-23T10:00');await click(page.getByRole('combobox',{name:'Time between posts',exact:true}));console.log('interval options',await page.getByRole('listbox').innerText());await click(page.getByRole('option',{name:'1 day',exact:true}));await shoot('04-schedule');});
 await beat('submit',async()=>{await click(page.getByRole('button',{name:'Schedule 7 posts',exact:true}));await page.getByRole('status').waitFor();await shoot('04b-confirmation');});
 await beat('check',async()=>{await click(page.getByRole('button',{name:'View Instagram posts',exact:true}));await page.getByLabel('Post Scheduled',{exact:true}).first().waitFor();if(await page.getByLabel('Post Scheduled',{exact:true}).count()!==7)throw Error('Need seven confirmation rows');await shoot('05-week-ready');});
 await beat('finish',async()=>{await page.goto('http://localhost:3000/guide-card/finish');});
 fs.writeFileSync(root+'/video-epoch.json',JSON.stringify({videoEpoch}));
 fs.writeFileSync(root+(dry?'/dry-beats.json':'/recorded-beats.json'),JSON.stringify(beats,null,2));
 const video=page.video();await context.close();if(video)fs.writeFileSync(root+'/video-path.txt',await video.path());
}catch(e){await page.screenshot({path:root+'/error.png'});console.error(await page.locator('body').innerText());throw e}finally{await browser.close()}
})();
