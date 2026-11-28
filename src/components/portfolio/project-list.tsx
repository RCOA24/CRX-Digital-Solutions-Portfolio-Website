import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content/projects";
export function ProjectList() {
  return (
    <div className="project-grid">
      {projects.map((p) => (
        <Link
          href={"/work/" + p.slug + "/"}
          className={"project group " + p.slug}
          key={p.slug}
        >
          <div className="project-preview">
            <picture>
              {p.thumbnail && (
                <source media="(max-width: 900px)" srcSet={p.thumbnail} />
              )}
              <Image
                src={p.image}
                alt={p.title + " website preview"}
                width={1280}
                height={800}
                className="transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
              />
            </picture>
          </div>
          <div className="flex flex-wrap justify-between items-baseline gap-2 pt-5">
            <h3>{p.title}</h3>
            <span className="text-sm">{p.category}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
