
import { Link } from 'react-router-dom';

import BackButton from '../../../shared/components/BackButton.jsx';

import Reveal from './Reveal.jsx';
import Marquee from './Marquee.jsx';
import ParallaxGrid from './ParallaxGrid.jsx';

// --------------------------------------------------
// HERO
// --------------------------------------------------

function Hero({ hero, images }) {
  return (
    <>
      <header className="inv-hero" id="top">

        <Reveal>
          <p className="eyebrow">
            {hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1>
            {hero.name1}
            <span>&</span>
            {hero.name2}
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="inv-subtitle">
            {hero.subtitle}
          </p>

          <p className="inv-date">
            {hero.dateText}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="inv-intro">
            {hero.intro}
          </p>
        </Reveal>

        <div className="hero-ornament">✳</div>

      </header>

      <Marquee images={images} />
    </>
  );
}

// --------------------------------------------------
// SCHEDULE
// --------------------------------------------------

function Schedule({ schedule, venue }) {
  return (
    <section className="inv-section" id="schedule">

      <Reveal>
        <p className="eyebrow">SAVE THE DATE</p>

        <h2>The Celebration</h2>

        <p className="section-lead">
          {venue.name}
        </p>

        <p className="muted">
          {venue.address}
        </p>
      </Reveal>

      <div className="timeline">

        {schedule.map((item, index) => (
          <Reveal key={`${item.time}-${index}`} delay={index * 0.05}>

            <article className="timeline-item">

              <time>{item.time}</time>

              <div>
                <h3>{item.title}</h3>

                <p>{item.detail}</p>
              </div>

            </article>

          </Reveal>
        ))}

      </div>

      {venue.mapUrl && (
        <a
          href={venue.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Get Directions ↗
        </a>
      )}

    </section>
  );
}

// --------------------------------------------------
// WEDDING PARTY
// --------------------------------------------------

function WeddingParty({ party }) {
  return (
    <section
      className="inv-section section-alt"
      id="party"
    >

      <Reveal>
        <p className="eyebrow">
          SURROUNDED BY LOVE
        </p>

        <h2>Our Wedding Party</h2>

        <p className="muted">
          Meet the people who make this celebration
          even more special.
        </p>
      </Reveal>

      <div className="people-grid">

        {party.map((person, index) => (
          <Reveal
            key={`${person.name}-${index}`}
            delay={index * 0.05}
          >
            <article>

              <span>✧</span>

              <small>{person.role}</small>

              <b>{person.name}</b>

            </article>
          </Reveal>
        ))}

      </div>

    </section>
  );
}

// --------------------------------------------------
// GETTING THERE
// --------------------------------------------------

function GettingThere({ venue, travel }) {
  return (
    <section className="inv-section">

      <Reveal>
        <p className="eyebrow">
          A FEW DETAILS
        </p>

        <h2>Getting There</h2>
      </Reveal>

      <div className="detail-grid">

        <Reveal>
          <article>
            <h3>Venue</h3>

            <p>
              {venue.name}
              <br />
              {venue.address}
            </p>

            {venue.mapUrl && (
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                View Map ↗
              </a>
            )}
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article>
            <h3>Attire</h3>
            <p>{travel.attire}</p>
          </article>
        </Reveal>

        <Reveal delay={0.2}>
          <article>
            <h3>Parking & Arrival</h3>
            <p>{travel.parking}</p>
          </article>
        </Reveal>

      </div>

    </section>
  );
}

// --------------------------------------------------
// FAQ
// --------------------------------------------------

function FAQ({ faq }) {
  return (
    <section className="inv-section section-alt">

      <Reveal>
        <p className="eyebrow">
          GOOD TO KNOW
        </p>

        <h2>Frequently Asked Questions</h2>
      </Reveal>

      <div className="faq-list">

        {faq.map((item, index) => (
          <Reveal key={index} delay={index * 0.05}>

            <details>
              <summary>{item.question}</summary>

              <p>{item.answer}</p>
            </details>

          </Reveal>
        ))}

      </div>

    </section>
  );
}

// --------------------------------------------------
// RSVP TICKET
// --------------------------------------------------

function Ticket({ ticket, hero }) {
  return (
    <section className="inv-section">

      <Reveal>
        <div className="ticket-card">

          <p className="eyebrow">
            A PERSONAL INVITATION
          </p>

          <h2>{ticket.title}</h2>

          <p>{ticket.description}</p>

          <strong>{hero.dateText}</strong>

          <Link
            to="/rsvp"
            className="button button-dark"
          >
            Kindly RSVP →
          </Link>

        </div>
      </Reveal>

    </section>
  );
}

// --------------------------------------------------
// LOVE STORY
// --------------------------------------------------

function LoveStory({ story }) {
  return (
    <section
      className="inv-section section-alt"
      id="story"
    >

      <Reveal>
        <p className="eyebrow">
          THE YEARS, THE MEMORIES, THE LOVE
        </p>

        <h2>{story.title}</h2>

        <p className="story-copy">
          {story.body}
        </p>
      </Reveal>

    </section>
  );
}

// --------------------------------------------------
// MAIN INVITATION VIEW
// --------------------------------------------------

export default function InvitationView({
  content
}) {
  const {
    hero,
    theme,
    images,
    schedule,
    venue,
    party,
    travel,
    faq,
    ticket,
    story,
    show,
    footer,
  } = content;

  const themeStyle = {
    '--inv-bg': theme.bg,
    '--inv-ink': theme.ink,
    '--inv-accent': theme.accent,
    '--inv-card': theme.card,
  };

  return (
    <div
      className="invitation-page"
      style={themeStyle}
    >

      <BackButton to="/" />

      {/* Navigation */}

      <nav className="inv-nav">

        <a href="#top">S&R</a>

        <div>
          <a href="#schedule">The Day</a>
          <a href="#party">Our People</a>
          <a href="#story">Our Story</a>
          <Link to="/rsvp">RSVP</Link>
        </div>

      </nav>

      {/* Hero and moving images */}

      <Hero
        hero={hero}
        images={images}
      />

      {/* Schedule */}

      {show.schedule && (
        <Schedule
          schedule={schedule}
          venue={venue}
        />
      )}

      {/* Wedding party */}

      {show.party && (
        <WeddingParty party={party} />
      )}

      {/* Getting there */}

      {show.travel && (
        <GettingThere
          venue={venue}
          travel={travel}
        />
      )}

      {/* Parallax image gallery */}

      <ParallaxGrid images={images} />

      {/* FAQ */}

      {show.faq && <FAQ faq={faq} />}

      {/* RSVP ticket */}

      {show.ticket && (
        <Ticket
          ticket={ticket}
          hero={hero}
        />
      )}

      {/* Our story */}

      {show.story && (
        <LoveStory story={story} />
      )}

      {/* Footer */}

      <footer className="inv-footer">

        <p>{footer}</p>

        <small>
          MADE WITH LOVE · SHERRY & REXIE
        </small>

      </footer>

    </div>
  );
}
