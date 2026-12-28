import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cupImage from '../../../Assets/cup1 Background Removed (1).png';
import './ShopVideoSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ShopVideoSection() {
  const section = useRef();
  const video = useRef();
  useEffect(() => { const ctx = gsap.context(() => { gsap.fromTo('.shop-video-frame', { y: 28, opacity: 0, rotate: -2 }, { scrollTrigger: { trigger: section.current, start: 'top 78%', once: true }, y: 0, opacity: 1, rotate: 0, duration: 1, ease: 'power3.out' }); gsap.from('.shop-video-copy > *', { scrollTrigger: { trigger: section.current, start: 'top 78%', once: true }, y: 22, opacity: 0, duration: .7, stagger: .1, delay: .15 }); }, section); return () => ctx.revert(); }, []);
  const play = () => video.current?.play().catch(() => {});
  return <section className="shop-video-section" ref={section}><div className="shop-video-word" aria-hidden="true">Moments</div><div className="shop-video-copy"><p className="eyebrow">A GLIMPSE OF THE TABLE</p><h2>Where every cup meets a celebration</h2><p>Take a short look at the coffee, cakes and everyday moments that shape the Cakes & Coffee experience.</p></div><div className="shop-video-frame"><video ref={video} controls poster={cupImage} preload="metadata" aria-label="Cakes and Coffee shop video"><track kind="captions" /></video><button className="shop-video-play" type="button" onClick={play} aria-label="Play shop video"><Play size={24} fill="currentColor" /></button><span className="shop-video-placeholder">[SHOP VIDEO PLACEHOLDER]</span></div></section>;
}
