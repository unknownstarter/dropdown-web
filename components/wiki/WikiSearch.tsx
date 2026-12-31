"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { SearchEntry } from "@/lib/wiki";
import { cn } from "@/lib/utils";

type Hit = SearchEntry & { score: number; excerpt: string };

function find(entries: SearchEntry[], query: string): Hit[] {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return entries
        .flatMap((entry): Hit[] => {
            const title = entry.title.toLowerCase();
            const headings = entry.headings.join(" ").toLowerCase();
            const summary = entry.summary.toLowerCase();
            const text = entry.text.toLowerCase();
            let score = 0;
            for (const word of words) {
                const points = (title.includes(word) ? 8 : 0) + (headings.includes(word) ? 4 : 0) + (summary.includes(word) ? 2 : 0) + (text.includes(word) ? 1 : 0);
                if (points === 0) return [];
                score += points;
            }
            // Show the words around the match when it is only in the text; otherwise the page's own summary says it best.
            const at = summary.includes(words[0]) || title.includes(words[0]) ? -1 : text.indexOf(words[0]);
            const excerpt = at < 0 ? entry.summary : `${at > 30 ? "..." : ""}${entry.text.slice(Math.max(0, at - 30), at + 60)}...`;
            return [{ ...entry, score, excerpt }];
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);
}

/** The search box of a wiki. It fetches the wiki's index the first time it is used and searches it in the browser. */
export default function WikiSearch({ wiki, className }: { wiki: string; className?: string }) {
    const router = useRouter();
    const [entries, setEntries] = useState<SearchEntry[] | null>(null);
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const hits = useMemo(() => (entries ? find(entries, query) : []), [entries, query]);
    const listId = `${wiki}-search-results`;
    const showList = open && query.trim() !== "";

    const load = () => {
        if (entries) return;
        fetch(`/${wiki}/docs/search.json`)
            .then((response) => response.json())
            .then(setEntries)
            .catch(() => setEntries([]));
    };

    const go = (hit: Hit) => {
        setOpen(false);
        setQuery("");
        router.push(hit.href);
    };

    return (
        <div
            role="search"
            className={cn("relative", className)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-wiki-sub" />
            <input
                type="search"
                role="combobox"
                aria-label="위키 검색"
                aria-expanded={showList}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={showList && hits[active] ? `${listId}-${active}` : undefined}
                placeholder="검색"
                autoComplete="off"
                value={query}
                onFocus={() => {
                    load();
                    setOpen(true);
                }}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                    setOpen(true);
                }}
                onKeyDown={(event) => {
                    if (event.key === "ArrowDown" && hits.length > 0) {
                        event.preventDefault();
                        setActive((active + 1) % hits.length);
                    } else if (event.key === "ArrowUp" && hits.length > 0) {
                        event.preventDefault();
                        setActive((active - 1 + hits.length) % hits.length);
                    } else if (event.key === "Enter" && showList && hits[active]) {
                        event.preventDefault();
                        go(hits[active]);
                    } else if (event.key === "Escape") {
                        setOpen(false);
                    }
                }}
                className="h-11 w-full rounded-lg border border-wiki-rule bg-wiki-board pl-9 pr-3 text-base text-wiki-text placeholder:text-wiki-sub focus:border-wiki-act focus:outline-2 focus:outline-offset-1 focus:outline-wiki-act"
            />
            {showList && (
                <ul id={listId} role="listbox" aria-label="검색 결과" className="absolute inset-x-0 top-full z-30 mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-wiki-rule bg-wiki-board p-1 shadow-lg shadow-wiki-text/10 sm:left-auto sm:w-[26rem]">
                    {hits.length === 0 && <li className="px-3 py-3 text-wiki-sub">{entries ? "검색 결과가 없습니다" : "불러오는 중"}</li>}
                    {hits.map((hit, i) => (
                        <li
                            key={hit.href}
                            id={`${listId}-${i}`}
                            role="option"
                            aria-selected={i === active}
                            // Pressing must not take the focus away from the box before the click lands.
                            onMouseDown={(event) => event.preventDefault()}
                            onMouseEnter={() => setActive(i)}
                            onClick={() => go(hit)}
                            className={cn("cursor-pointer rounded-lg px-3 py-2.5", i === active && "bg-wiki-page")}
                        >
                            {hit.trail && <span className="block text-sm text-wiki-sub">{hit.trail}</span>}
                            <span className="block font-semibold">{hit.title}</span>
                            <span className="line-clamp-2 text-wiki-sub">{hit.excerpt}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
