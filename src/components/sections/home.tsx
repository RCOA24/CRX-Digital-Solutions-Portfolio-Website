import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";
import { projects } from "@/content/projects";

const services = [
  ["Web design & development", "Give people a clear route from their first visit to their next step. We shape the content, design the interface and build responsive websites around your visitors.", "Website strategy / UI & UX / Responsive development"],
  ["Software development", "Make the tools your team uses fit the way it works. We map the handoffs, repeated tasks and decisions in a workflow before designing software to support it.", "Custom software / Workflow tools / Digital experiences"],
  ["Social media & digital marketing", "Help the right people discover your business and understand its value. Audience research, focused messaging and campaign decisions connect your brand with the people who matter.", "Social media strategy / Content / Digital campaigns"],
];
const steps = [
  ["CREATE", "Start with purpose.", "A real business need. A clear idea. An experience shaped and built together."],
  ["REFINE", "Care for the details.", "Test how it feels to use. Improve the speed, clarity and confidence of every interaction."],
  ["EXPAND", "Make it go further.", "Connect your work with a wider audience through focused strategy and marketing."],
];
export function HomePage() {
  return <div className="reference-home">
    <section className="ref-hero" aria-labelledby="home-title">
      <p className="ref-kicker"><span /> INDEPENDENT DIGITAL STUDIO</p>
      <h1 id="home-title">Create. Refine.<br /><em>eXpand.</em><Asterisk aria-hidden="true" /></h1>
      <div className="ref-hero-description"><p>Thoughtful design. Purposeful technology.<br />Websites, software and digital marketing<br /> built around your business.</p><a className="ref-button" href="#work">Explore our work <ArrowUpRight size={18} /></a></div>
      <div className="ref-hero-bottom"><span>DESIGN + DEVELOPMENT + MARKETING</span><a href="#work">A little further down <ArrowDown size={15} /></a><span>SCROLL TO EXPLORE — 01</span></div>
    </section>
    <section className="ref-work ref-section" id="work">
      <div className="ref-label"><span>01 / SELECTED WORK</span><span>IDEAS MADE REAL</span></div>
      <div className="ref-heading"><h2>A few things<br /><em>we’ve put into the world.</em></h2><p>Different businesses. Shared ambition.<br />Digital experiences built with purpose.</p></div>
      <div className="ref-projects">{projects.map((project, index) => <Link className="ref-project" href={`/work/${project.slug}/`} key={project.slug}><div className="ref-project-image"><span className="ref-project-number">0{index + 1}</span><Image src={project.image} alt={`${project.title} website design`} width={1440} height={900} sizes="(max-width: 640px) 88vw, 40vw" /><span className="ref-project-arrow"><ArrowUpRight /></span></div><div className="ref-project-meta"><h3>{project.title}</h3><span>{project.category}</span><ArrowUpRight size={21} /></div></Link>)}</div>
    </section>
    <section className="ref-services ref-section" id="services"><div className="ref-label"><span>02 / WHAT WE DO</span><span>CONNECTED BY DESIGN</span></div><div className="ref-services-layout"><div><h2>One studio.<br /><em>A wider perspective.</em></h2><p>Start with the work your business needs most. We bring design, development and marketing together as the project grows.</p><Link className="ref-text-link" href="/services/">Find your next step <ArrowUpRight size={18} /></Link></div><div>{services.map(([title, body, tags], index) => <details className="ref-service" key={title} open={index === 0 ? true : undefined}><summary><span>0{index + 1}</span><h3>{title}</h3><b aria-hidden="true" /></summary><div><p>{body}</p><small>{tags}</small></div></details>)}</div></div></section>
    <section className="ref-studio ref-section" id="studio"><div className="ref-label"><span>03 / THE STUDIO</span><span>SMALL DETAILS. BIG PICTURE.</span></div><div className="ref-statement"><Asterisk aria-hidden="true" /><h2>Not just a website.<br /><em>A connected digital presence.</em></h2><p>CRX Digital Solutions is a creative and technical partner for businesses building or improving their digital presence. We listen to the people involved and make every design and technical decision against one shared goal.</p></div><div className="ref-steps">{steps.map(([label,title,body],index)=><div key={label}><span>0{index+1} — {label}</span><h3>{title}</h3><p>{body}</p></div>)}</div></section>
  </div>;
}
