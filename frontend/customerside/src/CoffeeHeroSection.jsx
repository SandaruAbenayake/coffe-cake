import { ArrowRight } from 'lucide-react';
import cupImage from '../../../Assets/cup1 Background Removed (1).png';
import CoffeeSteam from './CoffeeSteam.jsx';

export default function CoffeeHeroSection() {
  return <section className="coffee-hero" id="top" aria-labelledby="coffee-hero-title">
    <div className="coffee-hero-glow" aria-hidden="true" />
    <div className="coffee-hero-copy">
      <p className="coffee-hero-eyebrow">SRI LANKA · BAKED DAILY · EST. WITH LOVE</p>
      <h1 className="headline" id="coffee-hero-title">Sweet moments,<br /><em>brewed slowly.</em></h1>
      <p className="coffee-hero-description">Celebration cakes, Italian coffee and small reasons to stay at the table a little longer.</p>
      <div className="coffee-hero-actions">
        <a className="coffee-hero-button coffee-hero-button-primary" href="#gallery">Explore the shop <ArrowRight size={16} /></a>
        <a className="coffee-hero-button coffee-hero-button-secondary" href="#menu">View menu</a>
      </div>
    </div>
    <div className="cupWrap" aria-hidden="true">
      <div className="cup-glow" />
      <CoffeeSteam />
      <img className="cup" src={cupImage} width="736" height="592" alt="" fetchPriority="high" />
      <div className="cup-shadow" />
    </div>
  </section>;
}
