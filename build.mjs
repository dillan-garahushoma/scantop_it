import {mkdir,copyFile,cp,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const name of ['index.html','404.html']) await copyFile('index.html','dist/'+name);
await cp('assets','dist/assets',{recursive:true});
