import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { pageMetadata } from "../lib/metadata";
import { PUBLIC_CONTACT_EMAIL } from "../lib/site";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy — WiT Web Co.",
  "How WiT Web Co. handles website analytics and project inquiry information.",
);

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" className="legal-page section-shell">
        <h1>Privacy</h1>
        <p className="legal-updated">Last updated December 10, 2026</p>
        <div className="legal-content">
          <section>
            <h2>Project inquiries</h2>
            <p>When you contact WiT Web Co., we receive your email address and the details you choose to share. If you use the project form, we also receive your name and project type. We use that information only to review your request, respond, and maintain a record of the conversation.</p>
            <p>If you use the project form, Formspree processes and stores the submission and sends it to our Gmail inbox. Formspree’s <a href="https://formspree.io/legal/privacy-policy/">privacy policy</a> explains how it handles submissions. If you email us directly, your email provider and Gmail handle the message. Earlier form inquiries may remain in our website database.</p>
          </section>
          <section>
            <h2>Site measurement</h2>
            <p>We record a small set of anonymous events such as page views, project openings, and email-link clicks. These events contain the page path, event name, and time—not your name, email address, message, or a cross-site advertising profile.</p>
            <p>This site does not use advertising cookies or sell personal information.</p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>You can ask what inquiry information we hold, request a correction, or ask us to remove it by emailing <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`}>{PUBLIC_CONTACT_EMAIL}</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
