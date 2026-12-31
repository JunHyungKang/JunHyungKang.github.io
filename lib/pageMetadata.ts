import type { Metadata } from 'next';

export function pageMetadata(url: string, title: string, description: string): Metadata {
  return {
    title, description,
    alternates: { canonical: url, types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: { title, description, url, type: 'website', locale: 'ko_KR' },
    twitter: { card: 'summary', title, description },
  };
}
