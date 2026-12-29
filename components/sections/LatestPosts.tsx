import Link from "next/link";
import PostList from "@/components/journal/PostList";
import { posts } from "@/lib/journal";

export default function LatestPosts() {
    return (
        <section className="bg-[#121212] px-8 py-24">
            <h2 className="mb-4 text-2xl font-light text-white/90">From the journal</h2>
            <p className="mb-12 text-sm leading-relaxed text-white/60">Guides and stories about the games.</p>
            <PostList posts={posts.slice(0, 3)} lang="en" className="sm:grid-cols-1" />
            <Link href="/journal" className="mt-10 inline-block text-sm text-white/80 underline underline-offset-4 hover:text-white">
                All posts
            </Link>
        </section>
    );
}
