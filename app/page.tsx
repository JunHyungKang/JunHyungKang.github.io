import LeafShade from '@/components/LeafShade';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import { getSortedPostsData } from '@/lib/posts';
import { topics, getPostsForTopic } from '@/lib/topics';

export default function Home() {
  const [latest, ...posts] = getSortedPostsData();
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://junhyungkang.github.io/#website',
    url: 'https://junhyungkang.github.io',
    name: "JH's Tech Log",
    alternateName: '강준형의 AI 엔지니어링 블로그',
    inLanguage: 'ko-KR',
  };

  return (
    <main className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      {latest && (
        <header className="cover">
          <LeafShade strength={0.85} speed={0.8} opacity={0.22} />
          <div className="cover-meta">
            <span>최신 글</span>
            <time dateTime={latest.date}>{latest.date.replaceAll('-', '.')}</time>
            {latest.readingTime && <span>{latest.readingTime}분 읽기</span>}
          </div>
          <h1><Link href={`/posts/${latest.slug}`}>{latest.title}</Link></h1>
          {latest.teaser && <p>{latest.teaser}</p>}
        </header>
      )}
      <div className="columns">
        <section>
          <div className="section-label">
            <h2>이전 글</h2>
            <Link href="/posts">전체 글 보기 <ArrowRight size={15} /></Link>
          </div>
          {posts.slice(0, 6).map(post => <ArticleCard key={post.slug} post={post} />)}
        </section>
        <aside>
          <section>
            <div className="section-label"><h2>주제별로 읽기</h2></div>
            {topics.map(topic => (
              <Link key={topic.slug} href={`/topics/${topic.slug}`} className="topic-link">
                {topic.name}<span>{getPostsForTopic(posts, topic).length}편</span>
              </Link>
            ))}
          </section>
          <section>
            <div className="section-label"><h2>프로젝트</h2></div>
            <Link className="topic-link" href="/projects#a2a">A2A 작업 취소 실험 <ArrowUpRight size={16} /></Link>
            <Link className="topic-link" href="/projects#mcp">FastMCP 호환성 검증 <ArrowUpRight size={16} /></Link>
            <Link className="topic-link" href="/projects#langchain">LangChain 기여 <ArrowUpRight size={16} /></Link>
          </section>
        </aside>
      </div>
    </main>
  );
}
