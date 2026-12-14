import SplitPage from '../components/SplitPage';

const faqs = [
  { q: 'When should I RSVP?', a: 'Please reply by the date on your invitation. We will update this when the RSVP deadline is finalized.' },
  { q: 'What should I wear?', a: 'Dress code details will be shared closer to the wedding.' },
  { q: 'Can I bring a guest?', a: 'Your invitation will indicate whether an additional guest is included.' },
  { q: 'Will there be parking?', a: 'Parking and transportation information will be added here.' },
];
export default function FAQ() {
  return <SplitPage eyebrow="GOOD TO KNOW" title="Questions & Answers" intro="Everything you might need to know before the big day.">
    <div className="faq-list">{faqs.map(({q,a}) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </SplitPage>;
}
