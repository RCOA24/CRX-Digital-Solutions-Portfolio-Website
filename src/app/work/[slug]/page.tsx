import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { meta } from "@/config/site";
import { Button } from "@/components/ui/button";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return meta(p.title, p.description, "/work/" + p.slug + "/", p.image);
}
export default async function Case(props: Props) {
  const p = await find(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <div className="shell band intro">
        <Link className="text-link" href="/work/">
          All work
        </Link>
        <p className="eyebrow text-blue">{p.category}</p>
        <h1>{p.title}</h1>
        <p className="lead">{p.description}</p>
      </div>
      <div className={"case-preview " + p.slug}>
        <div className="shell">
          <Image
            src={p.image}
            width={1440}
            height={900}
            priority
            alt={p.title + " website homepage"}
            className="w-full h-auto"
          />
        </div>
      </div>
      <article className="shell band split">
        <aside>
          <p className="eyebrow">Project focus</p>
          <ul className="my-5">
            {p.scope.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.client && <p className="mb-4">{p.client}</p>}
          {p.technologies?.join(", ")}
          <Button asChild>
            <a href={p.url}>Visit website</a>
          </Button>
        </aside>
        <div>
          <h2>The design question</h2>
          <p className="lead my-6">{p.challenge}</p>
          <h3>The approach</h3>
          <p className="mt-4">{p.approach}</p>
        </div>
      </article>
      {p.gallery?.map((item) => (
        <figure className="shell pb-12" key={item.src}>
          <Image width={1440} height={900} src={item.src} alt={item.caption} />
          <figcaption className="mt-3">{item.caption}</figcaption>
        </figure>
      ))}
      <aside className="bg-paper">
        <div className="shell band">
          <p className="eyebrow mb-4">Next project</p>
          <h2>
            <Link className="hover:underline" href={"/work/" + next.slug + "/"}>
              {next.title}
            </Link>
          </h2>
        </div>
      </aside>
    </>
  );
}
