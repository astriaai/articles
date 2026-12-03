// Extract demo covers and reuse the reviewed scene durations for a fresh screen capture.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'../..'),work='/tmp/instagram-video-guide';fs.mkdirSync(work,{recursive:true});
const runs=JSON.parse(fs.readFileSync(root+'/benchmark/video-models-2026-09/live-workspace-runs.json')).runs.filter(r=>r.video).slice(0,7);
runs.forEach((r,i)=>execFileSync('ffmpeg',['-loglevel','error','-y','-ss',i===5?'1':'3','-i',root+'/'+r.video.path,...(i===5?['-vf','crop=704:704:576:0']:[]),'-frames:v','1',work+`/cover-${i}.jpg`]));
const beats=JSON.parse(fs.readFileSync(__dirname+'/video-recording.json')).beats;
fs.writeFileSync(work+'/timed.json',JSON.stringify(beats,null,2));
console.log('Prepared',beats.length,'scene timings and seven existing video covers.');
