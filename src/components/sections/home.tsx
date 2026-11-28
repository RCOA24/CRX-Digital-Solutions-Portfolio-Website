import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectList } from "@/components/portfolio/project-list";
import { Approach, ContactCTA, ServiceList } from "./editorial";
import { Reveal } from "@/components/motion/reveal";
export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Design, development & digital growth</p>
          <h1>
            <span>Create.</span> <span>Refine.</span> <span>eXpand.</span>
          </h1>
          <p className="hero-intro">
            We build websites, software and campaigns around the way your
            business works.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 items-center">
            <Button asChild tone="light">
              <Link href="/work/">Explore our work</Link>
            </Button>
            <Link className="text-link" href="/contact/">
              Discuss your project
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <picture>
            <source
              media="(max-width: 800px)"
              srcSet="/images/studio-small.webp"
            />
            <Image
              src="/images/studio.webp"
              alt="Brand illustration of three collaborators reviewing work on a laptop"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </picture>
        </div>
      </section>
      <section className="shell band">
        <div className="section-heading">
          <h2>Selected work</h2>
          <Link className="text-link" href="/work/">
            View all work
          </Link>
        </div>
        <Reveal>
          <ProjectList />
        </Reveal>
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
