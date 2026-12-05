import EditorialInfoTemplate from "@/components/templates/EditorialInfoTemplate";
import { INFO_PAGES } from "@/data/pages";

export const metadata = {
  title: "About Us",
  description: INFO_PAGES.about.subtitle,
};

export default function AboutPage() {
  return (
    <EditorialInfoTemplate
      page={INFO_PAGES.about}
      breadcrumbs={[{ label: "About Us" }]}
      activeHref="/about"
    />
  );
}
