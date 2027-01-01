import type { MetadataRoute } from "next";
import { games, gameUrl, SITE } from "@/lib/games";
import { journalLanguages, journalUrl, posts } from "@/lib/journal";
import type { PostLang } from "@/lib/post";
import { pagesInOrder, wikiNames, wikiUrl } from "@/lib/wiki";

const POST_LANGS: PostLang[] = ["en", "ko"];

// Game pages are served from each game's own site through the /game/<name> rewrites in next.config.ts.
// Their public addresses are listed here, from the langs in each games/<name>.ts, so search engines find them under this domain.
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE, changeFrequency: "monthly", priority: 1 },
        ...games.flatMap((game) => {
            const languages = Object.fromEntries(
                Object.entries(game.langs).map(([lang, path]) => [lang, gameUrl(game, path)]),
            );
            const paths = Object.values(game.langs);
            return paths.map((path) => ({
                url: gameUrl(game, path),
                changeFrequency: "weekly" as const,
                priority: 0.8,
                // A game with one language has nothing to point to as an alternate.
                ...(paths.length > 1 ? { alternates: { languages } } : {}),
            }));
        }),
        { url: `${SITE}/games`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${SITE}/about`, changeFrequency: "yearly", priority: 0.5 },
        ...POST_LANGS.flatMap((lang) => [
            { url: journalUrl(lang), changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: journalLanguages() } },
            ...posts.map((post) => ({
                url: journalUrl(lang, post.slug),
                lastModified: post.date,
                changeFrequency: "yearly" as const,
                priority: 0.6,
                alternates: { languages: journalLanguages(post.slug) },
            })),
        ]),
        // Wiki pages, from the folders in wiki/. Pages still hidden (see lib/wiki.ts) are not listed.
        ...wikiNames.flatMap((wiki) =>
            pagesInOrder(wiki).map((page) => ({
                url: wikiUrl(wiki, page.path),
                lastModified: page.updated,
                changeFrequency: "monthly" as const,
                priority: page.path === "" ? 0.8 : 0.6,
                ...(page.thumb ? { images: [SITE + page.thumb.src] } : {}),
            })),
        ),
        { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
        { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
    ];
}
