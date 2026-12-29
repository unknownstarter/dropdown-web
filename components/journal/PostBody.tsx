import Image from "next/image";
import type { Block } from "@/lib/post";
import { cn } from "@/lib/utils";
import Inline from "./Inline";
import Strips, { Swatch } from "./Strips";

// Pictures are saved at the size they are shown, so they go out as they are.
function Picture({ src, width, height, alt, className }: { src: string; width: number; height: number; alt: string; className?: string }) {
    return <Image src={src} width={width} height={height} alt={alt} unoptimized className={cn("h-auto w-full rounded-xl", className)} />;
}

function BlockView({ block }: { block: Block }) {
    switch (block.type) {
        case "h2":
            return <h2 className="mb-4 mt-14 text-[22px] font-semibold leading-snug tracking-tight text-white">{block.text}</h2>;
        case "h3":
            return (
                <h3 className="mb-3 mt-10 flex items-center gap-2.5 text-[17px] font-semibold text-white">
                    {block.kind && <Swatch kind={block.kind} />}
                    {block.text}
                </h3>
            );
        case "p":
            return <p className="mb-5"><Inline text={block.text} /></p>;
        case "list":
            return (
                <ul className="mb-5 list-disc space-y-2 pl-5 marker:text-white/30">
                    {block.items.map((item) => <li key={item}><Inline text={item} /></li>)}
                </ul>
            );
        case "table":
            return (
                <div className="my-6 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm leading-snug">
                        <thead>
                            <tr className="border-b border-white/20 text-[13px] text-white/50">
                                {block.head.map((cell) => <th key={cell} scope="col" className="py-2 pr-4 font-normal last:pr-0">{cell}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {block.rows.map((row) => (
                                <tr key={row[0]} className="border-b border-white/10 align-top">
                                    {row.map((cell, i) =>
                                        i === 0 ? (
                                            <th key={i} scope="row" className="py-3 pr-4 font-medium text-white"><Inline text={cell} /></th>
                                        ) : (
                                            <td key={i} className="py-3 pr-4 tabular-nums last:pr-0"><Inline text={cell} /></td>
                                        ),
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case "figure":
            return (
                <figure className="my-8">
                    <div className="flex gap-2">
                        {/* Pictures side by side share the row by their own proportions, so they end up equally tall. */}
                        {block.images.map((image) => (
                            <div key={image.src} style={{ flex: `${image.width / image.height} 1 0%` }}>
                                <Picture {...image} />
                            </div>
                        ))}
                    </div>
                    {block.caption && <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50"><Inline text={block.caption} /></figcaption>}
                </figure>
            );
        case "strips":
            return <Strips {...block} />;
    }
}

export default function PostBody({ blocks }: { blocks: Block[] }) {
    return (
        <div className="text-base leading-[1.75] text-white/75">
            {blocks.map((block, i) => <BlockView key={i} block={block} />)}
        </div>
    );
}
