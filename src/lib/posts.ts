// Helpers for the LinkedIn posts collection.
import { plainExcerpt } from './maxims';
import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const postHref = (p: Post) => `/posts/${p.data.slug}/`;
export const byDateDesc = (a: Post, b: Post) => b.data.date.getTime() - a.data.date.getTime();

export const formatNote: Record<string, string> = {
  video: 'This post went out with a video. Watch it on LinkedIn.',
  image: 'This post went out with an image. See it on LinkedIn.',
  document: 'This post went out with a carousel. Swipe through it on LinkedIn.',
  article: 'This post went out as a LinkedIn article. Read it on LinkedIn.',
};

/** A one-line excerpt from a post body: hard line breaks become spaces. */
export function postExcerpt(body: string, max = 200): string {
  return plainExcerpt(body.replace(/\\\n/g, ' ').replace(/\\(.)/g, '$1'), max);
}
