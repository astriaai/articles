from pathlib import Path
import importlib.util, json, shutil
import boto3
root=Path(__file__).resolve().parents[2]
stage=Path('/private/tmp/articles-related-ios-captions-release');stage.mkdir(exist_ok=True)
spec=importlib.util.spec_from_file_location('publisher',root/'scripts/publish-r2.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
c=boto3.Session(**m.credential_options(root/'.env.github')).client('s3',endpoint_url=m.ENDPOINT,region_name='auto');p=m.Publisher(c)
pointer,_=p.read('_current.json');manifest,_=p.read('releases/'+pointer['release']+'.json')
for name in ['index.html','404.html','sitemap.xml']:
 (stage/name).write_bytes(c.get_object(Bucket=m.BUCKET,Key='objects/'+manifest['files'][name]['sha256'])['Body'].read())
for slug in ['darkroom-color-match','lynx-product-details']:
 shutil.copytree(root/'build'/slug,stage/slug,dirs_exist_ok=True)
shutil.copytree(root/'build/assets',stage/'assets',dirs_exist_ok=True)
for rel in ['video/darkroom-color-match/indigo-denim.json','video/lynx/enable-lynx.en.json']:
 dest=stage/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(root/'static'/rel,dest)
release='articles-related-ios-captions-20261114'
p.publish(stage,release,'working-tree-related-ios-captions-20261114')
(root/'editorial-notes/ios-caption-fixes-2026-11-14/publication.json').write_text(json.dumps({'base':pointer['release'],'release':release,'routes':['darkroom-color-match','lynx-product-details'],'preserved':['index.html','404.html','sitemap.xml'],'scope':'Two existing article routes, native caption data and required build assets'},indent=2)+'\n')
