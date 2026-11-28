import { Button } from "@/components/ui/button";
import Link from "next/link";
import { approach, services } from "@/content/projects";
export function ContactCTA() {
  return (
    <aside className="bg-blue text-white">
      <div className="shell band flex flex-wrap items-end justify-between gap-8">
        <h2>
          What are you
          <br />
          working on?
        </h2>
        <Button asChild tone="light">
          <Link href="/contact/">Discuss your project</Link>
        </Button>
      </div>
    </aside>
  );
}
export function ServiceList({ full = false }: { full?: boolean }) {
  return (
    <div>
      {services.map((s) => (
        <div className="service-row" key={s.title}>
          <h3>{s.title}</h3>
          <p>
            {s.body}
            {full ? " " + s.detail : ""}
          </p>
        </div>
      ))}
    </div>
  );
}
export function Approach() {
  return (
    <section className="bg-ink text-white">
      <div className="shell band">
        <h2 className="mb-10">Our approach</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {approach.map(([title, body]) => (
            <div className="border-t border-slate pt-6" key={title}>
              <h3 className="mb-4">{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="shell band intro">
      <p className="eyebrow text-blue">{label}</p>
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </div>
  );
}
