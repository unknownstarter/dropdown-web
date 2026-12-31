import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { childrenOf, navName, wikiPath, type WikiPage } from "@/lib/wiki";
import { cn } from "@/lib/utils";

const ROW = "flex min-h-11 items-center rounded-lg px-3 py-2 leading-snug transition-colors hover:bg-wiki-page aria-[current=page]:font-semibold aria-[current=page]:text-wiki-act";

function Branch({ page, current }: { page: WikiPage; current: string }) {
    const pages = childrenOf(page);
    const link = (
        <Link href={wikiPath(page.wiki, page.path)} aria-current={page.path === current ? "page" : undefined} className={cn(ROW, pages.length > 0 && "pr-11")}>
            {navName(page)}
        </Link>
    );
    if (pages.length === 0) return <li>{link}</li>;
    // The branch that holds the page being read starts open. The arrow opens and shuts it without any script.
    const open = page.path === current || current.startsWith(`${page.path}/`);
    return (
        <li className="relative">
            {link}
            <details open={open}>
                <summary
                    aria-label={`${navName(page)} 하위 문서 펼치기`}
                    className="absolute right-0 top-0 flex size-11 cursor-pointer list-none items-center justify-center rounded-lg text-wiki-sub hover:bg-wiki-page [&::-webkit-details-marker]:hidden"
                >
                    {/* Turned by its own <details> only: branches nest, so a shared "group" would turn every arrow inside an open branch. */}
                    <ChevronRight aria-hidden className="size-4 transition-transform [[open]>summary>&]:rotate-90" />
                </summary>
                <ul className="ml-3 border-l border-wiki-rule pl-2">
                    {pages.map((child) => <Branch key={child.path} page={child} current={current} />)}
                </ul>
            </details>
        </li>
    );
}

/** The contents list of a wiki: its first page, then every branch under it. */
export default function WikiNav({ root, current, label }: { root: WikiPage; current: string; label: string }) {
    return (
        <nav aria-label={label}>
            <ul>
                <li>
                    <Link href={wikiPath(root.wiki)} aria-current={current === "" ? "page" : undefined} className={ROW}>
                        {navName(root)}
                    </Link>
                </li>
                {childrenOf(root).map((page) => <Branch key={page.path} page={page} current={current} />)}
            </ul>
        </nav>
    );
}
