import Link from "next/link";
import { cn } from "@/lib/utils";

const LINKS = [
    { href: "/games", label: "Games" },
    { href: "/journal", label: "Journal" },
    { href: "/about", label: "About" },
    { href: "/about#contact", label: "Contact" },
];

/** The same menu on top of every page. `current` is the address of the section the page belongs to. */
export default function SiteNav({ current, className }: { current?: string; className?: string }) {
    return (
        <nav aria-label="Main" className={cn("flex h-14 items-center justify-between gap-4 px-6 text-[13px]", className)}>
            <Link href="/" className="flex h-full items-center font-semibold text-white">
                Dropdown
            </Link>
            <ul className="flex h-full gap-4">
                {LINKS.map(({ href, label }) => (
                    // The narrowest phones have room for three. Contact is also on the About page and in the footer.
                    <li key={href} className={href.includes("#") ? "max-[359px]:hidden" : undefined}>
                        <Link
                            href={href}
                            aria-current={href === current ? "page" : undefined}
                            className="flex h-full items-center text-white/60 transition-colors hover:text-white aria-[current=page]:text-white"
                        >
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
