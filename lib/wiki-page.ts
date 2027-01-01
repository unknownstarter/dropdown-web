// The shape of one page file in wiki/<wiki>/. See README.md ("Wiki") for the rules.
import type { Block, PostImage } from "./post";

export type WikiBlock =
    | Block
    /** Dialogue. A line without `who` is narration. */
    | { type: "lines"; items: { who?: string; text: string }[] }
    /** A notice box that stands out. */
    | { type: "note"; text: string }
    /** Text that stays shut until pressed. For answers and backstory. */
    | { type: "fold"; label: string; body: WikiBlock[] }
    /** Papers. `pmid` links to https://pubmed.ncbi.nlm.nih.gov/<pmid>/. */
    | { type: "papers"; items: { text: string; journal: string; year: string; pmid: string }[] }
    /** The pages right under this one, as cards. */
    | { type: "children" };

export type WikiFile = {
    /** Position within its branch. Lowest first. */
    order: number;
    title: string;
    /** Title for search engines and sharing, when `title` alone says too little. */
    seoTitle?: string;
    /** Short name for the contents list. Falls back to `title`. */
    nav?: string;
    /** One or two sentences for cards, search results and sharing. No answers here. */
    summary: string;
    /** Picture for cards and sharing. Kept in public/wiki/. */
    thumb?: PostImage;
    /** The fact box above the text. */
    info?: { image?: PostImage; rows: { label: string; text: string }[] };
    body: WikiBlock[];
    /** A page with medical content. Left out of the public build unless its wiki is in MEDICAL_PUBLIC (lib/wiki.ts). */
    medical?: boolean;
    /** Every h3 is a question and the paragraphs under it are the answer. Adds FAQPage data. */
    faq?: boolean;
    /** Only on a wiki's first page: the game the wiki is about, as schema.org VideoGame data. */
    game?: { name: string; alternateName: string[]; description: string; genre: string[]; platforms: string[]; languages: string[] };
    /** The day it went up, YYYY-MM-DD. */
    published: string;
    /** The day it was last changed, YYYY-MM-DD. */
    updated: string;
};
