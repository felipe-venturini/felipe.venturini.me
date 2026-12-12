import { mdResp, dominioMarkdown } from '../md';
export const GET = () => mdResp(dominioMarkdown());
