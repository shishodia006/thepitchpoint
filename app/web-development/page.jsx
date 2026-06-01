import LegacyPage from "@/components/LegacyPage";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.webDevelopment.title,
  description: pageContent.webDevelopment.description
};

export default function WebDevelopmentPage() {
  return (
    <LegacyPage
      html={pageContent.webDevelopment.html}
      slug={pageContent.webDevelopment.slug}
    />
  );
}
