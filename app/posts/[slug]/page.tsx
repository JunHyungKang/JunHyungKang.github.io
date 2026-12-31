import { getAllPostIds, getPostData, getPostMetadata, getRelatedPosts } from '@/lib/posts';
import Comments from '@/components/Comments';
import TableOfContents from '@/components/TableOfContents';
import ShareButtons from '@/components/ShareButtons';
import RelatedPosts from '@/components/RelatedPosts';
import { Metadata } from 'next';
import GoogleAdSense from '@/components/GoogleAdSense';
import Link from 'next/link';
import { getTopicsForTags } from '@/lib/topics';

const siteUrl = 'https://junhyungkang.github.io';

function toAbsoluteUrl(url?: string) {
    return url ? new URL(url, siteUrl).toString() : undefined;
}

export async function generateStaticParams() {
    // Search visibility must not remove an existing article URL.
    const paths = getAllPostIds({ includeNoindex: true });
    return paths.map((path) => path.params);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const postData = getPostMetadata(slug);
    const imageUrl = toAbsoluteUrl(postData.image);
    const description = postData.teaser || `강준형의 기술 블로그에서 ${postData.title} 글을 읽어보세요.`;

    return {
        title: postData.title,
        description,
        alternates: {
            canonical: `https://junhyungkang.github.io/posts/${slug}`,
        },
        // Omit the key for public posts: `undefined` clears layout metadata.
        ...(postData.noindex ? {
            robots: { index: false, follow: true },
        } : {}),
        openGraph: {
            title: postData.title,
            description,
            type: 'article',
            publishedTime: postData.date,
            modifiedTime: postData.updated || postData.date,
            url: `https://junhyungkang.github.io/posts/${slug}`,
            images: imageUrl ? [imageUrl] : [],
            authors: ['JunHyung Kang'],
        },
        twitter: {
            card: 'summary_large_image',
            title: postData.title,
            description,
            images: imageUrl ? [imageUrl] : [],
        },
    };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const postData = await getPostData(slug);
    const relatedPosts = getRelatedPosts(slug, postData.tags || [], 3);
    const postTopics = getTopicsForTags(postData.tags);
    const canonicalUrl = `${siteUrl}/posts/${slug}`;
    const imageUrl = toAbsoluteUrl(postData.image);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BlogPosting',
                '@id': `${canonicalUrl}#article`,
                mainEntityOfPage: canonicalUrl,
                headline: postData.title,
                articleSection: postTopics.map((topic) => topic.name),
                keywords: postData.tags,
                datePublished: postData.date,
                dateModified: postData.updated || postData.date,
                description: postData.teaser || `강준형의 기술 블로그에서 ${postData.title} 글을 읽어보세요.`,
                ...(imageUrl ? { image: [imageUrl] } : {}),
                url: canonicalUrl,
                inLanguage: 'ko-KR',
                author: {
                    '@type': 'Person',
                    name: 'JunHyung Kang',
                    url: `${siteUrl}/about`,
                },
                publisher: {
                    '@type': 'Person',
                    name: 'JunHyung Kang',
                    url: `${siteUrl}/about`,
                },
                isPartOf: { '@id': `${siteUrl}/#blog` },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: '홈',
                        item: siteUrl,
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: '글',
                        item: `${siteUrl}/posts`,
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: postData.title,
                        item: canonicalUrl,
                    },
                ],
            },
        ],
    };

    return (
        <main className="min-h-screen pt-14">
            {(postData.adsEnabled ?? !postData.noindex) && <GoogleAdSense pId="3166603343095810" />}
            <div className="wrap grid grid-cols-1 xl:grid-cols-4 gap-12">

                {/* Main Content */}
                <article className="xl:col-span-3 min-w-0 max-w-3xl mx-auto w-full">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                    />
                    <nav aria-label="이동 경로" className="mb-6 text-sm text-stone-600">
                        <Link href="/" className="hover:text-blue-800">홈</Link>
                        <span aria-hidden="true" className="mx-2">/</span>
                        <Link href="/posts" className="hover:text-blue-800">글</Link>
                    </nav>

                    <header className="mb-6">
                        <h1 className="headline">{postData.title}</h1>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-stone-600 text-sm">
                            <Link href="/about" rel="author" className="font-medium text-stone-800 hover:text-blue-800">
                                JunHyung Kang · AI Engineer
                            </Link>
                            <span aria-hidden="true">·</span>
                            <time dateTime={postData.date}>게시 {postData.date}</time>
                            {postData.updated && postData.updated !== postData.date && (
                                <>
                                    <span aria-hidden="true">·</span>
                                    <time dateTime={postData.updated}>수정 {postData.updated}</time>
                                </>
                            )}
                            {postData.readingTime && (
                                <>
                                    <span aria-hidden="true">·</span>
                                    <span>약 {postData.readingTime}분</span>
                                </>
                            )}
                        </div>
                        {postTopics.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2" aria-label="관련 주제">
                                {postTopics.map((topic) => (
                                    <Link
                                        key={topic.slug}
                                        href={`/topics/${topic.slug}`}
                                        className="text-sm text-blue-800 underline underline-offset-4 mr-3"
                                    >
                                        {topic.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </header>

                    <section
                        className="prose reading"
                        dangerouslySetInnerHTML={{ __html: postData.contentHtml || '' }}
                    />

                    {postData.noindex ? (
                        <section className="article-note" aria-labelledby="archive-note-heading">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-amber-900">ARCHIVE NOTE</p>
                            <h2 id="archive-note-heading" className="text-lg font-bold text-stone-950">이 글은 과거 기록으로 보관합니다</h2>
                            <p className="mt-3 text-sm leading-relaxed text-stone-600">
                                검토가 필요한 과거 기록으로 검색 대상에서 제외했습니다. 현재 검증 기준은{' '}
                                <Link href="/editorial-policy" className="text-blue-800 hover:text-blue-800">편집 원칙</Link>
                                에서 확인할 수 있습니다.
                            </p>
                        </section>
                    ) : (
                        <section className="article-note" aria-labelledby="article-trust-heading">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-blue-800">ABOUT THIS ARTICLE</p>
                            <h2 id="article-trust-heading" className="text-lg font-bold text-stone-950">
                                이 글은 {postData.contentType}입니다
                            </h2>
                            <p className="mt-3 leading-relaxed text-stone-800">{postData.evidence}</p>
                            <p className="mt-3 text-sm leading-relaxed text-stone-600">
                                강준형이 작성하고 최종 사실·코드·출처를 검토했습니다. 공개 자료와 작성자의 직접 기여를 구분하는 기준은{' '}
                                <Link href="/editorial-policy" className="text-blue-800 hover:text-blue-800">편집 원칙</Link>
                                에서 확인할 수 있습니다.
                            </p>
                        </section>
                    )}

                    <ShareButtons title={postData.title} slug={postData.slug} />

                    <RelatedPosts posts={relatedPosts} />

                    <Comments />
                </article>

                {/* Sidebar (TOC) */}
                <aside className="hidden xl:block xl:col-span-1">
                    <div className="sticky top-32">
                        <TableOfContents headings={postData.headings || []} />
                    </div>
                </aside>

            </div>
        </main>
    );
}
