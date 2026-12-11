import { PUBLIC_CONTACT_EMAIL } from "../lib/site";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div>
          <Wordmark />
          <p>Serving Greater Philadelphia</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/services">Services</a>
          <a href="/work">Work</a>
          <a href="/about">About</a>
          <a href="/privacy">Privacy</a>
        </nav>
        <a className="footer-email" href={`mailto:${PUBLIC_CONTACT_EMAIL}`} data-track="email_click">{PUBLIC_CONTACT_EMAIL} <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
