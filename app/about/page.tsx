/* eslint-disable @next/next/no-img-element */
import { ClosingBand } from "../components/ClosingBand";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { pageMetadata } from "../lib/metadata";

const title = "About Ethan Witkowski | WiT Web Co.";
const description = "Ethan Witkowski, the independent designer and developer behind WiT Web Co., works with small businesses across Greater Philadelphia.";

export const metadata = pageMetadata("/about", title, description);

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="section-shell about-layout" id="top">
          <div className="page-intro">
            <p className="eyebrow">About the studio</p>
            <h1>I’m Ethan Witkowski.</h1>
            <p>I run WiT Web Co. and work directly with small business owners across Greater Philadelphia.</p>
          </div>
          <img className="about-image" src="/studio/philadelphia-evening.webp" alt="" width="1120" height="747" />
        </section>

        <section className="section-shell split-section section-block ruled-top" aria-labelledby="about-approach-title">
          <h2 id="about-approach-title">How I work</h2>
          <div>
            <p>I start by asking how customers find you and what they usually need to know before they call, visit, or book. That helps us decide what belongs on your site and what to build first.</p>
            <p>I handle the design, development, and launch myself. You’ll see the site in progress, have a chance to try it, and get the files and access to run it after launch.</p>
            <a className="text-link" href="https://ew994895.github.io/WittysWebsite/" data-track="open_project">See my personal portfolio <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <ClosingBand title="Let’s talk about your website." label="Get in touch" />
      </main>
      <SiteFooter />
    </>
  );
}
