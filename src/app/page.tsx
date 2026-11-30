"use client";

import { useState } from "react";
import LeadForm from "@/components/LeadForm";

const pathways = [
  {
    number: "01",
    title: "Study abroad",
    description:
      "Find your university fit, build a standout application, and get there with confidence.",
    label: "Explore 20+ destinations",
    className: "pathway-study",
    icon: "↗",
  },
  {
    number: "02",
    title: "Work abroad",
    description:
      "Turn your experience into an international career with a smarter job-search plan.",
    label: "Build your global career",
    className: "pathway-work",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Learn in India",
    description:
      "Choose the right course, college, or career direction with guidance that gets you.",
    label: "Find your next step",
    className: "pathway-india",
    icon: "✳",
  },
  {
    number: "04",
    title: "Grow your brand",
    description:
      "Make digital marketing work harder with strategy, creative, and performance in sync.",
    label: "Make your mark online",
    className: "pathway-digital",
    icon: "◎",
  },
];

const destinations = [
  { country: "United Kingdom", code: "GB", detail: "A world of opportunity" },
  { country: "United States", code: "US", detail: "Big ideas start here" },
  { country: "Canada", code: "CA", detail: "A welcome for everyone" },
  { country: "Australia", code: "AU", detail: "Make room to grow" },
  { country: "Germany", code: "DE", detail: "Learn beyond borders" },
  { country: "New Zealand", code: "NZ", detail: "Your next great chapter" },
];

const services = [
  {
    number: "01",
    title: "A plan that feels like yours",
    text: "One-to-one guidance shaped around your goals, budget, timeline, and the life you want to build.",
  },
  {
    number: "02",
    title: "Experts who know the way",
    text: "Get practical advice on applications, interviews, visas, and every important decision in between.",
  },
  {
    number: "03",
    title: "From first step to next chapter",
    text: "Stay supported from your first conversation to your first day on campus or in a new role.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        Your next chapter has a place. Let’s find it together.
        <a href="#book">Book a free call <ArrowIcon /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="EduVision home">
          <span className="brand-mark">e<span>v</span></span>
          <span className="brand-name">eduvision<span>.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#pathways" onClick={() => setMenuOpen(false)}>What we do</a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>Study destinations</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Why EduVision</a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Success stories</a>
          <a className="nav-cta" href="#book" onClick={() => setMenuOpen(false)}>
            Talk to an expert <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span /> Your world, a little wider</div>
          <h1>Big dreams.<br /> <em>Wider horizons.</em></h1>
          <p className="hero-copy">
            Whether you’re ready to study, work, or grow closer to home — there’s a next step with your name on it.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#book">Let’s make a plan <ArrowIcon /></a>
            <a className="text-link hero-text-link" href="#pathways">Explore your possibilities <ArrowIcon /></a>
          </div>
        </div>
        <div className="hero-note">
          <div className="note-avatars" aria-hidden="true">
            <span>AS</span><span>MK</span><span>RJ</span><b>+</b>
          </div>
          <div><strong>Good things start with a conversation.</strong><small>Real people. Thoughtful guidance.</small></div>
        </div>
        <a href="#pathways" className="scroll-cue"><span /> Scroll to explore</a>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="trust-strip" aria-label="EduVision at a glance">
        <p>BIG PLANS, <strong>BETTER BACKED.</strong></p>
        <div className="trust-stat"><strong>1:1</strong><span>Personal guidance</span></div>
        <div className="trust-divider" />
        <div className="trust-stat"><strong>4 ways</strong><span>To shape your future</span></div>
        <div className="trust-divider" />
        <div className="trust-stat"><strong>By your side</strong><span>At every next step</span></div>
        <a href="#approach" className="trust-link">Get to know us <ArrowIcon /></a>
      </section>

      <section className="section pathways-section" id="pathways">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> A little direction goes a long way</div>
            <h2>Where do you<br /><em>want to go?</em></h2>
          </div>
          <p>Every big move starts with one good conversation. Choose the path that feels right — we’ll help you take it from there.</p>
        </div>
        <div className="pathway-grid">
          {pathways.map((pathway) => (
            <a className={`pathway-card ${pathway.className}`} href="#book" key={pathway.title}>
              <div className="pathway-top"><span>{pathway.number} / 04</span><span className="pathway-icon">{pathway.icon}</span></div>
              <div className="pathway-bottom">
                <span className="pathway-label">{pathway.label}</span>
                <h3>{pathway.title}</h3>
                <p>{pathway.description}</p>
                <span className="pathway-arrow" aria-label={`Learn about ${pathway.title}`}><ArrowIcon diagonal /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="destination-section" id="destinations">
        <div className="destination-image" aria-hidden="true">
          <div className="destination-sticker"><span>THE WORLD<br />IS YOURS</span><b>✳</b></div>
          <div className="destination-image-caption">A new point of view, in every direction.</div>
        </div>
        <div className="destination-content">
          <div className="eyebrow"><span /> One world. So many possibilities.</div>
          <h2>Go where your<br /><em>curiosity takes you.</em></h2>
          <p>From a new city to a whole new way of seeing things, the right destination can change everything. Let’s find the one that feels right for you.</p>
          <div className="destination-list">
            {destinations.map((destination) => (
              <a className="destination-item" href="#book" key={destination.country}>
                <span className="country-code">{destination.code}</span>
                <span className="destination-name"><strong>{destination.country}</strong><small>{destination.detail}</small></span>
                <ArrowIcon diagonal />
              </a>
            ))}
          </div>
          <a href="#book" className="text-link destination-link">Help me find my destination <ArrowIcon /></a>
        </div>
      </section>

      <section className="approach-section section" id="approach">
        <div className="approach-intro">
          <div className="eyebrow light-eyebrow"><span /> The EduVision difference</div>
          <h2>More than advice.<br /><em>A real way forward.</em></h2>
          <p>Big decisions deserve more than a checklist. We bring clarity, care, and a little bit of courage to every step you take.</p>
          <a href="#book" className="button button-light">Meet your guide <ArrowIcon /></a>
          <span className="approach-orbit orbit-one" /><span className="approach-orbit orbit-two" />
        </div>
        <div className="approach-list">
          {services.map((service) => (
            <article className="approach-item" key={service.number}>
              <span className="approach-number">{service.number}</span>
              <div><h3>{service.title}</h3><p>{service.text}</p></div>
              <span className="approach-plus" aria-hidden="true">↗</span>
            </article>
          ))}
          <div className="approach-signoff"><span className="signoff-line" /> A thoughtful start makes all the difference.</div>
        </div>
      </section>

      <section className="story-section section" id="stories">
        <div className="story-image" role="img" aria-label="A student looking across a European city at golden hour">
          <div className="story-image-label"><span>THE WORLD, THROUGH THEIR EYES</span><strong>Every journey<br />starts somewhere.</strong></div>
        </div>
        <div className="story-content">
          <div className="eyebrow"><span /> A note from the journey</div>
          <span className="quote-mark">“</span>
          <blockquote>I came in with a hundred questions and left with a plan I actually believed in.</blockquote>
          <p className="story-person"><strong>Ananya S.</strong><span>From Bengaluru to the UK · 2025</span></p>
          <div className="story-pagination"><span className="pagination-active" /><span /><span /><span /><small>01 <i>/</i> 04</small></div>
          <a className="text-link" href="#book">Your story could start here <ArrowIcon /></a>
        </div>
      </section>

      <section className="book-section section" id="book">
        <div className="book-copy">
          <div className="eyebrow light-eyebrow"><span /> No pressure. Just possibility.</div>
          <h2>Let’s talk about<br /><em>what’s next.</em></h2>
          <p>Tell us a little about where you want to go. One of our friendly advisors will help you figure out a first step.</p>
          <div className="book-promise"><span>✳</span><div><strong>A free, no-obligation chat</strong><small>Just an honest conversation about your options.</small></div></div>
          <div className="book-contact"><span>Prefer to say hello?</span><a href="mailto:hello@eduvision.in">hello@eduvision.in <ArrowIcon diagonal /></a></div>
        </div>
        <div className="book-form-wrap">
          <div className="form-heading"><span>YOUR NEXT CHAPTER</span><strong>Start with a hello.</strong><p>Share a few details and we’ll be in touch.</p></div>
          <LeadForm />
          <small className="privacy-note">Your details stay with us. We’ll only use them to follow up about your enquiry.</small>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand footer-logo" href="#home" aria-label="EduVision home">
              <span className="brand-mark">e<span>v</span></span>
              <span className="brand-name">eduvision<span>.</span></span>
            </a>
            <p>A little more clarity.<br />A lot more possibility.</p>
          </div>
          <div className="footer-column"><span>FIND YOUR WAY</span><a href="#pathways">Study abroad</a><a href="#pathways">Work abroad</a><a href="#pathways">Study in India</a><a href="#pathways">Digital marketing</a></div>
          <div className="footer-column"><span>GET TO KNOW US</span><a href="#approach">Our approach</a><a href="#stories">Student stories</a><a href="#destinations">Destinations</a><a href="#book">Contact</a></div>
          <div className="footer-note"><span>GOOD THINGS START HERE.</span><p>Wherever you’re headed,<br />we’re glad you found us.</p><a href="#book">Let’s talk <ArrowIcon diagonal /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 EduVision. All rights reserved.</span><a href="/admin">Admin</a><span>Made for what’s next <b>✳</b></span></div>
      </footer>

      <a className="mobile-booking" href="#book">Book your free call <ArrowIcon /></a>
    </main>
  );
}
