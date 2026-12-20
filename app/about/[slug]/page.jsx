import { notFound } from "next/navigation";
import EditorialInfoTemplate from "@/components/templates/EditorialInfoTemplate";
import { INFO_PAGES } from "@/data/pages";

export const instant = false;

const ABOUT_SLUGS = ["vision-and-mission", "tourism-policy", "guidelines"];

export function generateStaticParams() {
  return ABOUT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  if (!page || !ABOUT_SLUGS.includes(slug)) {
    return { title: "Page Not Found" };
  }
  return {
    title: page.title,
    description: page.subtitle,
  };
}

export default async function AboutSubPage({ params }) {
  const { slug } = await params;
  if (!ABOUT_SLUGS.includes(slug)) notFound();

  const page = INFO_PAGES[slug];
  if (!page) notFound();

  return (
    <EditorialInfoTemplate
      page={page}
      breadcrumbs={[
        { label: "About", href: "/about" },
        { label: page.title },
      ]}
      activeHref={`/about/${slug}`}
    />
  );
}
