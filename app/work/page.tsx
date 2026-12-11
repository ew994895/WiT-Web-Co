import { ClosingBand } from "../components/ClosingBand";
import { ProjectGrid } from "../components/ProjectGrid";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { pageMetadata } from "../lib/metadata";

const title = "Selected Projects | WiT Web Co.";
const description = "Explore selected websites and personal projects from Ethan Witkowski, the designer and developer behind WiT Web Co.";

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
          <p>A selection of business websites, personal products, and experiments. Open any project to explore the live site.</p>
        </section>
        <section className="section-shell project-section" aria-label="Selected projects">
          <ProjectGrid />
        </section>
        <ClosingBand title="Have a project of your own?" label="Tell me about it" />
      </main>
      <SiteFooter />
    </>
  );
}
