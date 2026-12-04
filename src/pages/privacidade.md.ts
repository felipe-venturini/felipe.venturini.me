import { semLinksFuturos } from '../datas.mjs';
import fs from 'node:fs';
export const GET = () => new Response(semLinksFuturos(fs.readFileSync('privacidade.md', 'utf8')), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
