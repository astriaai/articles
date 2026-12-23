import fs from 'node:fs';
import {evaluate} from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import * as runtime from 'react/jsx-runtime';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const root='/Users/burg/git/articles';
let source=fs.readFileSync(root+'/blog/schedule-instagram-week-astria.md','utf8').replace(/^---[\s\S]*?---\n/,'');
source=source.replace(/^import captions.*$/m,'').replace('captions={captions}','captions={'+fs.readFileSync(root+'/static/video/instagram-week-guide/connect-post-schedule-reels.json','utf8')+'}');
source=source.replace(/<!--.*?-->/gs,'').replace(/^import WalkthroughVideo.*$/m,'');
source=source.replace(/^import ArticleLanguages.*$/m,'').replace(
  '<ArticleLanguages slug="schedule-instagram-week-astria" />',
  '<p><a href="https://www.astria.ai/articles/he/schedule-instagram-week-astria/" lang="he">עברית</a></p>',
);
source=source.replace(/\]\(\.\/([^).]+)\.md\)/g,'](https://www.astria.ai/articles/$1/)');
source=source.replace(/\/articles\/(img|video)\//g,'../../$1/').replace(/\]\(\/img\//g,'](../../img/');
const {default:Content}=await evaluate(source,{...runtime,remarkPlugins:[remarkGfm]});
const Video=({src,poster,label,captions})=>React.createElement('video',{src,poster,controls:true,playsInline:true,preload:'metadata','aria-label':label,'data-captions':JSON.stringify(captions)});
const body=renderToStaticMarkup(React.createElement(Content,{components:{WalkthroughVideo:Video}}));
const css=`*{box-sizing:border-box}body{margin:0;background:#f6f3ed;color:#252520;font-family:Arial,sans-serif;font-size:19px;line-height:1.65}main{max-width:1040px;margin:auto;padding:60px 44px 100px}header{font-size:13px;letter-spacing:2px;color:#78674f;border-bottom:1px solid #d8d0c3;padding-bottom:22px}h1,h2,h3{line-height:1.2;color:#392a25}h1{font-family:Georgia,serif;font-size:53px;font-weight:400;max-width:850px;margin:35px 0}h2{font-family:Georgia,serif;font-size:36px;font-weight:400;margin-top:65px;padding-top:20px;border-top:1px solid #ddd4c7}h3{font-size:24px;margin-top:34px}p{margin:18px 0}li{margin:12px 0}strong{color:#542635}a{color:#8a2e45;text-underline-offset:3px}img,video{display:block;max-width:100%;height:auto;border-radius:10px;margin:24px auto;border:1px solid #ded8ce}blockquote{background:#eee7da;border-left:4px solid #a27c4e;margin:25px 0;padding:10px 26px;font-size:20px}table{width:100%;border-collapse:collapse;font-size:16px;line-height:1.45;margin:28px 0}td,th{padding:14px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #d9d1c4}th{background:#e9e2d7}em{color:#6b6257;font-size:16px}footer{font-size:14px;color:#78674f;margin-top:55px}@media(max-width:650px){main{padding:25px 20px}h1{font-size:37px}h2{font-size:29px}body{font-size:17px}table{font-size:13px}td,th{padding:9px 6px}}@media print{body{background:white;font-size:10pt;line-height:1.45}main{max-width:none;padding:0}header{font-size:9pt}h1{font-size:31pt}h2{font-size:23pt;margin-top:28px;break-after:avoid}h3{break-after:avoid}img{max-height:13.5cm;object-fit:contain;break-inside:avoid}video{display:none}h2{margin-top:22px;padding-top:12px}h3{margin-top:20px}p{margin:12px 0}li{margin:7px 0}p:has(img){break-inside:avoid;break-after:avoid}p:has(img)+p{break-before:avoid}table{font-size:9pt}tr{break-inside:avoid}a{color:inherit}blockquote{break-inside:avoid}}`;
fs.writeFileSync(root+'/static/downloads/instagram-week-guide/guide.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Connect Instagram and schedule Reels · Astria</title><style>${css}</style></head><body><main><header>ASTRIA / THE CREATIVE’S GUIDE</header>${body}<footer>Updated 18 November 2026 · Example screens use simulated account connection and posting confirmations.</footer></main><script>document.querySelectorAll('video[data-captions]').forEach(video=>{video.addEventListener('loadedmetadata',()=>{const track=video.addTextTrack('captions','English','en');JSON.parse(video.dataset.captions).forEach(c=>track.addCue(new VTTCue(c.start,c.end,c.text)));track.mode='hidden'},{once:true})})</script></body></html>`);
console.log('Rendered guide.html');
