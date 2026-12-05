import EventsTemplate from "@/components/templates/EventsTemplate";
import { EVENTS } from "@/data/events";

export const metadata = {
  title: "Events & Festivals",
  description:
    "Discover Konark Dance Festival, Eco Retreat Odisha, Puri Ratha Jatra, Toshali Crafts Mela, and Chilika Bird Festival.",
};

export default function EventsPage() {
  return <EventsTemplate events={EVENTS} />;
}
