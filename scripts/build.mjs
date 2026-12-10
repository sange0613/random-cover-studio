import {cp,mkdir,readFile,readdir,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';

await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
const files=(await readdir('src')).sort();
const sources=await Promise.all(files.map(async name=>[name,await readFile('src/'+name)]));
const hash=createHash('sha256');
for(const [name,source] of sources)hash.update(name).update(source);
const bundle='src-'+hash.digest('hex').slice(0,12);
await cp('src','dist/src',{recursive:true});
await mkdir('dist/'+bundle);
await cp('public','dist/public',{recursive:true});
for(const [name,source] of sources){
 const output=name.endsWith('.js')?source.toString().replaceAll('/public','./public'):source;
 await writeFile('dist/src/'+name,output);
 await writeFile('dist/'+bundle+'/'+name,output);
}
const html=await readFile('index.html','utf8');
await writeFile('dist/index.html',html.replaceAll('"/src/','"./'+bundle+'/'));
await writeFile('dist/.nojekyll','');
console.log('Static site built in dist/');
