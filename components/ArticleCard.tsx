import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { PostData } from '@/lib/posts';

export default function ArticleCard({ post }: { post: PostData }) {
  return (
    <Link href={`/posts/${post.slug}`} className="entry">
      <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
      <div>
        <h2>{post.title}</h2>
        {post.teaser && <p>{post.teaser}</p>}
        <div className="byline">
          {post.tags?.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}
          {post.readingTime && <span>{post.readingTime}분 읽기</span>}
        </div>
      </div>
      <ArrowUpRight size={21} aria-hidden="true" />
    </Link>
  );
}
