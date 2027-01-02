import type { Group } from '../types/group';
import type { Link } from '../types/link';
import type { Metadata } from '../types/metadata';
import defaultLinks from '../../public/default-links.json';

type Item = Link | Group | Metadata;

export async function getData(pageUrl: URL): Promise<Item[]> {
  const { searchParams } = pageUrl;
  const links = searchParams.get('links');
  if (links !== null) {
    const input = links.split(/[,;]/);
    const trimmedInput = input.map((url) => url.trim());
    const filteredUrls = trimmedInput.filter((url) => url.length > 0);
    const decodedUrls = filteredUrls.map((url) => decodeURIComponent(url));
    return decodedUrls.map((url) => ({
      url:
        url.startsWith('http') || url.startsWith('file://')
          ? url
          : `https://${url}`,
    }));
  }

  if (searchParams.has('src')) {
    const src = searchParams.get('src')?.split(/[,;]/) || [];
    const urls = src
      .filter((url) => url.length > 0)
      .map((url) => decodeURIComponent(url));

    const responses = await Promise.all(
      urls.map(async (url) => {
        const response = await fetch(`https://${url}`, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'Cache-Control': 'no-cache',
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) {
          throw new Error(`Could not load links from ${url} (HTTP ${response.status})`);
        }

        const data: unknown = await response.json().catch((error: unknown) => {
          throw new Error(`Invalid JSON from ${url}`, { cause: error });
        });
        return parseItems(data, url);
      }),
    );

    return responses.flat();
  }

  return parseItems(defaultLinks, 'default-links.json');
}

function parseItems(data: unknown, source: string): Item[] {
  const items: unknown[] = Array.isArray(data) ? data : [data];
  if (!items.every(isItem)) {
    throw new Error(`Invalid link data from ${source}`);
  }
  return items;
}

function isItem(value: unknown): value is Item {
  if (!isRecord(value)) {
    return false;
  }

  if (value['type'] === 'group') {
    return (
      typeof value['title'] === 'string' &&
      Array.isArray(value['links']) &&
      value['links'].every(isLink)
    );
  }

  if (value['type'] === 'metadata') {
    return (
      typeof value['title'] === 'string' &&
      typeof value['description'] === 'string' &&
      typeof value['icon'] === 'string'
    );
  }

  return isLink(value);
}

function isLink(value: unknown): value is Link {
  return (
    isRecord(value) &&
    (value['type'] === undefined || value['type'] === 'link') &&
    typeof value['url'] === 'string' &&
    (value['title'] === undefined || typeof value['title'] === 'string') &&
    (value['body'] === undefined || typeof value['body'] === 'string') &&
    (value['icon'] === undefined || typeof value['icon'] === 'string')
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
