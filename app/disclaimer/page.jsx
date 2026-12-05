import EditorialInfoTemplate from "@/components/templates/EditorialInfoTemplate";
import { INFO_PAGES } from "@/data/pages";

export const metadata = {
  title: "Disclaimer",
  description: INFO_PAGES.disclaimer.subtitle,
};

export default function DisclaimerPage() {
  return (
    <EditorialInfoTemplate
      page={INFO_PAGES.disclaimer}
      breadcrumbs={[
        { label: "About", href: "/about" },
        { label: "Disclaimer" },
      ]}
      activeHref="/disclaimer"
    />
  );
}
