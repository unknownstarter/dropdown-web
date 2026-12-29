import type { Metadata } from "next";
import JournalIndex, { INDEX_TEXT } from "@/components/journal/JournalIndex";
import { journalLanguages, journalUrl } from "@/lib/journal";

export const metadata: Metadata = {
    title: `${INDEX_TEXT.en.title} | Dropdown`,
    description: INDEX_TEXT.en.intro,
    alternates: { canonical: journalUrl("en"), languages: journalLanguages() },
};

export default function JournalPage() {
    return <JournalIndex lang="en" />;
}
