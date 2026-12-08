import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import { Approach, ContactCTA, ServiceList } from "./editorial";
export function HomePage() {
  return (
    <>
      <section className="featured-project" aria-labelledby="home-title">
        <div className="shell featured-copy">
          <p className="eyebrow">CRX Digital Solutions</p>
          <h1 id="home-title">Create. Refine. eXpand.</h1>
          <p>Websites, software and digital marketing built around your business.</p>
          <Link className="featured-link" href="/work/">Explore our work</Link>
        </div>
      </section>
      <section aria-labelledby="home-work-heading">
        <div className="work-heading"><div className="shell work-heading-inner">
          <h2 id="home-work-heading">Selected work</h2>
          <Link className="text-link" href="/work/">View all work</Link>
        </div></div>
        <div className="work-gallery">
          {projects.map((project) => <Link className="work-tile" href={`/work/${project.slug}/`} key={project.slug}>
            <picture>{project.thumbnail && <source media="(max-width: 900px)" srcSet={project.thumbnail} />}
              <Image src={project.image} alt="" width={1440} height={900} sizes="(max-width: 700px) 100vw, 50vw" />
            </picture>
            <span className="work-tile-caption"><span className="work-tile-title">{project.title}</span><span>{project.category}</span></span>
          </Link>)}
        </div>
      </section>
      <section className="bg-paper">
        <div className="shell band">
          <div className="section-heading">
            <h2>What we do</h2>
            <Link href="/services/" className="text-link">
              Explore our services
            </Link>
          </div>
          <ServiceList />
        </div>
      </section>
      <Approach />
      <section className="shell band intro">
        <p className="eyebrow text-blue">About CRX</p>
        <h2>One partner for connected work.</h2>
        <p className="lead">
          CRX Digital Solutions brings design, software and marketing together
          so each part of your digital presence supports the next.
        </p>
        <Link className="text-link" href="/about/">
          Meet the practice
        </Link>
      </section>
      <ContactCTA />
    </>
  );
}
