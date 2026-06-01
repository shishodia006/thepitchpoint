import LegacyPage from "@/components/LegacyPage";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.home.title,
  description: pageContent.home.description
};

export default function HomePage() {
  return <LegacyPage html={pageContent.home.html} slug={pageContent.home.slug} />;
}
