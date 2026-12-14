import { Link } from 'react-router-dom';
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404</p><h1>Page not found</h1><p>We couldn't find the page you're looking for.</p><Link to="/" className="underlined-link">RETURN HOME →</Link></main>;
}
