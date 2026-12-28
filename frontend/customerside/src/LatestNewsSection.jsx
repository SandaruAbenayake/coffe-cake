import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cupImage from '../../../Assets/cup1 Background Removed (1).png';
import './LatestNewsSection.css';

gsap.registerPlugin(ScrollTrigger);
const news = [];
const API = import.meta.env.VITE_API_URL || 'http://localhost:5050/api';

export default function LatestNewsSection() {
  const section = useRef();
  const [items, setItems] = useState(news);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch(`${API}/news`).then(response => {
      if (!response.ok) throw Error('News is temporarily unavailable.');
      return response.json();
    }).then(data => setItems(data.map(item => ({
      ...item,
      dateLabel: new Date(item.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
      image: item.imageUrl || cupImage,
      alt: item.title
    })))).catch(() => setError('News is temporarily unavailable.'));
  }, []);
  useEffect(() => { const ctx = gsap.context(() => { gsap.from('.latest-news-reveal', { scrollTrigger: { trigger: section.current, start: 'top 78%', once: true }, y: 28, opacity: 0, duration: .8, stagger: .1 }); }, section); return () => ctx.revert(); }, []);
  return <section className="latest-news" ref={section}><div className="latest-news-heading latest-news-reveal"><p className="eyebrow">FROM THE COUNTER</p><h2>Latest<br/><em>news.</em></h2></div>{error ? <p className="latest-news-empty" role="status">{error}</p> : !items.length ? <p className="latest-news-empty">No news has been published yet.</p> : <div className="latest-news-grid">{items.slice(0, 3).map((item, index) => <article className={`news-card news-card-${index + 1} latest-news-reveal`} key={item._id || `${item.title}-${index}`}><div className="news-image"><img src={item.image} width="736" height="592" alt={item.alt}/></div><div className="news-copy"><time dateTime={item.date}>{item.dateLabel || item.date}</time><h3>{item.title}</h3><p>{item.summary}</p></div></article>)}</div>}</section>;
}
