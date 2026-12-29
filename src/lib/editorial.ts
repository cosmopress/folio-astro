import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../site.config';
import contributors from '../data/contributors.json';
import { sitePath } from './paths';

export type Entry = CollectionEntry<'stories'> | CollectionEntry<'dispatches'>;
export type Category = Entry['data']['category'];
export const categories: Category[] = ['Architecture', 'Interiors', 'Travel', 'Culture'];

function newest(a: Entry, b: Entry) {
  return b.data.pubDate.getTime() - a.data.pubDate.getTime() || pathFor(a).localeCompare(pathFor(b));
}

export async function published() {
  const [stories, dispatches] = await Promise.all([
    getCollection('stories', post => !post.data.draft),
    getCollection('dispatches', post => !post.data.draft),
  ]);
  return [...stories, ...dispatches].sort(newest);
}

export function pinnedFirst(entries: Entry[]) {
  return [...entries].sort((a, b) => Number(b.data.pinned) - Number(a.data.pinned) || newest(a, b));
}

export function pathFor(entry: Entry) {
  return sitePath('/' + entry.collection + '/' + entry.id.split('/').map(encodeURIComponent).join('/') + '/');
}

export function sectionPath(name: Category) {
  return sitePath('/categories/' + name.toLowerCase() + '/');
}

export function byline(entry: Entry) {
  return entry.data.author || siteConfig.author;
}

export function authorSlug(name: string) {
  return name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

export function profile(name: string) {
  const author = contributors.find(person => person.name.trim().toLowerCase() === name.trim().toLowerCase());
  if (!author || !authorSlug(author.name)) return undefined;
  return sitePath('/contributors/' + encodeURIComponent(authorSlug(author.name)) + '/');
}

export function info(entry: Entry) {
  const date = entry.data.pubDate.toLocaleDateString(siteConfig.lang, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  const minutes = Math.max(1, Math.ceil((entry.body ?? '').trim().split(/\s+/).length / 220));
  return siteConfig.reading.showReadingTime ? date + ' · ' + minutes + ' min read' : date;
}
