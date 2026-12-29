// The shape of one post file in journal/. See README.md ("Journal") for the rules.

export type PostLang = "en" | "ko";

/** A picture in public/journal/. Width and height are the file's own, so the page does not jump while it loads. */
export type PostImage = { src: string; width: number; height: number; alt: string };

/** One colored strip per row: the parts are drawn to scale by `size`, and the note under the strip names them in order. */
export type StripKind = "gap" | "obstacle" | "floor" | "plain";
export type StripRow = { title: string; meta: string; note: string; parts: { kind: StripKind; label: string; size: number }[] };

/** Every text may use [label](address) for a link and **words** for bold. */
export type Block =
    | { type: "h2"; text: string }
    | { type: "h3"; text: string; kind?: StripKind }
    | { type: "p"; text: string }
    | { type: "list"; items: string[] }
    | { type: "table"; head: string[]; rows: string[][] }
    | { type: "figure"; images: PostImage[]; caption?: string }
    | { type: "strips"; legend: { kind: StripKind; label: string }[]; rows: StripRow[] };

export type PostText = { title: string; summary: string; cover: PostImage; body: Block[] };

export type PostFile = {
    /** The day it went up, YYYY-MM-DD. Newest first in every list. */
    date: string;
    /** Breaks ties between posts of the same day. Lowest first. */
    order: number;
    /** The game it is about: a file name in games/ without ".ts". Leave it out for posts about the company. */
    game?: string;
} & Record<PostLang, PostText>;

/** A post file plus its name, which is the file name without ".ts" and the <slug> in /journal/<slug>. */
export type Post = PostFile & { slug: string };
