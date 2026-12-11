import { ClosingBand } from "../components/ClosingBand";
import { ProjectGrid } from "../components/ProjectGrid";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { pageMetadata } from "../lib/metadata";

const title = "Selected Projects | WiT Web Co.";
const description = "Explore websites, tools, and current automation work from the independent developer behind WiT Web Co.";

export const metadata = pageMetadata("/work", title, description);

export default function WorkPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="section-shell page-intro" id="top">
          <p className="eyebrow">Portfolio</p>
          <h1>Selected <span>work.</span></h1>
          <p>Explore business websites, personal products, and experiments, plus a look at what I’m building for a recruiting team.</p>
        </section>
        <section className="section-shell project-section" aria-label="Selected projects">
          <ProjectGrid />
          <aside className="service-note" aria-labelledby="automation-project">
            <p className="eyebrow">In progress</p>
            <h2 id="automation-project">Recruiting workflow automation</h2>
            <p>I’m building automations for a recruiting business to reduce repetitive work across its workflow.</p>
            <a className="text-link" href="/services#automation">Explore automation services <span aria-hidden="true">↗</span></a>
          </aside>
        </section>
        <ClosingBand title="Have a project of your own?" label="Tell me about it" />
      </main>
      <SiteFooter />
    </>
  );
}
