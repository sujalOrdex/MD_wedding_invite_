import { useWedding } from '../../data/WeddingContext';
import './Footer.css';

export function Footer() {
  const { family } = useWedding();

  return (
    <footer className="site-footer">
      <p className="site-footer__names">{family.waitingTitle}</p>
      <p className="site-footer__meta">{family.waitingSubtitle}</p>
      <p className="site-footer__meta">{family.waitingFamily}</p>
    </footer>
  );
}
