import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SITE } from "@/lib/games";
import { findPage, headingsOf, MEDICAL_REVIEWER, navName, pagesInOrder, plain, trailOf, wikiPath, wikiUrl, type WikiPage } from "@/lib/wiki";
import { cn } from "@/lib/utils";
import WikiBody, { Picture } from "./WikiBody";
import WikiInline from "./WikiInline";
import WikiNav from "./WikiNav";
import WikiSearch from "./WikiSearch";

const BOARD = "border-wiki-rule bg-wiki-board";
const SIDE_TITLE = "mb-2 px-3 font-semibold";

function day(date: string): string {
    return new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

/**
 * One page of a wiki, with everything around it: the bar on top, the contents list, the trail, the page's own outline,
 * previous and next. All text sits on white boards, where the muted and accent colors keep a 4.5:1 contrast.
 */
export default function WikiPageView({ page }: { page: WikiPage }) {
    const { wiki } = page;
    const root = findPage(wiki, "")!;
    const trail = trailOf(page);
    const headings = headingsOf(page.body);
    const order = pagesInOrder(wiki);
    const at = order.findIndex((other) => other.path === page.path);
    const previous = order[at - 1];
    const next = order[at + 1];
    const medical = trail.some((step) => step.medical);
    const reviewer = MEDICAL_REVIEWER[wiki];
    const picture = page.thumb ?? page.info?.image;

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: trail.map((step, i) => ({ "@type": "ListItem", position: i + 1, name: navName(step), item: wikiUrl(wiki, step.path) })),
        },
        {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: page.title,
            description: plain(page.summary),
            ...(picture ? { image: SITE + picture.src } : {}),
            dateModified: page.updated,
            inLanguage: "ko",
            mainEntityOfPage: wikiUrl(wiki, page.path),
            author: { "@type": "Organization", name: "Dropdown", url: SITE },
            publisher: { "@type": "Organization", name: "Dropdown", url: SITE, logo: `${SITE}/logo.png` },
        },
    ];

    return (
        <div data-wiki={wiki} lang="ko" className="min-h-screen break-keep bg-wiki-page text-base text-wiki-text">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

            <header className={cn("z-20 border-b lg:sticky lg:top-0", BOARD)}>
                <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-4 px-4 sm:flex-nowrap lg:px-6">
                    <Link href={wikiPath(wiki)} className="flex min-h-14 items-center text-lg font-semibold">
                        {root.title}
                    </Link>
                    <Link href="/" className="ml-auto flex min-h-11 items-center text-wiki-sub hover:text-wiki-text sm:order-last sm:ml-0">
                        Dropdown
                    </Link>
                    <WikiSearch wiki={wiki} className="mb-3 w-full sm:mb-0 sm:ml-auto sm:w-72" />
                </div>
            </header>

            {/* Phones: the contents list opens from a button. It is a plain <details>, so it works without script. */}
            <details className={cn("border-b lg:hidden", BOARD)}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold [&::-webkit-details-marker]:hidden">
                    목차
                    <ChevronDown aria-hidden className="size-5 text-wiki-sub transition-transform [[open]>summary>&]:rotate-180" />
                </summary>
                <div className="border-t border-wiki-rule p-2">
                    <WikiNav root={root} current={page.path} label="목차" />
                </div>
            </details>

            <div className="mx-auto grid max-w-[1280px] lg:grid-cols-[272px_minmax(0,1fr)] lg:gap-6 lg:px-6 lg:py-6 xl:grid-cols-[272px_minmax(0,1fr)_224px]">
                <aside className="hidden lg:block">
                    <div className={cn("sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border p-2", BOARD)}>
                        <WikiNav root={root} current={page.path} label="목차" />
                    </div>
                </aside>

                <main className={cn("min-w-0 px-5 pb-12 pt-6 sm:px-8 lg:rounded-2xl lg:border lg:pt-8", BOARD)}>
                    <div className="mx-auto max-w-[680px]">
                        {trail.length > 1 && (
                            <nav aria-label="현재 위치" className="mb-5">
                                <ol className="flex flex-wrap items-center gap-x-1 text-wiki-sub">
                                    {trail.map((step, i) => (
                                        <li key={step.path} className="flex items-center gap-x-1">
                                            {i > 0 && <ChevronRight aria-hidden className="size-4 shrink-0" />}
                                            {i < trail.length - 1 ? (
                                                <Link href={wikiPath(wiki, step.path)} className="flex min-h-11 items-center underline decoration-wiki-rule underline-offset-4 hover:text-wiki-act">
                                                    {navName(step)}
                                                </Link>
                                            ) : (
                                                <span aria-current="page" className="flex min-h-11 items-center text-wiki-text">{navName(step)}</span>
                                            )}
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        )}

                        <article>
                            <header className="mb-8">
                                <h1 className="mb-3 text-balance text-[30px] font-semibold leading-tight tracking-tight sm:text-[34px]">{page.title}</h1>
                                <p className="text-pretty text-lg leading-relaxed text-wiki-sub"><WikiInline wiki={wiki} text={page.summary} /></p>
                            </header>

                            {page.info && (
                                <aside aria-label={`${page.title} 정보`} className="mb-8 overflow-hidden rounded-xl border border-wiki-rule sm:float-right sm:mb-6 sm:ml-6 sm:w-64">
                                    {page.info.image && <Picture {...page.info.image} className="rounded-none" />}
                                    <dl className="divide-y divide-wiki-rule leading-snug">
                                        {page.info.rows.map((row) => (
                                            <div key={row.label} className="flex gap-3 px-4 py-2.5">
                                                <dt className="w-[76px] shrink-0 text-wiki-sub">{row.label}</dt>
                                                <dd><WikiInline wiki={wiki} text={row.text} /></dd>
                                            </div>
                                        ))}
                                    </dl>
                                </aside>
                            )}

                            <WikiBody page={page} />

                            <footer className="clear-both mt-12 space-y-4 text-wiki-sub">
                                {medical && (
                                    <p role="note" className="rounded-xl border border-wiki-rule border-l-8 border-l-wiki-bad px-4 py-3 text-wiki-text">
                                        게임 내용이며 의료 조언이 아닙니다. 아프면 병원에 가세요
                                        {reviewer && <span className="mt-1 block text-wiki-sub">의학 감수: {reviewer}</span>}
                                    </p>
                                )}
                                <p>마지막 수정일 <time dateTime={page.updated}>{day(page.updated)}</time></p>
                            </footer>
                        </article>

                        {(previous || next) && (
                            <nav aria-label="이전 문서와 다음 문서" className="mt-8 grid gap-3 border-t border-wiki-rule pt-6 sm:grid-cols-2">
                                {previous && (
                                    <Link href={wikiPath(wiki, previous.path)} rel="prev" className="flex min-h-11 flex-col rounded-xl border border-wiki-rule px-4 py-3 transition-colors hover:border-wiki-act">
                                        <span className="text-wiki-sub">이전</span>
                                        <span className="font-semibold text-wiki-act">{navName(previous)}</span>
                                    </Link>
                                )}
                                {next && (
                                    <Link href={wikiPath(wiki, next.path)} rel="next" className="flex min-h-11 flex-col rounded-xl border border-wiki-rule px-4 py-3 text-right transition-colors hover:border-wiki-act sm:col-start-2">
                                        <span className="text-wiki-sub">다음</span>
                                        <span className="font-semibold text-wiki-act">{navName(next)}</span>
                                    </Link>
                                )}
                            </nav>
                        )}
                    </div>
                </main>

                <aside className="hidden xl:block">
                    {headings.length > 0 && (
                        <nav aria-label="문서 목차" className={cn("sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border p-2 pt-4", BOARD)}>
                            <p className={SIDE_TITLE}>문서 목차</p>
                            <ul>
                                {headings.map((heading) => (
                                    <li key={heading.id}>
                                        <a href={`#${heading.id}`} className={cn("flex min-h-11 items-center rounded-lg px-3 py-2 leading-snug text-wiki-sub hover:bg-wiki-page hover:text-wiki-text", heading.level === 3 && "pl-6")}>
                                            {heading.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </aside>
            </div>
        </div>
    );
}
