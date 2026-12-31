import Link from "next/link";
import { resolveLink } from "@/lib/wiki";

const PATTERN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/;
const LINK = "text-wiki-act underline decoration-wiki-act/40 underline-offset-4 transition-colors hover:decoration-wiki-act";

/** Turns [label](address) and **words** in a wiki page's text into links and bold. "docs:<path>" is a page of the same wiki. */
export default function WikiInline({ wiki, text }: { wiki: string; text: string }) {
    return text.split(PATTERN).map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
            const [, label, target] = link;
            const href = resolveLink(wiki, target);
            // A page that is hidden for now leaves only its words.
            if (href === null) return label;
            // Other sites, and game pages behind a rewrite, are not for the router to load.
            return href.startsWith("http") || href.startsWith("/game/") ? (
                <a key={i} href={href} className={LINK}>{label}</a>
            ) : (
                <Link key={i} href={href} className={LINK}>{label}</Link>
            );
        }
        return part.startsWith("**") ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong> : part;
    });
}
