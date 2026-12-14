import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export default function SplitPage({ eyebrow, title, intro, children }: Props) {
  return (
    <main className="split-page">
      <div className="split-photo" role="img" aria-label="Romantic wedding photography of a couple at sunset">
        <div className="photo-caption">A DAY TO REMEMBER</div>
      </div>
      <section className="split-panel">
        <div className="split-inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          <div className="divider-rule" aria-hidden="true" />
          <div className="split-contents">{children}</div>
        </div>
      </section>
    </main>
  );
}
