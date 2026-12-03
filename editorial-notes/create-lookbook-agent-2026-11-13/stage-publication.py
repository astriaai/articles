from pathlib import Path
import importlib.util,json,re,shutil,xml.etree.ElementTree as ET
import boto3
root=Path('/Users/burg/git/articles'); stage=Path('/private/tmp/lookbook-article-release');stage.mkdir(exist_ok=True)
spec=importlib.util.spec_from_file_location('publisher',root/'scripts/publish-r2.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
client=boto3.Session(**mod.credential_options(root/'.env.github')).client('s3',endpoint_url=mod.ENDPOINT,region_name='auto');p=mod.Publisher(client)
pointer,_=p.read('_current.json');manifest,_=p.read('releases/'+pointer['release']+'.json'); files=manifest['files']
# Preserve current production entry pages exactly; publish only this new article.
for name in ['index.html','404.html','sitemap.xml']:
 data=client.get_object(Bucket=mod.BUCKET,Key='objects/'+files[name]['sha256'])['Body'].read();(stage/name).write_bytes(data)
sitemap=(stage/'sitemap.xml').read_text();url='https://www.astria.ai/articles/create-lookbook-agent-local-folders/'
if url not in sitemap:sitemap=sitemap.replace('</urlset>',f'<url><loc>{url}</loc><lastmod>2026-11-13</lastmod></url></urlset>')
(stage/'sitemap.xml').write_text(sitemap)
route='create-lookbook-agent-local-folders';shutil.copytree(root/'build'/route,stage/route,dirs_exist_ok=True)
# Copy runtime dependencies required by this route. Other article routes are unchanged.
shutil.copytree(root/'build/assets',stage/'assets',dirs_exist_ok=True)
for directory in ['img','video']:
 shutil.copytree(root/'static'/directory/'create-lookbook-agent',stage/directory/'create-lookbook-agent',dirs_exist_ok=True)
record={'base_release':pointer['release'],'article':url,'staging':str(stage),'preserved_entry_pages':['index.html','404.html'],'scope':'one new article, its media and required build assets; sitemap adds this article'}
(root/'editorial-notes/create-lookbook-agent-2026-11-13/publication-stage.json').write_text(json.dumps(record,indent=2));print(json.dumps(record))
