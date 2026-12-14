import SplitPage from '../components/SplitPage';

export default function Details() {
  return <SplitPage eyebrow="THE CELEBRATION" title="Wedding Details" intro="The day we've been waiting for. We can't wait to share it with you.">
    <div className="info-group"><h2>The Ceremony</h2><p>Saturday, October 2, 2027</p><p>Ceremony time and venue to be announced</p></div>
    <div className="info-group"><h2>The Reception</h2><p>Dinner, drinks, and dancing to follow.</p><p>Reception details coming soon</p></div>
    <p className="placeholder-note">ADD YOUR VENUE, DRESS CODE &amp; SCHEDULE HERE</p>
  </SplitPage>;
}
