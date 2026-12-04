import fs from 'node:fs';
export const GET = () => new Response(fs.readFileSync('sobre.md', 'utf8'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
