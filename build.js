import { build } from 'esbuild';
await build({ entryPoints:['src/main.js'], bundle:true, minify:true, format:'iife', target:'es2022', outfile:'public/mascotball.js', logLevel:'info' });
