import { BookingDemo } from "@/components/BookingDemo";
import { ChatDemo } from "@/components/ChatDemo";
import { ServiceSection } from "@/components/ServiceSection";
import { WebsiteDemo } from "@/components/WebsiteDemo";
import {
  bookingService,
  repliesService,
  servicesHeading,
  webService,
} from "@/content/services";

export function Services() {
  return (
    <div id="servicios">
      <h2 className="sr-only">{servicesHeading}</h2>
      <ServiceSection service={webService} tone="cobalt" layout="bleed">
        <WebsiteDemo />
      </ServiceSection>
      <ServiceSection service={bookingService} tone="cream" layout="demoFirst">
        <BookingDemo />
      </ServiceSection>
      <ServiceSection service={repliesService} tone="night">
        <ChatDemo />
      </ServiceSection>
    </div>
  );
}
