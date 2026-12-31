import Link from 'next/link';
import type { PostData } from '@/lib/posts';

export default function RelatedPosts({ posts }: { posts: PostData[] }) {
  if (!posts.length) return null;
  return (
    <section className="mt-12">
      <div className="section-label"><h2>함께 읽을 글</h2></div>
      {posts.map(post => (
        <Link className="topic-link" key={post.slug} href={'/posts/' + post.slug}>
          {post.title}<span>↗</span>
        </Link>
      ))}
    </section>
  );
}
