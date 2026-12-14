import { Link } from 'react-router-dom';
import Countdown from '../components/Countdown';
import { wedding } from '../siteConfig';

export default function Home() {
  return (
    <main>
      <section className="cinematic-hero" aria-labelledby="couple-names">
        <div className="cinematic-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">TOGETHER FOREVER</p>
          <h1 id="couple-names">{wedding.partnerOne} &amp; {wedding.partnerTwo}</h1>
          <p className="hero-date">{wedding.dateDisplay}<span aria-hidden="true"> · </span>{wedding.location}</p>
          <div className="hero-rule" />
          <Countdown />
          <Link to="/rsvp" className="hero-rsvp">RSVP <span aria-hidden="true">→</span></Link>
        </div>
        <a className="scroll-arrow" href="#welcome" aria-label="Scroll to welcome message">⌄</a>
      </section>
      <section className="welcome" id="welcome">
        <p className="eyebrow">WE'RE GETTING MARRIED</p>
        <h2>We can't wait to<br /><em>celebrate with you.</em></h2>
        <p>Thank you for being part of our story. Explore the site for everything you need to know about our special day.</p>
        <Link to="/details" className="underlined-link">EXPLORE WEDDING DETAILS <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
