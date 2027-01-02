import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const fallback = [
  { title: 'A warm welcome', altText: 'Coffee and cake in a welcoming cafe', category: 'atmosphere', imageUrl: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Made with care', altText: 'Fresh coffee being prepared', category: 'coffee', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Sweet gatherings', altText: 'Cake and coffee shared at a table', category: 'food', imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Little moments', altText: 'Friends enjoying a cafe visit', category: 'experiences', imageUrl: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=85' }
];

export default function GallerySection({ images = [] }) {
  const [active, setActive] = useState(null);
  const items = images.length ? images : fallback;
  const move = amount => setActive(index => (index + amount + items.length) % items.length);
  return <section className="gallery-section" id="gallery"><div className="gallery-heading"><div><p className="eyebrow">A PLACE TO GATHER</p><h2>Come in,<br/><em>stay awhile.</em></h2></div><p>From the first pour to the last crumb, there is always something lovely happening here.</p></div><div className="gallery-grid">{items.map((item, index) => <button type="button" className={`gallery-tile gallery-tile-${index % 4}`} key={item._id || `${item.title}-${index}`} onClick={() => setActive(index)}><img src={item.imageUrl} alt={item.altText || item.title}/><span>{item.title}</span></button>)}</div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[active].title} onMouseDown={event => event.target === event.currentTarget && setActive(null)}><button type="button" className="lightbox-close" onClick={() => setActive(null)} aria-label="Close image"><X size={20}/></button><button type="button" className="lightbox-arrow lightbox-prev" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={22}/></button><figure><img src={items[active].imageUrl} alt={items[active].altText || items[active].title}/><figcaption>{items[active].title}</figcaption></figure><button type="button" className="lightbox-arrow lightbox-next" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={22}/></button></div>}</section>;
}
