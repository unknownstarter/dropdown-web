import type { Metadata } from "next";
import JournalIndex, { INDEX_TEXT } from "@/components/journal/JournalIndex";
import { journalLanguages, journalUrl } from "@/lib/journal";

export const metadata: Metadata = {
    title: `${INDEX_TEXT.ko.title} | Dropdown`,
    description: INDEX_TEXT.ko.intro,
    alternates: { canonical: journalUrl("ko"), languages: journalLanguages() },
};

export default function KoreanJournalPage() {
    return <JournalIndex lang="ko" />;
}
