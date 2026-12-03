from pathlib import Path
import subprocess,json,hashlib
root=Path(__file__).parent.resolve(); assets=root/'assets'; public=root.parent.parent/'static/img/gpt-image-2-6'
# Native rectangles, x/y/width/height. No sharpening, retouching or upscaling.
crops={'shirt':{'source':[700,1860,1000,490],'output':[760,1850,1000,550]},'perfume':{'source':[790,1570,820,710],'output':[800,1500,900,800]},'watch':{'source':[570,1030,1260,1140],'output':[520,770,1450,1300]}}
for c,cr in crops.items():
 for role in ['source','output']:
  source=assets/(c+('-source.png' if role=='source' else '-sunburst.png'))
  x,y,w,h=cr[role]
  subprocess.run(['magick',str(source),'-crop',f'{w}x{h}+{x}+{y}','+repage',str(assets/f'{c}-{role}-detail.png')],check=True)
 for suffix in ['source','sunburst','source-detail','output-detail']:
  subprocess.run(['magick',str(assets/f'{c}-{suffix}.png'),'-resize','2400x2400>','-quality','92',str(public/f'{c}-{suffix}.webp')],check=True)
 subprocess.run(['magick','(',str(assets/f'{c}-source.png'),'-resize','x1600',')','(',str(assets/f'{c}-sunburst.png'),'-resize','x1600',')','+append',str(assets/f'{c}-reference-and-output.jpg')],check=True)
for path in [root/'asset-manifest.json',Path('/private/tmp/gpt-image-2-6-email-assets.json')]:
 m=json.loads(path.read_text());m['actual_aspect_ratio']='158:203 (approximately 0.7783; not exact 3:4)'
 for a in m['assets']:
  c=a['category'];a['source_detail_local_path']=str(assets/f'{c}-source-detail.png');a['comparison_local_path']=str(assets/f'{c}-reference-and-output.jpg');a['article_asset_path']=str(public/f'{c}-sunburst.webp');a['detail_crop_pixels']=crops[c]
  a['sha256']={k:hashlib.sha256(Path(a[k]).read_bytes()).hexdigest() for k in ['local_path','source_local_path','detail_local_path']}
 path.write_text(json.dumps(m,indent=2)+'\n')
