import { Intro, ContactCTA } from "@/components/sections/editorial";
import { ProjectList } from "@/components/portfolio/project-list";
import { meta } from "@/config/site";
export const metadata = meta(
  "Selected work",
  "Explore Blueprint and Dembassy, two different approaches to presenting services online.",
  "/work/",
  "/projects/blueprint.webp",
);
export default function Work() {
  return (
    <>
      <Intro label="Portfolio" title="Selected work.">
        Explore how architecture and professional services take different forms
        on the web.
      </Intro>
      <div className="shell pb-20">
        <ProjectList />
      </div>
      <ContactCTA />
    </>
  );
}
