import { wikiLlms, wikiNames } from "@/lib/wiki";

// Every page of a wiki on one line, for AI assistants.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return wikiNames.map((wiki) => ({ wiki }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ wiki: string }> }) {
    return new Response(wikiLlms((await params).wiki, false), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
