import type { Metadata } from "next";
import { games, SITE } from "./games";
import type { Game } from "./game";
import type { Post, PostFile, PostLang } from "./post";

// Every .ts file in journal/ is a post. The bundler collects the folder, so there is no list to keep by hand.
// Import this only from server components: it carries the full text of every post.
const files = require.context("../journal", false, /\.ts$/);

export const posts: Post[] = [...new Set(files.keys().filter((key) => key.startsWith("./")))]
    .map((key) => ({ ...(files(key) as { default: PostFile }).default, slug: key.slice(2, -3) }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);

export function findPost(slug: string): Post | undefined {
    return posts.find((post) => post.slug === slug);
}

export function gameOf(post: Post): Game | undefined {
    return games.find((game) => game.name === post.game);
}

/** The path of the journal, or of one post in it, in the given language. */
export function journalPath(lang: PostLang, slug = ""): string {
    return `${lang === "ko" ? "/ko" : ""}/journal${slug && `/${slug}`}`;
}

export function journalUrl(lang: PostLang, slug = ""): string {
    return SITE + journalPath(lang, slug);
}

/** Tells search engines that the two languages are one page. */
export function journalLanguages(slug = ""): Record<string, string> {
    return { en: journalUrl("en", slug), ko: journalUrl("ko", slug), "x-default": journalUrl("en", slug) };
}

export function postMetadata(post: Post, lang: PostLang): Metadata {
    const { title, summary, cover } = post[lang];
    const url = journalUrl(lang, post.slug);
    const images = [{ url: SITE + cover.src, width: cover.width, height: cover.height, alt: cover.alt }];
    return {
        title: `${title} | Dropdown`,
        description: summary,
        alternates: { canonical: url, languages: journalLanguages(post.slug) },
        openGraph: { type: "article", url, siteName: "Dropdown", locale: lang === "ko" ? "ko_KR" : "en_US", publishedTime: post.date, title, description: summary, images },
        twitter: { card: "summary_large_image", title, description: summary, images },
    };
}
