import { searchIndex, wikiNames } from "@/lib/wiki";

// What a wiki's search box looks through, built ahead of time. Folded text (answers) is not in it.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return wikiNames.map((wiki) => ({ wiki }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ wiki: string }> }) {
    return Response.json(searchIndex((await params).wiki));
}
