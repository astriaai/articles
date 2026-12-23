// Browser-only fixtures for the REAL local Astria UI. No live Instagram requests.
const fs=require('fs'),path=require('path');
const appRoot='/Users/burg/git/sdbooth',root=path.resolve(__dirname,'../..');
const scratch='/tmp/instagram-video-guide';
const runs=JSON.parse(fs.readFileSync(root+'/benchmark/video-models-2026-09/live-workspace-runs.json')).runs.filter(r=>r.video).slice(0,7);
async function install(context){
 let connected=false,posts=[];const submissions=[];
 await context.routeWebSocket('**/*',ws=>ws.close());
 await context.route('**/*',async route=>{
  const req=route.request(),u=new URL(req.url());
  if(u.pathname==='/integrations/providers'){
   const providers=JSON.parse(fs.readFileSync(__dirname+'/providers.json'));
   providers.forEach(p=>{p.workspace_id=107;p.can_manage=true;p.connections=p.id==='instagram'&&connected?[{id:99001,label:'@your_brand_demo',connected:true}]:[]});
   return route.fulfill({json:providers});
  }
  if(u.pathname==='/instagram/connections')return route.fulfill({json:{url:'http://localhost:3000/guide-authorization'}});
  if(u.pathname==='/guide-authorization')return route.fulfill({contentType:'text/html',body:`<!doctype html><html><body style="margin:0;background:#f6f6f5;font:24px/1.6 Arial;padding:100px;color:#222"><p style="font-size:16px">ASTRIA TUTORIAL · SIGN-IN EXPLAINED</p><h1 style="font-size:44px">Connect your Instagram account</h1><ol><li>Sign in to your brand’s Business or Creator account.</li><li>Review and approve the permissions.</li><li>Return to Astria and check the @username.</li></ol><p>This is an explanation, not an Instagram login screen.</p><p>No real account is connected in this demo.</p></body></html>`});
  if(u.pathname.startsWith('/instagram/posts')){
   if(req.method()==='POST'){
    const body=req.postDataJSON();submissions.push(body);
    posts=body.media.map((m,i)=>{const ix=m.prompt_id-99000;return {id:99100+i,media_type:'REELS',caption:body.caption,status:body.publish_at?'scheduled':'publishing',publish_at:new Date((body.publish_at?new Date(body.publish_at).getTime():Date.now())+i*(body.series_interval_minutes||0)*60000).toISOString(),published_at:null,permalink:null,error:null,series_id:body.media.length>1?'tutorial-series':null,media:[{kind:'video',url:`/guide-media/video-${ix}.mp4`,thumbnail_url:`/guide-media/cover-${ix}.jpg`}],scheduled_by:'Demo'}});
    return route.fulfill({status:201,json:{posts}});
   }
   return route.fulfill({json:{posts:[...posts].reverse()}});
  }
  if(u.pathname.startsWith('/guide-media/')){
   const file=u.pathname.split('/').pop(),ix=Number(file.match(/\d+/)[0]);
   return route.fulfill({path:file.startsWith('video')?root+'/'+runs[ix].video.path:scratch+'/'+file,contentType:file.endsWith('mp4')?'video/mp4':'image/jpeg'});
  }
  if(!['GET','HEAD','OPTIONS'].includes(req.method()))return route.abort();
  if(u.pathname==='/'&&u.searchParams.get('ws')==='107'){
   const response=await route.fetch();let html=await response.text();
   html=html.replace(/(<script[^>]*data-prompt-list-initial[^>]*>)([\s\S]*?)(<\/script>)/,(all,open,data,close)=>{
    const initial=JSON.parse(data),base=initial.prompts[0];
    initial.prompts=runs.map((r,i)=>({...base,id:99000+i,text:'',text_no_args:'',video_prompt:'A finished collection video.',is_video:true,is_seedance_video:false,video_model:r.model,aspect_ratio:'16:9',numeric_aspect_ratio:16/9,ar:'16:9',user:{...base.user,name:'Demo'},images:[{blob_id:99000+i,url:`/guide-media/video-${i}.mp4`,content_type:'video/mp4',filename:`collection-${i+1}.mp4`,aspect_ratio:16/9},{blob_id:99020+i,url:`/guide-media/cover-${i}.jpg`,thumbnail_url:`/guide-media/cover-${i}.jpg`,content_type:'image/jpeg',filename:`cover-${i+1}.jpg`,aspect_ratio:16/9}]}));
    initial.has_more=false;initial.next=null;return open+JSON.stringify(initial)+close;
   });
   return route.fulfill({response,body:html});
  }
  return route.continue();
 });
 return {connect:()=>{connected=true},submissions};
}
module.exports={install,appRoot,root,scratch,runs};
