// Narration synthesis using the same Gemini speech interface as the Academy.
// Each beat is a separate file so screen actions can be aligned without guessing word times.
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');const {spawnSync}=require('node:child_process');
const dotenv=require('/Users/burg/git/astria-course/webinar-builder/node_modules/dotenv');
const env=dotenv.parse(fs.readFileSync('/Users/burg/git/astria-course/webinar-builder/.env'));
const root=__dirname;const clips=JSON.parse(fs.readFileSync(path.join(root,'narration-final.json')));const out=path.join(root,'audio');fs.mkdirSync(out,{recursive:true});
(async()=>{for(const clip of clips){for(const [index,text] of clip.beats.entries()){
 const name=`${clip.name}-${String(index+1).padStart(2,'0')}`;const dest=path.join(out,name+'.wav');if(fs.existsSync(dest))continue;
 const model='gemini-3.1-flash-tts-preview';const voice='Kore';const request={contents:[{role:'user',parts:[{text:'Read this short tutorial warmly and clearly, at a relaxed but concise pace. Speak only the following words: '+text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}}};
 fs.writeFileSync(path.join(out,name+'.intent.json'),JSON.stringify({text,model,voice,hash:crypto.createHash('sha256').update(JSON.stringify(request)).digest('hex')},null,2));
 const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.VERTEX_API_KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)});if(!res.ok)throw Error('Speech generation HTTP '+res.status);
 const data=await res.json();const audio=data.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!audio)throw Error('No speech output');const pcm=Buffer.from(audio.data,'base64');const r=spawnSync('ffmpeg',['-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','pipe:0','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000',dest],{input:pcm});if(r.status!==0)throw Error(r.stderr.toString());console.log(name);
 }}})().catch(e=>{console.error(e.message);process.exitCode=1});
