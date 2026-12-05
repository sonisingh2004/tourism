import EditorialInfoTemplate from "@/components/templates/EditorialInfoTemplate";
import { INFO_PAGES } from "@/data/pages";

export const metadata = {
  title: "Privacy Policy",
  description: INFO_PAGES["privacy-policy"].subtitle,
};

export default function PrivacyPolicyPage() {
  return (
    <EditorialInfoTemplate
      page={INFO_PAGES["privacy-policy"]}
      breadcrumbs={[
        { label: "About", href: "/about" },
        { label: "Privacy Policy" },
      ]}
      activeHref="/privacy-policy"
    />
  );
}
