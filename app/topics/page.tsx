import { pageMetadata } from "@/lib/pageMetadata";
import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';
import { getPostsForTopic, topics } from '@/lib/topics';

export const metadata = pageMetadata('/topics', 'AI 엔지니어링 주제', 'AI 에이전트, 에이전트 하네스, LLM 엔지니어링 주제별 기술 글을 탐색하세요.');

export default function Index() {
  const posts = getSortedPostsData();
  return (
    <main className="wrap directory">
      <h1>주제별로 읽기</h1>
      {topics.map(topic => (
        <Link className="topic-link" key={topic.slug} href={'/topics/' + topic.slug}>
          <div><h2>{topic.name}</h2><p>{topic.description}</p></div>
          <span>{getPostsForTopic(posts, topic).length}편 →</span>
        </Link>
      ))}
    </main>
  );
}
