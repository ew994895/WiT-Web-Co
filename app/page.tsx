import { ClosingBand } from "./components/ClosingBand";
import { ProjectGrid } from "./components/ProjectGrid";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const offerings = [
  {
    title: "Websites & redesigns",
    description: "Make it easy for customers to find you, understand what you do, and take the next step from their phones.",
    icon: "browser",
  },
  {
    title: "Workflow automation",
    description: "Connect the apps you already use and automate repetitive steps, from intake and reminders to handoffs and follow-ups.",
    icon: "gallery",
  },
  {
    title: "Custom tools & integrations",
    description: "Build a dashboard, connect booking and payments, or give your team a tool for a job you do every day.",
    icon: "tools",
  },
];

const questions = [
  {
    question: "How much will my project cost?",
    answer: "I quote each project individually. We agree on the pages, features, timeline, and payment milestones before work starts.",
  },
  {
    question: "Can you work with my existing site?",
    answer: "Yes. I’ll look at what you have first. Updating your current site or keeping the tools you already use may be the best fit.",
  },
  {
    question: "Can you automate a process I already use?",
    answer: "Yes. We’ll look at the steps your team repeats, what tools are involved, and where someone needs to review or approve the work. Then I’ll scope an automation around that process.",
  },
  {
    question: "What ongoing costs should I expect?",
    answer: "Your proposal lists expected costs for things like domain renewal, hosting, email, or payment processing. Simple sites have no required monthly WiT maintenance plan. We agree on a care plan for more complex sites.",
  },
  {
    question: "Can someone else maintain my site later?",
    answer: "Yes. Once the project is paid in full, I hand over the source, access, documentation, and licensing details so you or another developer can run it.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="home-hero" id="top">
          <div className="section-shell hero-stage">
            <div className="hero-art" aria-hidden="true">
              <picture>
                <source media="(max-width: 720px)" srcSet="/studio/indigo-ribbon-small.webp" />
                <img src="/studio/indigo-ribbon.webp" width="1536" height="1024" alt="" fetchPriority="high" />
              </picture>
            </div>
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">Independent design & development · Greater Philadelphia</p>
              <h1>Websites.<br /><span>Automations.</span></h1>
              <p className="hero-intro">I’m Ethan Witkowski. I build websites, connect apps, and automate repetitive work for small businesses across Greater Philadelphia.</p>
              <div className="actions">
                <a className="button" href="/contact" data-track="cta_start_project">Start a project <span aria-hidden="true">↗</span></a>
                <a className="button button-outline" href="#selected-work" data-track="view_work">See my work <span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
        </section>

        <div className="service-band">
          <ul className="section-shell service-band-inner">
            <li>Philadelphia and the surrounding suburbs</li>
            <li>Design and development by Ethan</li>
            <li>Built for you to own</li>
          </ul>
        </div>

        <section className="section-shell section-block" id="selected-work" aria-labelledby="selected-work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 id="selected-work-title">Selected work</h2>
            </div>
            <a className="text-link" href="/work" data-track="view_work">View all projects <span aria-hidden="true">↗</span></a>
          </div>
          <ProjectGrid featured />
        </section>

        <section className="light-band" id="possibilities" aria-labelledby="home-services-title">
          <div className="section-shell section-block">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Services</p>
                <h2 id="home-services-title">What I build</h2>
              </div>
              <a className="text-link" href="/services">Explore services <span aria-hidden="true">↗</span></a>
            </div>
            <div className="offerings">
              {offerings.map(({ title, description, icon }) => (
                <article key={title}>
                  <div className={`service-icon service-icon-${icon}`} aria-hidden="true"><i /><i /><i /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell section-block home-approach" id="ownership" aria-label="Working with WiT Web Co.">
          <article className="approach-primary">
            <p className="eyebrow">Ownership</p>
            <h2>You own what I build.</h2>
            <p>You control your accounts and domain where applicable. After final payment, I hand over the project files, documentation, and access you need to run what we built.</p>
            <a className="text-link" href="/services#ownership-details">How the handoff works <span aria-hidden="true">↗</span></a>
          </article>
          <article className="approach-secondary" id="about">
            <p className="eyebrow">About the studio</p>
            <h2>Work directly with me.</h2>
            <p>I handle design, development, and launch, so you’ll talk to the person building your site from the first conversation.</p>
            <a className="text-link" href="/about">Meet Ethan <span aria-hidden="true">↗</span></a>
          </article>
        </section>

        <section className="section-shell split-section faq-section" aria-labelledby="faq-title">
          <h2 id="faq-title">Common questions</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <ClosingBand title="Have a project in mind?" label="Tell me about it" />
      </main>
      <SiteFooter />
    </>
  );
}
