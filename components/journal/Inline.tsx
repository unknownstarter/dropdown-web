import Link from "next/link";

const PATTERN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/;
const LINK = "text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white";

/** Turns [label](address) and **words** inside a post's text into links and bold. */
export default function Inline({ text }: { text: string }) {
    return text.split(PATTERN).map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
            const [, label, href] = link;
            // Game pages are another site behind a rewrite, so the router must not try to load them itself.
            return href.startsWith("http") || href.startsWith("/game/") ? (
                <a key={i} href={href} className={LINK}>{label}</a>
            ) : (
                <Link key={i} href={href} className={LINK}>{label}</Link>
            );
        }
        return part.startsWith("**") ? <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong> : part;
    });
}
