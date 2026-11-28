import Image from "next/image";
import { Intro, ContactCTA, Approach } from "@/components/sections/editorial";
import { meta } from "@/config/site";
export const metadata = meta(
  "About CRX",
  "Learn how CRX connects creative decisions with practical software and marketing work.",
  "/about/",
);
export default function About() {
  return (
    <>
      <Intro label="About CRX" title="Built with purpose.">
        CRX Digital Solutions is a creative and technical partner for businesses
        building or improving their digital presence.
      </Intro>
      <section className="shell split pb-16 items-center">
        <Image
          src="/images/studio.webp"
          width={960}
          height={640}
          alt="Illustrative design process in a studio"
        />
        <div>
          <h2>One shared brief.</h2>
          <p className="lead mt-5">
            A website, an internal tool and a campaign often start with the same
            question. What does your customer or team need to do next?
          </p>
          <p className="mt-5">
            We start there, listen to the people involved and make design and
            technical decisions against that shared goal.
          </p>
        </div>
      </section>
      <Approach />
      <ContactCTA />
    </>
  );
}
