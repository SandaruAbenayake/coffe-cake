import { useEffect, useRef } from 'react';
import { CakeSlice, ClipboardPenLine, Coffee } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IceDropSection from './IceDropSection.jsx';
import './OurStorySection.css';

gsap.registerPlugin(ScrollTrigger);

const offerings = [
  { label: 'Coffee', icon: Coffee, text: 'Thoughtfully prepared coffee for slow mornings, quick catch-ups and everything between.' },
  { label: 'Cakes', icon: CakeSlice, text: 'A rotating selection of cakes and sweet treats made for everyday rewards and special moments.' },
  { label: 'Custom orders', icon: ClipboardPenLine, text: 'Tell us what you have in mind and we will confirm availability, details and timing with you.' }
];

export default function OurStorySection() {
  const section = useRef();
  useEffect(() => { const ctx = gsap.context(() => { gsap.from('.story-reveal', { scrollTrigger: { trigger: section.current, start: 'top 78%', once: true }, y: 28, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }); }, section); return () => ctx.revert(); }, []);
  return <section className="our-story story-reveal" id="story" ref={section}><div className="our-story-media story-reveal"><IceDropSection/><span className="story-badge" aria-hidden="true">Baked<br/><em>with care</em></span></div><div className="our-story-copy"><p className="eyebrow story-reveal">A LITTLE ABOUT US</p><h2 className="story-reveal">Made for the<br/><em>moments between.</em></h2><p className="story-intro story-reveal">Cakes & Coffee is a welcoming place for good coffee, thoughtful bakes and the small moments that make an ordinary day feel special.</p><div className="story-offerings">{offerings.map(({ label, icon: Icon, text }) => <article className="story-offering story-reveal" key={label}><Icon size={22} strokeWidth={1.4}/><div><h3>{label}</h3><p>{text}</p></div></article>)}</div></div></section>;
}
