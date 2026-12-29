import Link from "next/link";
import PageShell from "@/components/PageShell";
import { journalPath, posts } from "@/lib/journal";
import type { PostLang } from "@/lib/post";
import PostList from "./PostList";

export const INDEX_TEXT: Record<PostLang, { title: string; intro: string }> = {
    en: {
        title: "Journal",
        intro: "Guides and stories about our games. When a post gives a number about a game, it comes from the game itself.",
    },
    ko: {
        title: "글",
        intro: "우리가 만든 게임의 공략과 뒷이야기예요. 게임에 관한 숫자는 게임에 들어 있는 값을 보고 적었어요.",
    },
};

export default function JournalIndex({ lang }: { lang: PostLang }) {
    const { title, intro } = INDEX_TEXT[lang];
    const other = lang === "en" ? "ko" : "en";
    return (
        <PageShell current="/journal" lang={lang}>
            <h1 className="mb-3 text-3xl font-semibold tracking-tight text-white">{title}</h1>
            <p className="mb-4 leading-relaxed text-white/60">{intro}</p>
            <Link href={journalPath(other)} hrefLang={other} lang={other} className="text-sm text-white/80 underline underline-offset-4 hover:text-white">
                {other === "ko" ? "한국어로 보기" : "Read in English"}
            </Link>
            <PostList posts={posts} lang={lang} heading="h2" className="mt-12" />
        </PageShell>
    );
}
