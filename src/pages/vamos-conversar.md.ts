import { semLinksFuturos } from '../datas.mjs';
import fs from 'node:fs';
export const GET = () => new Response(semLinksFuturos(fs.readFileSync('vamos-conversar.md', 'utf8')), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
