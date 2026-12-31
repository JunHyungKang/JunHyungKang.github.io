import LeafShade from '@/components/LeafShade';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import { getSortedPostsData } from '@/lib/posts';
import { topics, getPostsForTopic } from '@/lib/topics';

export default function Home() {
  const posts = getSortedPostsData();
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
      <header className="cover">
        <LeafShade strength={0.85} speed={0.8} opacity={0.22} />
        <h1 lang="en">Junhyung Kang</h1>
        <p className="role" lang="en">AIX Unit Lead at IYUNO Global</p>
        <p>AI로 일하는 방식을 바꿉니다.</p>
        <Link href="/about">경력과 활동 <ArrowRight size={15} /></Link>
      </header>
      <div className="columns">
        <section>
          <div className="section-label">
            <h2>최근 글</h2>
            <Link href="/posts">전체 글 보기 <ArrowRight size={15} /></Link>
          </div>
          {posts.slice(0, 7).map(post => <ArticleCard key={post.slug} post={post} />)}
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
