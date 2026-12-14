import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Details from './pages/Details';
import Travel from './pages/Travel';
import Registry from './pages/Registry';
import FAQ from './pages/FAQ';
import RSVP from './pages/RSVP';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="our-story" element={<OurStory />} />
        <Route path="details" element={<Details />} />
        <Route path="travel" element={<Travel />} />
        <Route path="registry" element={<Registry />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="rsvp" element={<RSVP />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
