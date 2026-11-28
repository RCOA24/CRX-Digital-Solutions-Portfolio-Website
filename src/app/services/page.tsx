import {
  Intro,
  ContactCTA,
  ServiceList,
} from "@/components/sections/editorial";
import { meta } from "@/config/site";
export const metadata = meta(
  "Services",
  "Web design, software development and digital marketing around your business needs.",
  "/services/",
);
export default function Services() {
  return (
    <>
      <Intro label="Services" title="Connected digital services.">
        Start with the work your business needs most. We bring design,
        development and marketing together as the project grows.
      </Intro>
      <section className="bg-paper">
        <div className="shell band">
          <h2 className="mb-8">Our capabilities</h2>
          <ServiceList full />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
