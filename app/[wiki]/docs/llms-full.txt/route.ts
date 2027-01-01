import { wikiLlms, wikiNames } from "@/lib/wiki";

// The text of a whole wiki in one file, for AI assistants. Folded text (answers) is not in it.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return wikiNames.map((wiki) => ({ wiki }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ wiki: string }> }) {
    return new Response(wikiLlms((await params).wiki, true), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
