// Gera index.html a partir do worker.mjs para abrir o site localmente.
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync(new URL('../worker.mjs', import.meta.url), 'utf8');
const m = src.match(/const HTML = `([\s\S]*?)`;\n/);
if (!m) { console.error('Constante HTML não encontrada.'); process.exit(1); }
const html = Function('return `' + m[1] + '`')();
writeFileSync(new URL('../index.html', import.meta.url), html);
console.log('index.html gerado.');
