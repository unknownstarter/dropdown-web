import Image from "next/image";
import Link from "next/link";
import { gameOf, journalPath } from "@/lib/journal";
import type { Post, PostLang } from "@/lib/post";
import { cn } from "@/lib/utils";

/** The game a post is about, as readers know it. */
export function topicOf(post: Post): string {
    return gameOf(post)?.footerLabel ?? "Dropdown";
}

type Props = { posts: Post[]; lang: PostLang; heading?: "h2" | "h3"; className?: string };

export default function PostList({ posts, lang, heading: Heading = "h3", className }: Props) {
    return (
        <ul className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2", className)}>
            {posts.map((post) => {
                const { title, summary, cover } = post[lang];
                return (
                    <li key={post.slug}>
                        <Link href={journalPath(lang, post.slug)} className="group block">
                            <Image src={cover.src} width={cover.width} height={cover.height} alt="" unoptimized className="mb-4 h-auto w-full rounded-xl" />
                            <p className="mb-1.5 text-[13px] text-white/50">{topicOf(post)}</p>
                            <Heading className="mb-1.5 text-[17px] font-medium leading-snug text-white underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-white/60">{title}</Heading>
                            <p className="text-sm leading-relaxed text-white/60">{summary}</p>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
