export function ClosingBand({ title, label = "Start a project" }: { title: string; label?: string }) {
  return (
    <section className="closing-band section-shell" id="contact" aria-labelledby="closing-title">
      <div className="closing-content">
        <h2 id="closing-title">{title}</h2>
        <a className="button button-light" href="/contact" data-track="cta_start_project">
          {label} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
