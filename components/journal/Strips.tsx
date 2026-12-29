import type { Block, StripKind } from "@/lib/post";
import { cn } from "@/lib/utils";

// Three colors that stay apart for color-blind readers on this background. Plain parts are gray.
export const STRIP_COLORS: Record<StripKind, string> = {
    gap: "bg-[#e76624]",
    obstacle: "bg-[#338ced]",
    floor: "bg-[#00a888]",
    plain: "bg-white/20",
};

export function Swatch({ kind }: { kind: StripKind }) {
    return <span aria-hidden className={cn("inline-block size-2.5 shrink-0 rounded-[3px]", STRIP_COLORS[kind])} />;
}

export default function Strips({ legend, rows }: Extract<Block, { type: "strips" }>) {
    const longest = Math.max(...rows.map((row) => row.parts.reduce((sum, part) => sum + part.size, 0)));
    return (
        <div className="my-8">
            <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/60">
                {legend.map(({ kind, label }) => (
                    <li key={kind} className="flex items-center gap-2">
                        <Swatch kind={kind} />
                        {label}
                    </li>
                ))}
            </ul>
            <ol className="space-y-6">
                {rows.map((row) => (
                    <li key={row.title}>
                        <div className="mb-2 flex items-baseline justify-between gap-4">
                            <h3 className="font-medium text-white">{row.title}</h3>
                            <span className="text-[13px] tabular-nums text-white/50">{row.meta}</span>
                        </div>
                        {/* The sentence below names the same parts, so screen readers skip the picture. */}
                        <div aria-hidden className="flex h-3 gap-0.5" style={{ width: `${(row.parts.reduce((sum, part) => sum + part.size, 0) / longest) * 100}%` }}>
                            {row.parts.map((part, i) => (
                                <span key={i} title={part.label} className={cn("rounded-[2px]", STRIP_COLORS[part.kind])} style={{ flexGrow: part.size, flexBasis: 0 }} />
                            ))}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-white/60">{row.note}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}
