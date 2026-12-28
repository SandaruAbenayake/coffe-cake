import { useEffect, useRef } from 'react';
import { CakeSlice, Coffee, HeartHandshake, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhyVisitSection.css';

gsap.registerPlugin(ScrollTrigger);
const reasons = [
  ['01', Coffee, 'Settle in with a comforting cup and make a little time for yourself.'],
  ['02', CakeSlice, 'Find a sweet treat to share, celebrate with or enjoy just because.'],
  ['03', HeartHandshake, 'Enjoy a warm, welcoming moment with thoughtful service and simple pleasures.'],
  ['04', Sparkles, 'Make birthdays, milestones and everyday wins feel a little more special.']
];

export default function WhyVisitSection() {
  const section = useRef();
  useEffect(() => { const ctx = gsap.context(() => { gsap.from('.why-visit-reveal', { scrollTrigger: { trigger: section.current, start: 'top 78%', once: true }, y: 26, opacity: 0, duration: .75, stagger: .1 }); }, section); return () => ctx.revert(); }, []);
  return <section className="why-visit" ref={section}><div className="why-visit-heading why-visit-reveal"><p className="eyebrow">A REASON TO STAY</p><h2>Small details,<br/><em>good feelings.</em></h2></div><div className="why-visit-grid">{reasons.map(([number, Icon, text]) => <article className="why-card why-visit-reveal" tabIndex="0" key={number}><span className="why-number">{number}</span><Icon size={28} strokeWidth={1.2}/><p>{text}</p></article>)}</div></section>;
}
