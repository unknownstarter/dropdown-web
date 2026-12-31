import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WikiPageView from "@/components/wiki/WikiPageView";
import { findPage, pagesInOrder, wikiMetadata, wikiNames } from "@/lib/wiki";

type Props = { params: Promise<{ wiki: string; path?: string[] }> };

// Every page of every wiki in wiki/ is built ahead of time. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return wikiNames.flatMap((wiki) => pagesInOrder(wiki).map((page) => ({ wiki, path: page.path ? page.path.split("/") : [] })));
}

async function pageOf({ params }: Props) {
    const { wiki, path = [] } = await params;
    return findPage(wiki, path.join("/"));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const page = await pageOf(props);
    return page ? wikiMetadata(page) : {};
}

export default async function WikiPage(props: Props) {
    const page = await pageOf(props);
    if (!page) notFound();
    return <WikiPageView page={page} />;
}
