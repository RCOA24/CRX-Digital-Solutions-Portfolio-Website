import { Intro } from "@/components/sections/editorial";
import { Inquiry } from "@/components/ui/inquiry";
import { meta } from "@/config/site";
export const metadata = meta(
  "Contact",
  "Discuss your website, software or marketing project with CRX Digital Solutions.",
  "/contact/",
);
export default function Contact() {
  return (
    <>
      <Intro label="Contact" title="Discuss your project.">
        Tell us what you’re working on, who it’s for and where you could use a
        hand.
      </Intro>
      <section className="bg-paper">
        <div className="shell band split">
          <div>
            <h2>Project inquiry</h2>
            <p className="mt-4">
              You can leave the budget open while we work out the scope
              together.
            </p>
          </div>
          <Inquiry />
        </div>
      </section>
    </>
  );
}
