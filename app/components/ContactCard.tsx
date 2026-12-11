import { InquiryForm } from "./InquiryForm";

export function ContactCard({ contactEmail, endpoint }: { contactEmail: string; endpoint: string | null }) {
  const emailLink = `mailto:${contactEmail}?subject=WiT%20Web%20Co.%20project%20inquiry`;

  return (
    <div className="contact-card">
      {endpoint ? (
        <>
          <h2>Send a project inquiry</h2>
          <InquiryForm endpoint={endpoint} />
          <p className="contact-details">You can also email me at <a className="text-link" href={emailLink} data-track="email_click">{contactEmail}</a>.</p>
        </>
      ) : (
        <>
          <h2>Start with an email.</h2>
          <p>You can reach me directly at <strong>{contactEmail}</strong>.</p>
          <a className="button" href={emailLink} data-track="email_click">Email Ethan <span aria-hidden="true">↗</span></a>
          <div className="contact-details">
            <h3>Helpful details to include</h3>
            <ul>
              <li>Your business and what your team does</li>
              <li>The website, tools, or workflow you currently use</li>
              <li>What you’d like to improve and when you need it</li>
            </ul>
            <p>I’ll follow up with questions and quote the project individually once we’ve discussed the scope.</p>
          </div>
        </>
      )}
    </div>
  );
}
