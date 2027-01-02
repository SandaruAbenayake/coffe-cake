import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const fallback = [
  { name: 'A happy customer', quote: 'A beautiful little place with thoughtful service, lovely coffee and the kind of cakes you remember.', rating: 5 },
  { name: 'A regular visitor', quote: 'The atmosphere is warm, the details are beautiful, and every visit feels wonderfully personal.', rating: 5 },
  { name: 'A sweet moment', quote: 'Everything feels fresh, welcoming and made with care. This has become our favourite stop.', rating: 5 }
];

function Stars({ rating }) { return <span className="testimonial-stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill={index < rating ? 'currentColor' : 'none'}/>)}</span>; }

export default function TestimonialsSection({ testimonials = [] }) {
  const [active, setActive] = useState(0);
  const reviews = testimonials.length ? testimonials : fallback;
  const current = reviews[active % reviews.length];
  const move = amount => setActive(index => (index + amount + reviews.length) % reviews.length);
  return <section className="testimonials-section" id="testimonials"><div className="testimonials-heading"><div><p className="eyebrow">KIND WORDS</p><h2>Made sweeter<br/><em>by you.</em></h2></div><p>Every visit, every celebration and every shared table means the world to us.</p></div><div className="testimonial-stage"><button type="button" className="testimonial-arrow" onClick={() => move(-1)} aria-label="Previous testimonial"><ChevronLeft size={18}/></button><article className="testimonial-card"><div className="testimonial-card-top"><div className="testimonial-avatar">{current.imageUrl ? <img src={current.imageUrl} alt={current.name}/> : <span>{current.name.slice(0, 1).toUpperCase()}</span>}</div><Stars rating={current.rating}/></div><blockquote>“{current.quote}”</blockquote><cite>{current.name}</cite></article><button type="button" className="testimonial-arrow" onClick={() => move(1)} aria-label="Next testimonial"><ChevronRight size={18}/></button></div><div className="testimonial-dots" aria-label="Testimonials">{reviews.map((review, index) => <button type="button" key={`${review.name}-${index}`} className={index === active % reviews.length ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show testimonial ${index + 1}`}/>)}</div></section>;
}
