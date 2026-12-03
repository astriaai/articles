from pathlib import Path
import importlib.util, json
import boto3
root=Path('/Users/burg/git/articles')
spec=importlib.util.spec_from_file_location('publisher',root/'scripts/publish-r2.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
session=boto3.Session(**mod.credential_options(root/'.env.github'))
client=session.client('s3',endpoint_url=mod.ENDPOINT,region_name='auto')
p=mod.Publisher(client)
pointer,_=p.read('_current.json');manifest,_=p.read('releases/'+pointer['release']+'.json')
Path('/private/tmp/lookbook-production-manifest.json').write_text(json.dumps(manifest))
print(json.dumps({'release':pointer['release'],'files':len(manifest['files'])}))
