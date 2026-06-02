import WebDesignDevelopmentPage from "@/components/WebDesignDevelopmentPage";
import { getServiceBySlug } from "@/lib/services";
import { pageContent } from "@/lib/page-content";

export const metadata = {
  title: pageContent.webDevelopment.title,
  description: pageContent.webDevelopment.description
};

export default function WebDevelopmentPage() {
  const service = getServiceBySlug("web-design-development");

  return <WebDesignDevelopmentPage service={service} />;
}
