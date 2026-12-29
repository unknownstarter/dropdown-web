import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/journal/Article";
import { findPost, postMetadata, posts } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = findPost((await params).slug);
    return post ? postMetadata(post, "ko") : {};
}

export default async function KoreanPostPage({ params }: Props) {
    const post = findPost((await params).slug);
    if (!post) notFound();
    return <Article post={post} lang="ko" />;
}
