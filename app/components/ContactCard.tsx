export function ContactCard({ contactEmail }: { contactEmail: string }) {
  return (
    <div className="contact-card">
      <h2>Start with an email.</h2>
      <p>You can reach me directly at <strong>{contactEmail}</strong>.</p>
      <a className="button" href={`mailto:${contactEmail}?subject=Website%20project`} data-track="email_click">Email Ethan <span aria-hidden="true">↗</span></a>
      <div className="contact-details">
        <h3>Helpful details to include</h3>
        <ul>
          <li>Your business name and location</li>
          <li>A link to your current website, if you have one</li>
          <li>What you’d like to build or improve and when you need it</li>
        </ul>
        <p>I’ll follow up with questions and quote the project individually once we’ve discussed the scope.</p>
      </div>
    </div>
  );
}
