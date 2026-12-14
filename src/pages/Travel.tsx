import SplitPage from '../components/SplitPage';

export default function Travel() {
  return <SplitPage eyebrow="MAKE A WEEKEND OF IT" title="Travel & Stay" intro="A little information to help make the journey easy.">
    <div className="info-group"><h2>Getting Here</h2><p>We will share the venue address and parking or transportation details here.</p></div>
    <div className="info-group"><h2>Where to Stay</h2><p>Hotel recommendations and room-block information will be added soon.</p></div>
    <p className="placeholder-note">ADD HOTEL LINKS AND AIRPORT INFORMATION HERE</p>
  </SplitPage>;
}
