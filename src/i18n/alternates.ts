import { getCollection } from 'astro:content';

export interface Alternate {
  lang: string;
  href: string;
}

export async function getAlternates(translationKey: string): Promise<Alternate[]> {
  const all = await getCollection('blog');
  const pair = all.filter((p) => p.data.translationKey === translationKey);
  return pair.map((p) => ({
    lang: p.data.lang,
    href:
      p.data.lang === 'es'
        ? `/blog/${p.id.replace(/^es\//, '')}`
        : `/en/blog/${p.id.replace(/^en\//, '')}`,
  }));
}
