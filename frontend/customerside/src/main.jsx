import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CoffeeHeroSection from './CoffeeHeroSection.jsx';
import OurStorySection from './OurStorySection.jsx';
import ShopVideoSection from './ShopVideoSection.jsx';
import WhyVisitSection from './WhyVisitSection.jsx';
import LatestNewsSection from './LatestNewsSection.jsx';
import CustomerFooter from './CustomerFooter.jsx';
import TestimonialsSection from './TestimonialsSection.jsx';
import GallerySection from './GallerySection.jsx';
import './styles.css';
import './CoffeeHeroSection.css';
import './ShowcaseSections.css';
import './VisitSection.css';

gsap.registerPlugin(ScrollTrigger);
const API = import.meta.env.VITE_API_URL || 'http://localhost:5050/api';
const fallbackImage = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85';

function HomePage() {
  const page = useRef();
  const [products, setProducts] = useState([]), [testimonials, setTestimonials] = useState([]), [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true), [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    Promise.all([fetch(`${API}/products`), fetch(`${API}/testimonials`), fetch(`${API}/gallery`)]).then(async responses => {
      if (responses.some(response => !response.ok)) throw Error('Our story is taking a little coffee break.');
      return Promise.all(responses.map(response => response.json()));
    }).then(([menu, reviews, images]) => { if (!active) return; setProducts(menu); setTestimonials(reviews); setGallery(images); }).catch(err => active && setError(err.message)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);
  useEffect(() => { const ctx = gsap.context(() => { gsap.from('.coffee-hero .coffee-hero-eyebrow', { y: 20, opacity: 0, duration: .7, delay: .1 }); gsap.from('.coffee-hero .headline', { y: 45, opacity: 0, duration: .8, delay: .2, ease: 'power3.out' }); gsap.utils.toArray('.menu-card, .gallery-tile, .testimonial-card').forEach(card => gsap.from(card, { scrollTrigger: { trigger: card, start: 'top 88%', once: true }, y: 30, opacity: 0, duration: .65 })); }, page); return () => ctx.revert(); }, [products.length, gallery.length, testimonials.length]);
  return <main ref={page}><header className="topbar"><a className="logo" href="#top" aria-label="Cakes and Coffee home"><img className="logo-mark" src="/updatelogo.png" width="198" height="135" alt=""/><b>Cakes <i>&</i> Coffee</b></a><nav aria-label="Primary navigation"><a href="#menu">Menu</a><a href="#gallery">Gallery</a><a href="#testimonials">Reviews</a></nav><a className="topbar-visit" href="#visit">Visit us <ArrowRight size={14}/></a></header><CoffeeHeroSection/><OurStorySection/><ShopVideoSection/><WhyVisitSection/><section className="menu-section" id="menu"><div className="section-heading"><div><p className="eyebrow">THE COUNTER IS OPEN</p><h2>Made for<br/><em>sweet moments.</em></h2></div><span className="menu-note">Made fresh · served warm</span></div>{error && <p className="error-banner" role="alert">{error}</p>}{loading ? <div className="menu-state" role="status">Preparing today’s favourites…</div> : <div className="menu-grid">{products.map((p, i) => <article className="menu-card" data-i={i} key={p._id}><div className="card-image"><img src={p.imageUrl || fallbackImage} alt={p.name}/><span>{p.category}</span></div><div className="card-body"><h3>{p.name}</h3><p>{p.description}</p></div></article>)}{!products.length && <div className="menu-state">Our menu highlights will be here soon.</div>}</div>}</section><GallerySection images={gallery}/><TestimonialsSection testimonials={testimonials}/><LatestNewsSection/><section className="visit-section" id="visit"><div><p className="eyebrow">COME SAY HELLO</p><h2>Your table<br/><em>is waiting.</em></h2></div><p>Drop by for a warm cup, a beautiful cake and a little time well spent. Follow along for fresh bakes and new moments from the shop.</p><a className="berry-button" href="https://www.facebook.com/cakesandcoffee1/" target="_blank" rel="noreferrer">See what’s new <ArrowRight size={16}/></a></section><CustomerFooter/></main>;
}

createRoot(document.getElementById('root')).render(<HomePage/>);
