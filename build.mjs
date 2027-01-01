import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const name of ['index.html','404.html']) await copyFile('index.html','dist/'+name);
