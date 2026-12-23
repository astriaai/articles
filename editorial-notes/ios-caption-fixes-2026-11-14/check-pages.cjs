const {chromium}=require('/Users/burg/git/astria-course/webinar-builder/node_modules/playwright');
const fs=require('fs');
(async()=>{
 const b=await chromium.launch({headless:true});const p=await b.newPage({viewport:{width:390,height:844}});const errors=[];p.on('pageerror',e=>errors.push(e.message));const results=[];
 for(const [slug,index,count] of [['darkroom-color-match',0,14],['lynx-product-details',1,4]]){
  await p.goto((process.argv[2]||'http://localhost:3092')+'/articles/'+slug+'/',{waitUntil:'networkidle'});
  const video=p.locator('video').nth(index);await video.scrollIntoViewIfNeeded();
  const result=await video.evaluate(async v=>{v.muted=true;await v.play();await new Promise(r=>setTimeout(r,700));v.pause();const t=v.textTracks[0];if(t)t.mode='showing';return {src:v.currentSrc,time:v.currentTime,duration:v.duration,error:v.error?.code||null,cues:t?.cues?.length,externalTracks:v.querySelectorAll('track').length}});
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  results.push({slug,...result,overflow});
  if(result.error||!result.time||result.cues!==count||result.externalTracks||overflow)throw Error('Video check failed: '+JSON.stringify(result));
 }
 const report={results,errors};fs.writeFileSync(process.argv[3]||'/private/tmp/related-caption-check.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));await b.close();if(errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
