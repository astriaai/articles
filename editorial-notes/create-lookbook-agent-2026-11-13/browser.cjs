const {chromium}=require('/Users/burg/git/astria-course/webinar-builder/node_modules/playwright');
const fs=require('node:fs');
(async()=>{const browser=await chromium.connectOverCDP('http://127.0.0.1:9333');const ctx=browser.contexts()[0];const page=ctx.pages()[0];try{page.setDefaultTimeout(5000);await page.setViewportSize({width:1440,height:1000});await new Function('page','ctx','browser','fs',`return (async()=>{${fs.readFileSync(process.argv[2],'utf8')}\n})()`)(page,ctx,browser,fs);}finally{await browser.close();}})().catch(e=>{console.error(e.message);process.exit(1)});
