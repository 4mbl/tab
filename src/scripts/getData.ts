import type { Group } from '../types/Group';
import type { Link } from '../types/Link';
import type { Metadata } from '../types/Metadata';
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
      urls.map(async (url) =>
        fetch(`https://${url}`, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'Cache-Control': 'no-cache',
            'Content-Type': 'application/json',
          },
        }).then(async (response) => response.json()),
      ),
    );

    return responses.flat() as Item[];
  }

  return defaultLinks as Item[];
}
