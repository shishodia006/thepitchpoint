import LegacyPage from "@/components/LegacyPage";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.about.title,
  description: pageContent.about.description
};

export default function AboutPage() {
  return <LegacyPage html={pageContent.about.html} slug={pageContent.about.slug} />;
}
