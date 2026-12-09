import PageHero from "@/components/ui/PageHero";
import EventsDirectoryClient from "@/components/filters/EventsDirectoryClient";

export default function EventsTemplate({ events = [] }) {
  return (
    <div>
      <PageHero
        eyebrow="Media & Cultural Calendar"
        title="Events & Festivals of Odisha"
        subtitle="Explore annual sacred chariot festivals, classical Odissi stages, winter Eco Retreats, and maritime craft fairs."
        image="/images/rath-festival.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/events" },
          { label: "Events & Festivals" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <EventsDirectoryClient events={events} />
        </div>
      </section>
    </div>
  );
}
