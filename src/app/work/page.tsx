import { ContactCTA } from "@/components/sections/editorial";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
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
      <section aria-labelledby="work-heading">
        <div className="work-heading">
          <div className="shell work-heading-inner">
            <h1 id="work-heading">Selected work</h1>
            <p>Websites and digital experiences</p>
          </div>
        </div>
        <div className="work-gallery">
          {projects.map((project) => (
            <Link className="work-tile" href={`/work/${project.slug}/`} key={project.slug}>
              <picture>
                {project.thumbnail && <source media="(max-width: 900px)" srcSet={project.thumbnail} />}
                <Image src={project.image} alt="" width={1440} height={900} sizes="(max-width: 700px) 100vw, 50vw" />
              </picture>
              <span className="work-tile-caption">
                <span className="work-tile-title">{project.title}</span>
                <span>{project.category}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
