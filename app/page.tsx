import {
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  InboxIcon,
  KeyIcon,
  SendIcon,
} from "@/components/icons";
import { Faq } from "@/components/faq";
import { ProductPreview } from "@/components/product-preview";
import { WaitlistForm } from "@/components/waitlist-form";

const workflow = [
  {
    number: "01",
    icon: <InboxIcon />,
    title: "Every inquiry, organized",
    body: "OpenQ turns rental inquiries from your inbox into a clean, actionable pipeline.",
    detail: "Zillow & StreetEasy lead capture",
  },
  {
    number: "02",
    icon: <CalendarIcon />,
    title: "Tours book themselves",
    body: "Share your availability and let qualified prospects choose a time that works.",
    detail: "Calendar-aware scheduling",
  },
  {
    number: "03",
    icon: <KeyIcon />,
    title: "Showings stay on track",
    body: "Manage open-house queues, attendance, and interest without paper sign-in sheets.",
    detail: "Live tour management",
  },
  {
    number: "04",
    icon: <SendIcon />,
    title: "Applications go out fast",
    body: "Send the right housing application to interested prospects in a few clicks.",
    detail: "One-tap follow-up",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="OpenQ home">
          <span className="logo-mark">
            <span />
          </span>
          <strong>OpenQ</strong>
        </a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#built-for">Built for agents</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-cta" href="#join">
          Join the waitlist <ArrowUpRightIcon />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            Built for modern rental agents
          </div>
          <h1>
            Rental workflow,
            <br />
            <em>handled.</em>
          </h1>
          <p>
            OpenQ organizes inquiries, schedules tours, manages showings, and
            sends applications, so you can spend less time chasing details and
            more time closing rentals.
          </p>
          <WaitlistForm source="hero" />
          <div className="hero-proof">
            <span className="avatar-stack" aria-hidden="true">
              <i>JM</i>
              <i>AK</i>
              <i>RS</i>
            </span>
            <span>Join agents building a calmer rental workflow.</span>
          </div>
        </div>
        <ProductPreview />
      </section>

      <section className="trust-strip" aria-label="OpenQ workflow summary">
        <span>FROM FIRST INQUIRY</span>
        <i />
        <span>TO BOOKED TOUR</span>
        <i />
        <span>TO SIGNED TENANT</span>
      </section>

      <section className="workflow section-shell" id="how-it-works">
        <div className="section-intro">
          <div>
            <span className="section-kicker">ONE CONNECTED WORKFLOW</span>
            <h2>
              Less busywork.
              <br />
              More <em>leases.</em>
            </h2>
          </div>
          <p>
            OpenQ keeps every step of the rental journey moving, from the
            moment a prospect reaches out to the moment they apply.
          </p>
        </div>
        <div className="workflow-grid">
          {workflow.map((item) => (
            <article className="workflow-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <span className="card-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="card-detail">
                <CheckIcon /> {item.detail}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="built-for" id="built-for">
        <div className="built-for-art" aria-hidden="true">
          <div className="building building-back">
            {Array.from({ length: 15 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
          <div className="building building-front">
            {Array.from({ length: 12 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
          <div className="art-label">
            <span>08:47 AM</span>
            <span>ALL SYSTEMS RUNNING</span>
          </div>
        </div>
        <div className="built-for-copy">
          <span className="section-kicker light">BUILT AROUND YOUR DAY</span>
          <h2>
            Your pipeline,
            <br />
            without the <em>chaos.</em>
          </h2>
          <p>
            Rental agents work across inboxes, calendars, listing platforms,
            text threads, and paper forms. OpenQ brings the moving pieces into
            one focused system.
          </p>
          <ul>
            <li>
              <CheckIcon />
              <span>
                <b>See what needs attention</b>
                New inquiries, upcoming tours, and follow-ups stay visible.
              </span>
            </li>
            <li>
              <CheckIcon />
              <span>
                <b>Keep prospects moving</b>
                Give every renter a clear next step without manual chasing.
              </span>
            </li>
            <li>
              <CheckIcon />
              <span>
                <b>Build a repeatable process</b>
                Deliver the same polished experience across every property.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-heading">
          <span className="section-kicker">GOOD TO KNOW</span>
          <h2>
            Questions,
            <br />
            <em>answered.</em>
          </h2>
        </div>
        <Faq />
      </section>

      <section className="final-cta" id="join">
        <div className="cta-lines" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="cta-content">
          <span className="section-kicker light">EARLY ACCESS</span>
          <h2>
            Make your next rental process
            <br />
            feel <em>effortless.</em>
          </h2>
          <p>
            Join the waitlist to be among the first agents to simplify the
            entire rental workflow with OpenQ.
          </p>
          <WaitlistForm source="footer-cta" compact />
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="logo-mark">
            <span />
          </span>
          <strong>OpenQ</strong>
        </a>
        <p>Rental workflow, handled.</p>
        <span>© {new Date().getFullYear()} OpenQ</span>
      </footer>
    </main>
  );
}
