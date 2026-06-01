import LegacyPage from "@/components/LegacyPage";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.mobileAppDevelopment.title,
  description: pageContent.mobileAppDevelopment.description
};

export default function MobileAppDevelopmentPage() {
  return (
    <LegacyPage
      html={pageContent.mobileAppDevelopment.html}
      slug={pageContent.mobileAppDevelopment.slug}
    />
  );
}
