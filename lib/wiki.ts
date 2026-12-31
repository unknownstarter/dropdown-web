import type { Metadata } from "next";
import { SITE } from "./games";
import type { WikiBlock, WikiFile } from "./wiki-page";

// Every .ts file under wiki/<wiki>/ is a page, and the folders are the address:
// wiki/divine-resident/people/oneul.ts is /divine-resident/docs/people/oneul, and a folder's index.ts is the folder's own page.
// The bundler collects the folders, so there is no list to keep by hand.
// Import this only from server components and route handlers: it carries the full text of every page.
const files = require.context("../wiki", true, /\.ts$/);

/**
 * Wikis whose pages marked `medical: true` are public. For a wiki not listed here, those pages and everything
 * under them are left out of the contents list, the addresses, search and the sitemap.
 */
export const MEDICAL_PUBLIC = new Set(["divine-resident"]);

/** The doctor who reviewed each wiki's medical pages, shown under them. Leave it empty while nobody has. */
export const MEDICAL_REVIEWER: Record<string, string> = {
    "divine-resident": "",
};

/** WIKI_DRAFT=1 shows every page, public or not. For looking at drafts, never for a public build. */
export const DRAFT = process.env.WIKI_DRAFT === "1";

/** A page file plus where it sits. `path` is "" for the wiki's first page, otherwise like "patients/ch1/kang-taesu". */
export type WikiPage = WikiFile & { wiki: string; path: string; parent: string | null; hidden: boolean };

export type Heading = { id: string; text: string; level: 2 | 3 };

export type SearchEntry = { href: string; title: string; trail: string; summary: string; headings: string[]; text: string };

const MAX_DEPTH = 3;

function load(): Map<string, Map<string, WikiPage>> {
    const wikis = new Map<string, Map<string, WikiPage>>();
    for (const key of new Set(files.keys().filter((key) => key.startsWith("./")))) {
        const [wiki, ...rest] = key.slice(2, -3).split("/");
        if (rest.length === 0) throw new Error(`wiki/${wiki}.ts: pages belong in a folder named after their wiki, like wiki/<wiki>/index.ts`);
        const isIndex = rest.at(-1) === "index";
        const segments = isIndex ? rest.slice(0, -1) : rest;
        if (segments.length > MAX_DEPTH) throw new Error(`wiki/${key.slice(2)}: pages go at most ${MAX_DEPTH} levels deep`);
        const path = segments.join("/");
        const parent = segments.length === 0 ? null : segments.slice(0, -1).join("/");
        const file = (files(key) as { default: WikiFile }).default;
        if (!wikis.has(wiki)) wikis.set(wiki, new Map());
        wikis.get(wiki)!.set(path, { ...file, wiki, path, parent, hidden: false });
    }
    for (const [wiki, pages] of wikis) {
        for (const page of pages.values()) {
            if (page.parent !== null && !pages.has(page.parent)) {
                throw new Error(`wiki/${wiki}/${page.path}.ts: its folder has no index.ts (wiki/${wiki}/${page.parent ? page.parent + "/" : ""}index.ts), so there is no page above it`);
            }
        }
        // A medical page hides itself and everything under it unless its wiki is in MEDICAL_PUBLIC.
        const open = DRAFT || MEDICAL_PUBLIC.has(wiki);
        for (const page of pages.values()) {
            for (let at: WikiPage | undefined = page; at; at = at.parent === null ? undefined : pages.get(at.parent)) {
                if (at.medical && !open) page.hidden = true;
            }
        }
        for (const page of pages.values()) checkLinks(page, pages);
    }
    return wikis;
}

const DOCS_LINK = /\]\(docs:([^)]*)\)/g;

/** Every string a reader can see in a block, folds included. */
function texts(blocks: WikiBlock[], withFolds: boolean): string[] {
    return blocks.flatMap((block): string[] => {
        switch (block.type) {
            case "h2":
            case "h3":
            case "p":
            case "note":
                return [block.text];
            case "list":
                return block.items;
            case "table":
                return [...block.head, ...block.rows.flat()];
            case "figure":
                return block.caption ? [block.caption] : [];
            case "strips":
                return block.rows.flatMap((row) => [row.title, row.note]);
            case "lines":
                return block.items.map((item) => item.text);
            case "papers":
                return block.items.map((item) => item.text);
            case "fold":
                return withFolds ? [block.label, ...texts(block.body, true)] : [];
            case "children":
                return [];
        }
    });
}

/** A link to a page that does not exist stops the build, so a renamed page cannot leave dead links behind. */
function checkLinks(page: WikiPage, pages: Map<string, WikiPage>) {
    const all = [page.summary, ...(page.info?.rows.map((row) => row.text) ?? []), ...texts(page.body, true)];
    for (const text of all) {
        for (const [, target] of text.matchAll(DOCS_LINK)) {
            if (!pages.has(target.split("#")[0])) {
                throw new Error(`wiki/${page.wiki}/${page.path || "index"}.ts links to docs:${target}, but there is no such page in wiki/${page.wiki}/`);
            }
        }
    }
}

const wikis = load();

/** The names of the wikis: the folders in wiki/. */
export const wikiNames: string[] = [...wikis.keys()].sort();

function visible(wiki: string): WikiPage[] {
    return [...(wikis.get(wiki)?.values() ?? [])].filter((page) => !page.hidden);
}

/** A page a reader may see, or undefined when there is none at that path or it is still hidden. */
export function findPage(wiki: string, path: string): WikiPage | undefined {
    const page = wikis.get(wiki)?.get(path);
    return page && !page.hidden ? page : undefined;
}

/** The pages right under a page, in order. */
export function childrenOf(page: WikiPage): WikiPage[] {
    return visible(page.wiki)
        .filter((other) => other.parent === page.path && other.path !== page.path)
        .sort((a, b) => a.order - b.order || a.path.localeCompare(b.path));
}

/** Every visible page of a wiki in reading order: a page, then everything under it. */
export function pagesInOrder(wiki: string): WikiPage[] {
    const root = findPage(wiki, "");
    if (!root) return [];
    const walk = (page: WikiPage): WikiPage[] => [page, ...childrenOf(page).flatMap(walk)];
    return walk(root);
}

/** From the wiki's first page down to this one. */
export function trailOf(page: WikiPage): WikiPage[] {
    const pages = wikis.get(page.wiki)!;
    const trail: WikiPage[] = [];
    for (let at: WikiPage | undefined = page; at; at = at.parent === null ? undefined : pages.get(at.parent)) trail.unshift(at);
    return trail;
}

export function navName(page: WikiPage): string {
    return page.nav ?? page.title;
}

export function wikiPath(wiki: string, path = ""): string {
    return `/${wiki}/docs${path && `/${path}`}`;
}

export function wikiUrl(wiki: string, path = ""): string {
    return SITE + wikiPath(wiki, path);
}

/**
 * Where a link written in a page's text leads. "docs:people/oneul" is a page of the same wiki;
 * null means that page is hidden for now, so only the words are shown.
 */
export function resolveLink(wiki: string, href: string): string | null {
    if (!href.startsWith("docs:")) return href;
    const [path, hash] = href.slice(5).split("#");
    return findPage(wiki, path) ? wikiPath(wiki, path) + (hash ? `#${hash}` : "") : null;
}

/** Text without the [label](address) and **bold** marks. */
export function plain(text: string): string {
    return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

/** The h2 and h3 of a page outside its folds, with the ids the page gives them. */
export function headingsOf(body: WikiBlock[]): Heading[] {
    const seen = new Map<string, number>();
    return body.flatMap((block): Heading[] => {
        if (block.type !== "h2" && block.type !== "h3") return [];
        const base = plain(block.text).trim().replace(/\s+/g, "-");
        const count = (seen.get(base) ?? 0) + 1;
        seen.set(base, count);
        return [{ id: count === 1 ? base : `${base}-${count}`, text: plain(block.text), level: block.type === "h2" ? 2 : 3 }];
    });
}

/** What the search box looks through. Folded text (answers) is left out. */
export function searchIndex(wiki: string): SearchEntry[] {
    return pagesInOrder(wiki).map((page) => ({
        href: wikiPath(wiki, page.path),
        title: page.title,
        trail: trailOf(page).slice(0, -1).map(navName).join(" > "),
        summary: plain(page.summary),
        headings: headingsOf(page.body).map((heading) => heading.text),
        text: texts(page.body.filter((block) => block.type !== "h2" && block.type !== "h3"), false).map(plain).join(" "),
    }));
}

export function wikiMetadata(page: WikiPage): Metadata {
    const root = findPage(page.wiki, "");
    const url = wikiUrl(page.wiki, page.path);
    const title = page.path === "" ? page.title : `${page.title} | ${root?.title ?? page.wiki}`;
    const description = plain(page.summary);
    const picture = page.thumb ?? page.info?.image;
    const images = picture ? [{ url: SITE + picture.src, width: picture.width, height: picture.height, alt: picture.alt }] : undefined;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { type: "article", url, siteName: root?.title ?? "Dropdown", locale: "ko_KR", modifiedTime: page.updated, title, description, images },
        twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
    };
}
