import { ClosingBand } from "../components/ClosingBand";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { pageMetadata } from "../lib/metadata";
import { services } from "../data/services";

const title = "Web Design & Automation Services | WiT Web Co.";
const description = "Web design, workflow automation, integrations, and custom tools for small businesses in Greater Philadelphia. Each project is scoped and quoted individually.";

export const metadata = pageMetadata("/services", title, description);

const projectSteps = [
  {
    title: "Scope and quote",
    description: "We talk through your business, your goals, and the sites and tools you already use. Your proposal covers pages, features, who supplies content, revisions, timing, payment milestones, and launch support.",
  },
  {
    title: "Design and build",
    description: "You review the design and try the site, tool, or workflow before it goes live. Your domain and service accounts stay under your control, with access for me to do the work.",
  },
  {
    title: "Launch and handoff",
    description: "I test the project with you before launch. After final payment, you get the source, account access, deployment instructions, and licensing details a future developer would need.",
  },
  {
    title: "After launch",
    description: "Send me a change request whenever you need one. I’ll quote the work before scheduling it. Simple sites have no required monthly WiT maintenance plan. We agree on suitable care for complex sites and automations.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="section-shell page-intro" id="top">
          <p className="eyebrow">Greater Philadelphia</p>
          <h1>Web design &amp; <span>automation.</span></h1>
          <p>I build websites, automate repeatable work, and connect the tools your team already uses. We agree on the scope, timing, and quote before work starts.</p>
        </section>

        <section className="section-shell section-block service-section ruled-top" aria-labelledby="services-title">
          <h2 id="services-title">What I build</h2>
          <div className="service-grid">
            {services.map(({ id, name, description }) => (
              <article key={id} id={id}>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <aside className="service-note" aria-labelledby="recruiting-example">
            <p className="eyebrow">In progress</p>
            <h3 id="recruiting-example">Recruiting workflow automation</h3>
            <p>I’m currently building automations for a recruiting business. Other teams can use the same approach for repetitive work like moving intake details between tools, routing follow-ups, and tracking what needs attention.</p>
          </aside>
        </section>

        <section className="ownership-band" id="ownership-details" aria-labelledby="ownership-details-title">
          <div className="section-shell split-section">
            <div>
              <h2 id="ownership-details-title">From first call to handoff</h2>
              <p>Hosting, domains, business email, and third-party automation tools may have ongoing fees. Your proposal lists the expected costs and who bills them.</p>
            </div>
            <div className="text-list process-list">
              {projectSteps.map(({ title, description }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ClosingBand title="Tell me what you need." />
      </main>
      <SiteFooter />
    </>
  );
}
