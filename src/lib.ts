import { getCollection, type CollectionKey } from 'astro:content';

// Publica só o que não é rascunho e cuja data já chegou (o site é reconstruído todo dia).
export async function publicados<C extends CollectionKey>(nome: C) {
  const agora = process.env.PREVIA ? new Date('2100-01-01') : new Date(); // PREVIA=1 mostra agendados (só local)
  const itens = await getCollection(nome, (e: any) => !e.data.rascunho && e.data.data <= agora);
  return itens.sort((a: any, b: any) => b.data.data.getTime() - a.data.data.getTime());
}

export const dataBR = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
