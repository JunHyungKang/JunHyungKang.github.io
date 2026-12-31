import { getSortedPostsData } from '@/lib/posts';
import ArticleCard from '@/components/ArticleCard';
import { pageMetadata } from "@/lib/pageMetadata";
import Link from 'next/link';
import { topics } from '@/lib/topics';

export const metadata = pageMetadata('/posts', 'AI 엔지니어링 글', 'AI 에이전트, LLM, 딥러닝과 개발 경험을 다룬 강준형의 기술 글 전체 목록입니다.');

export default function Index() {
  const posts = getSortedPostsData();
  return (
    <main className="wrap directory">
      <h1>전체 글 <small>{posts.length}편</small></h1>
      <div className="links">
        {topics.map(topic => <Link key={topic.slug} href={'/topics/' + topic.slug}>{topic.name}</Link>)}
      </div>
      {posts.map(post => <ArticleCard key={post.slug} post={post} />)}
    </main>
  );
}
