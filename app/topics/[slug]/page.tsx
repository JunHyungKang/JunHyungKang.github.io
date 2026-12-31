import { pageMetadata } from '@/lib/pageMetadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { getSortedPostsData } from '@/lib/posts';
import { getPostsForTopic, getTopicBySlug, topics } from '@/lib/topics';

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return {};

  return pageMetadata('/topics/' + slug, topic.name, topic.description);
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const posts = getPostsForTopic(getSortedPostsData(), topic);

  return (
    <main className="wrap directory">
      <Link href="/topics">← 주제 목록</Link>
      <h1>{topic.name}</h1>
      <p>{topic.description}</p>
      {posts.map(post => <ArticleCard key={post.slug} post={post} />)}
    </main>
  );
}
