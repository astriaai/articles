// Serves phonon-tts on localhost (cross-origin isolated) and synthesizes lines in headless Chrome.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
import {createRequire} from 'node:module';
const R=createRequire('/Users/burg/git/sdbooth/package.json');const {chromium}=R('playwright-core');
const PKG='/Users/burg/git/sdbooth/node_modules/phonon-tts';
const [,,linesFile,outDir,voicesArg]=process.argv;const lines=JSON.parse(fs.readFileSync(linesFile));
const mime={'.js':'text/javascript','.wasm':'application/wasm','.html':'text/html'};
const srv=http.createServer((q,s)=>{const u=new URL(q.url,'http://x').pathname;
 s.setHeader('Cross-Origin-Opener-Policy','same-origin');s.setHeader('Cross-Origin-Embedder-Policy','require-corp');
 if(u==='/'){s.setHeader('content-type','text/html');return s.end('<!doctype html><title>tts</title>')}
 const f=path.join(PKG,path.normalize(u));if(!f.startsWith(PKG)||!fs.existsSync(f)){s.statusCode=404;return s.end()}
 s.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');s.setHeader('Cross-Origin-Resource-Policy','same-origin');fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r));
const ctx=await chromium.launchPersistentContext(process.env.PHONON_PROFILE||'/tmp/phonon-profile',{channel:'chrome',headless:true});
const p=await ctx.newPage();p.on('console',m=>console.log('[page]',m.text()));
await p.goto(`http://127.0.0.1:${srv.address().port}/`);
const V={Easton:'LMDIYE0Oa377Qh6Z',Zoey:'NbpkqMVS3CJeq2j8',Harper:'4SZHfMpw-p46Ywgs',Freya:'GgfEkEJtxZR7gnpy',Miles:'d9XCyhjo4JhkHF1d'};
for(const voice of voicesArg.split(',')){
 for(const l of lines){
  const r=await p.evaluate(async({voice,id,text,seed})=>{
   const m=await import('/index.js');
   if(!window.tts){const rev='0a1604157a6c659480e779361a61f809451d0d49',b=`https://huggingface.co/gradium/phonon-31m-en/resolve/${rev}/`;
    const vb='https://huggingface.co/gradium/phonon-voices/resolve/48cc4f312168a83651a71485b58640f09ad4bc36/voices/';
    window.tts=await m.PhononTTS.load({lang:'en',device:'cpu',voices:[],model:{weights:{q8:b+'model.q8.gguf'},tokenizer:b+'tokenizer.json',config:b+'config.json',voices:{[voice]:vb+id+'.safetensors'}}});window.vb=vb}
   if(!window.tts.voices.includes(voice))await window.tts.addVoice(voice,window.vb+id+'.safetensors');
   const wav=await window.tts.synthWav(text,{voice,...(seed?{seed}:{})});const u=new Uint8Array(await wav.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)
  },{voice,id:V[voice],text:l.say||l.text,seed:l.seed});
  const f=`${outDir}/${voice}-${l.id}.wav`;fs.writeFileSync(f,Buffer.from(r,'base64'));console.log(f)
 }}
await ctx.close();srv.close();process.exit(0);
