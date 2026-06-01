import LegacyPage from "@/components/LegacyPage";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.contact.title,
  description: pageContent.contact.description
};

export default function ContactPage() {
  return <LegacyPage html={pageContent.contact.html} slug={pageContent.contact.slug} />;
}
