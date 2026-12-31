import Image from "next/image";
import Link from "next/link";
import Strips from "@/components/journal/Strips";
import type { PostImage } from "@/lib/post";
import { childrenOf, headingsOf, plain, wikiPath, type WikiPage } from "@/lib/wiki";
import type { WikiBlock } from "@/lib/wiki-page";
import { cn } from "@/lib/utils";
import WikiInline from "./WikiInline";

// Pictures are saved at the size they are shown, so they go out as they are.
export function Picture({ src, width, height, alt, className }: PostImage & { className?: string }) {
    return <Image src={src} width={width} height={height} alt={alt} unoptimized className={cn("h-auto w-full rounded-xl", className)} />;
}

const H2 = "mb-4 mt-12 scroll-mt-24 text-[23px] font-semibold leading-snug tracking-tight";
const H3 = "mb-3 mt-9 scroll-mt-24 text-[19px] font-semibold leading-snug";

function Cards({ page }: { page: WikiPage }) {
    return (
        <ul className="my-6 grid gap-3 sm:grid-cols-2">
            {childrenOf(page).map((child) => (
                <li key={child.path}>
                    <Link href={wikiPath(child.wiki, child.path)} className="flex h-full flex-col rounded-xl border border-wiki-rule p-4 transition-colors hover:border-wiki-act">
                        {child.thumb && <Picture {...child.thumb} className="mb-3 rounded-lg" />}
                        <span className="font-semibold text-wiki-act">{child.title}</span>
                        <span className="mt-1 leading-relaxed text-wiki-sub">{plain(child.summary)}</span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

/** `ids` are the ids of the page's own headings, in order. Headings inside a fold get none and stay out of the page's outline. */
function Blocks({ page, blocks, ids }: { page: WikiPage; blocks: WikiBlock[]; ids?: string[] }) {
    const wiki = page.wiki;
    let heading = 0;
    return blocks.map((block, i) => {
        switch (block.type) {
            case "h2":
                return <h2 key={i} id={ids?.[heading++]} className={H2}><WikiInline wiki={wiki} text={block.text} /></h2>;
            case "h3":
                return <h3 key={i} id={ids?.[heading++]} className={H3}><WikiInline wiki={wiki} text={block.text} /></h3>;
            case "p":
                return <p key={i} className="mb-5"><WikiInline wiki={wiki} text={block.text} /></p>;
            case "list":
                return (
                    <ul key={i} className="mb-5 list-disc space-y-2 pl-5 marker:text-wiki-sub">
                        {block.items.map((item) => <li key={item}><WikiInline wiki={wiki} text={item} /></li>)}
                    </ul>
                );
            case "table":
                return (
                    <div key={i} className="my-6 overflow-x-auto">
                        <table className="w-full border-collapse text-left leading-snug">
                            <thead>
                                <tr className="border-b-2 border-wiki-rule text-wiki-sub">
                                    {block.head.map((cell) => <th key={cell} scope="col" className="py-2 pr-4 font-normal last:pr-0">{cell}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {block.rows.map((row) => (
                                    <tr key={row[0]} className="border-b border-wiki-rule align-top">
                                        {row.map((cell, j) =>
                                            j === 0 ? (
                                                <th key={j} scope="row" className="py-3 pr-4 font-semibold"><WikiInline wiki={wiki} text={cell} /></th>
                                            ) : (
                                                <td key={j} className="py-3 pr-4 tabular-nums last:pr-0"><WikiInline wiki={wiki} text={cell} /></td>
                                            ),
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case "figure":
                return (
                    <figure key={i} className="my-8 clear-both">
                        <div className="flex gap-2">
                            {/* Pictures side by side share the row by their own proportions, so they end up equally tall. */}
                            {block.images.map((image) => (
                                <div key={image.src} style={{ flex: `${image.width / image.height} 1 0%` }}>
                                    <Picture {...image} />
                                </div>
                            ))}
                        </div>
                        {block.caption && <figcaption className="mt-3 leading-relaxed text-wiki-sub"><WikiInline wiki={wiki} text={block.caption} /></figcaption>}
                    </figure>
                );
            case "strips":
                // The strip colors were chosen for the dark pages, so the strips keep a dark panel of their own.
                return <div key={i} className="my-8 clear-both rounded-xl bg-[#121212] px-5 py-1 text-white"><Strips {...block} /></div>;
            case "lines":
                return (
                    <div key={i} className="my-6 space-y-3 border-l-4 border-wiki-rule pl-4">
                        {block.items.map((item, j) =>
                            item.who ? (
                                <p key={j}><strong className="mr-2 font-semibold">{item.who}</strong><WikiInline wiki={wiki} text={item.text} /></p>
                            ) : (
                                <p key={j} className="text-wiki-sub"><WikiInline wiki={wiki} text={item.text} /></p>
                            ),
                        )}
                    </div>
                );
            case "note":
                return (
                    <p key={i} role="note" className="my-6 rounded-xl border border-wiki-act border-l-8 px-4 py-3">
                        <WikiInline wiki={wiki} text={block.text} />
                    </p>
                );
            case "fold":
                return (
                    <details key={i} className="my-6 rounded-xl border border-wiki-rule">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 font-semibold text-wiki-act [&::-webkit-details-marker]:hidden">
                            {block.label}
                            <span aria-hidden className="shrink-0 font-normal text-wiki-sub [[open]>summary>&]:hidden">열기</span>
                            <span aria-hidden className="hidden shrink-0 font-normal text-wiki-sub [[open]>summary>&]:inline">닫기</span>
                        </summary>
                        {/* Folded text holds answers, so search engines are asked not to quote it. */}
                        <div data-nosnippet className="border-t border-wiki-rule px-4 pt-5 [&>h2:first-child]:mt-0 [&>h3:first-child]:mt-0">
                            <Blocks page={page} blocks={block.body} />
                        </div>
                    </details>
                );
            case "papers":
                return (
                    <ol key={i} className="mb-5 list-decimal space-y-3 pl-6 marker:text-wiki-sub">
                        {block.items.map((item) => (
                            <li key={item.pmid}>
                                <WikiInline wiki={wiki} text={item.text} />{" "}
                                <span className="text-wiki-sub">{item.journal}, {item.year}.</span>{" "}
                                <a href={`https://pubmed.ncbi.nlm.nih.gov/${item.pmid}/`} rel="noopener" className="whitespace-nowrap text-wiki-act underline decoration-wiki-act/40 underline-offset-4 hover:decoration-wiki-act">
                                    PubMed {item.pmid}
                                </a>
                            </li>
                        ))}
                    </ol>
                );
            case "children":
                return <Cards key={i} page={page} />;
        }
    });
}

export default function WikiBody({ page }: { page: WikiPage }) {
    return (
        <div className="text-[17px] leading-[1.8]">
            <Blocks page={page} blocks={page.body} ids={headingsOf(page.body).map((heading) => heading.id)} />
        </div>
    );
}
