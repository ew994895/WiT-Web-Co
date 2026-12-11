import { ContactCard } from "../components/ContactCard";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { getInquiryFormEndpoint } from "../lib/formspree";
import { pageMetadata } from "../lib/metadata";
import { getContactEmail } from "../lib/site";

const title = "Contact | WiT Web Co.";
const description = "Contact WiT Web Co. about a website, workflow automation, custom tool, or integration for your business.";

export const metadata = pageMetadata("/contact", title, description);

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="section-shell contact-layout" id="top">
          <div className="page-intro">
            <p className="eyebrow">Contact</p>
            <h1>Let’s talk about <span>your project.</span></h1>
            <p>Tell me what you do and what you’d like to improve. A few sentences about your website, workflow, or the tools you use are enough to start.</p>
          </div>
          <ContactCard contactEmail={getContactEmail()} endpoint={getInquiryFormEndpoint()} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
