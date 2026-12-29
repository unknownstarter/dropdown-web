import type { ReactNode } from "react";
import SiteNav from "./SiteNav";
import Footer from "./sections/Footer";
import { cn } from "@/lib/utils";

/** Menu, one readable column, footer. Every page except the home page uses it. */
export default function PageShell({ current, lang, children }: { current?: string; lang?: string; children: ReactNode }) {
    return (
        <div className="mx-auto max-w-2xl">
            <SiteNav current={current} />
            <main lang={lang} className={cn("px-6 pb-16 pt-8 sm:pt-12", lang === "ko" && "break-keep")}>
                {children}
            </main>
            <Footer />
        </div>
    );
}
