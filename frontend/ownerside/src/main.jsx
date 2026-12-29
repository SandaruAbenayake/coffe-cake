import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ClipboardList, Package, Clock3, ChefHat, CheckCircle2, Snowflake, LogOut, Plus, X, ImagePlus, Settings, Newspaper } from 'lucide-react';
import './styles.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5050/api';
const emptySettings = { snowEnabled: false, keviliEnabled: false, orderingOpen: true, announcement: '', branches: [], hours: 'Hours to be confirmed' };

function Login({ onLogin }) {
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ username: f.get('username'), password: f.get('password') }) });
      if (r.ok) onLogin();
      else setError((await r.json().catch(() => ({}))).message || 'Invalid credentials');
    } catch { setError('Cannot reach the API. Start the backend and check MongoDB.'); }
  }
  return <main className="login"><div><span className="mark">C✦</span><h1>Owner sign in</h1><p>Manage your sweet little business.</p><form onSubmit={submit}><input name="username" placeholder="Username" required/><input name="password" type="password" placeholder="Password" required/><button>Sign in</button>{error && <small>{error}</small>}</form></div></main>;
}

function ProductModal({ product, onClose, onSaved }) {
  const [preview, setPreview] = useState(product?.imageUrl || '');
  const [error, setError] = useState('');
  const regular = product?.variants?.find(item => item.name === 'Regular');
  const large = product?.variants?.find(item => item.name === 'Large');
  const hotAvailable = product?.temperatureOptions?.some(item => item.name === 'Hot' && item.isAvailable) ?? false;
  const coldAvailable = product?.temperatureOptions?.some(item => item.name === 'Cold' && item.isAvailable) ?? false;
  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!product && !form.get('image').name) { setError('Please choose an image.'); return; }
    const variants = ['Regular', 'Large'].map(name => { const value = form.get(`${name.toLowerCase()}Price`); return value !== '' ? { name, price: Number(value), isAvailable: true } : null; }).filter(item => item && Number.isFinite(item.price) && item.price >= 0);
    form.delete('regularPrice');
    form.delete('largePrice');
    form.append('variants', JSON.stringify(variants));
    const temperatureOptions = [{ name: 'Hot', isAvailable: form.get('hotAvailable') === 'on' }, { name: 'Cold', isAvailable: form.get('coldAvailable') === 'on' }].filter(item => item.isAvailable);
    form.delete('hotAvailable');
    form.delete('coldAvailable');
    form.append('temperatureOptions', JSON.stringify(temperatureOptions));
    try {
      const r = await fetch(`${API}/products${product ? `/${product._id}` : ''}`, { method: product ? 'PUT' : 'POST', credentials: 'include', body: form });
      const data = await r.json();
      if (!r.ok) throw Error(data.message || 'Could not save item');
      onSaved(); onClose();
    } catch (err) { setError(err.message); }
  }
  return <div className="modal-backdrop"><div className="product-modal"><button className="close" onClick={onClose}><X/></button><p className="eyebrow">{product ? 'EDIT MENU ITEM' : 'NEW MENU ITEM'}</p><h2>{product ? 'Refine this favourite.' : 'Add something lovely.'}</h2><form onSubmit={submit}><label>Product image<div className="image-picker">{preview ? <img src={preview} alt="Preview"/> : <><ImagePlus size={28}/><span>Choose a cake or coffee image</span><small>JPG, PNG, WEBP · max 5MB</small></>}<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!product} onChange={e => e.target.files[0] && setPreview(URL.createObjectURL(e.target.files[0]))}/></div></label><div className="modal-grid"><label>Name<input name="name" required defaultValue={product?.name || ''}/></label><label>Base price (LKR)<input name="price" type="number" min="0" required defaultValue={product?.price || ''}/></label><label>Category<select name="category" defaultValue={product?.category || 'Cakes'}><option>Coffee</option><option>Cakes</option><option>Desserts</option><option>Short Eats</option></select></label><label>Description<input name="description" defaultValue={product?.description || ''}/></label><label>Regular price (optional)<input name="regularPrice" type="number" min="0" defaultValue={regular?.price ?? ''}/></label><label>Large price (optional)<input name="largePrice" type="number" min="0" defaultValue={large?.price ?? ''}/></label></div><fieldset className="temperature-options"><legend>Available temperature types</legend><label className="availability"><input name="hotAvailable" type="checkbox" defaultChecked={hotAvailable}/> Hot</label><label className="availability"><input name="coldAvailable" type="checkbox" defaultChecked={coldAvailable}/> Cold</label></fieldset><label className="availability"><input name="isAvailable" type="checkbox" defaultChecked={product?.isAvailable ?? true}/> Available for customers</label>{error && <p className="modal-error">{error}</p>}<button className="save-product" type="submit">{product ? 'Save changes' : 'Publish item'} <Plus size={16}/></button></form></div></div>;
}

function NewsModal({ item, onClose, onSaved }) {
  const [preview, setPreview] = useState(item?.imageUrl || '');
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const response = await fetch(`${API}/news${item ? `/${item._id}` : ''}`, { method: item ? 'PUT' : 'POST', credentials: 'include', body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw Error(data.message || 'Could not save news item');
      onSaved(); onClose();
    } catch (err) { setError(err.message); }
  }
  return <div className="modal-backdrop"><div className="product-modal"><button className="close" type="button" onClick={onClose}><X/></button><p className="eyebrow">{item ? 'EDIT NEWS' : 'NEW NEWS'}</p><h2>{item ? 'Update this story.' : 'Share a new story.'}</h2><form onSubmit={submit}><label>Photo<div className="image-picker">{preview ? <img src={preview} alt="News preview"/> : <><ImagePlus size={28}/><span>Choose a news image</span><small>JPG, PNG, WEBP or GIF · max 5MB</small></>}<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => e.target.files[0] && setPreview(URL.createObjectURL(e.target.files[0]))}/></div></label><div className="modal-grid"><label>Headline<input name="title" required maxLength="160" defaultValue={item?.title || ''}/></label><label>Date<input name="date" type="date" required defaultValue={item?.date ? new Date(item.date).toISOString().slice(0, 10) : ''}/></label></div><label>Summary<textarea name="summary" required maxLength="500" defaultValue={item?.summary || ''}/></label><label className="availability"><input name="isFeatured" type="checkbox" defaultChecked={item?.isFeatured ?? false}/> Feature this story</label><label className="availability"><input name="isPublished" type="checkbox" defaultChecked={item?.isPublished ?? true}/> Show on customer site</label>{error && <p className="modal-error">{error}</p>}<button className="save-product" type="submit">{item ? 'Save news' : 'Publish news'} <Plus size={16}/></button></form></div></div>;
}

function SettingsPanel({ settings, onSave }) {
  const [form, setForm] = useState(settings);
  const [message, setMessage] = useState('');
  useEffect(() => setForm(settings), [settings]);
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  async function submit(e) {
    e.preventDefault();
    const saved = await onSave(form);
    setMessage(saved ? 'Settings saved.' : 'Could not save settings.');
  }
  return <section className="panel settings-panel"><div className="panel-head"><div><p className="eyebrow">SHOP CONTROLS</p><h2>Shop settings</h2></div></div><form onSubmit={submit}><label className="availability"><input type="checkbox" checked={form.orderingOpen} onChange={e => update('orderingOpen', e.target.checked)}/> Accept new orders</label><label className="availability"><input type="checkbox" checked={form.snowEnabled} onChange={e => update('snowEnabled', e.target.checked)}/> Enable snowfall</label><label>Announcement<input value={form.announcement} maxLength="300" onChange={e => update('announcement', e.target.value)} placeholder="Optional message for customers"/></label><label>Opening hours<input value={form.hours} maxLength="160" onChange={e => update('hours', e.target.value)}/></label>{message && <p className="modal-success" role="status">{message}</p>}<button className="save-product" type="submit">Save settings</button></form></section>;
}

function Dashboard({ onLogout }) {
  const [stats, setStats] = useState({ newOrders: 0, pending: 0, preparing: 0, completed: 0, activeProducts: 0 });
  const [orders, setOrders] = useState([]), [products, setProducts] = useState([]), [news, setNews] = useState([]), [settings, setSettings] = useState(emptySettings);
  const [tab, setTab] = useState('orders'), [snow, setSnow] = useState(false), [editing, setEditing] = useState(undefined), [newsEditing, setNewsEditing] = useState(undefined), [loading, setLoading] = useState(true), [error, setError] = useState('');
  async function load() {
    setLoading(true); setError('');
    const h = { credentials: 'include' };
    try {
      const [s, o, p, n, settingsResponse] = await Promise.all([fetch(`${API}/orders/summary`, h), fetch(`${API}/orders`, h), fetch(`${API}/products/all`, h), fetch(`${API}/news/all`, h), fetch(`${API}/settings`, h)]);
      if ([s, o, p, n, settingsResponse].some(response => response.status === 401)) { onLogout(); return; }
      if (!s.ok || !o.ok || !p.ok || !n.ok || !settingsResponse.ok) throw Error('Some dashboard data could not be loaded.');
      setStats(await s.json()); setOrders(await o.json()); setProducts(await p.json()); setNews(await n.json());
      const data = await settingsResponse.json(); setSettings(data); setSnow(data.snowEnabled);
    } catch (err) { setError(err.message || 'Could not load the dashboard.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  async function setStatus(id, status) { await fetch(`${API}/orders/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ status }) }); load(); }
  async function toggle(p) { await fetch(`${API}/products/${p._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ isAvailable: !p.isAvailable }) }); load(); }
  async function remove(p) { if (!window.confirm(`Deactivate ${p.name}?`)) return; await fetch(`${API}/products/${p._id}`, { method: 'DELETE', credentials: 'include' }); load(); }
  async function removeNews(item) { if (!window.confirm(`Archive “${item.title}”?`)) return; await fetch(`${API}/news/${item._id}`, { method: 'DELETE', credentials: 'include' }); load(); }
  async function saveSettings(next) { const r = await fetch(`${API}/settings`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(next) }); if (!r.ok) return false; const data = await r.json(); setSettings(data); setSnow(data.snowEnabled); return true; }
  const cards = [['New orders', stats.newOrders, ClipboardList], ['Pending', stats.pending, Clock3], ['Preparing', stats.preparing, ChefHat], ['Completed', stats.completed, CheckCircle2], ['Active products', stats.activeProducts, Package]];
  return <main>{snow && <div className="snow" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i}/>)}</div>}<aside aria-label="Owner navigation"><div className="owner-logo">C<span>✦</span><b>Cakes & Coffee</b></div><button aria-current={tab === 'orders' ? 'page' : undefined} className={tab === 'orders' ? 'sel' : ''} onClick={() => setTab('orders')}><ClipboardList/> Orders</button><button aria-current={tab === 'products' ? 'page' : undefined} className={tab === 'products' ? 'sel' : ''} onClick={() => setTab('products')}><Package/> Products</button><button aria-current={tab === 'news' ? 'page' : undefined} className={tab === 'news' ? 'sel' : ''} onClick={() => setTab('news')}><Newspaper/> News</button><button aria-current={tab === 'settings' ? 'page' : undefined} className={tab === 'settings' ? 'sel' : ''} onClick={() => setTab('settings')}><Settings/> Settings</button><div className="side-bottom"><button onClick={() => saveSettings({ ...settings, snowEnabled: !snow })}><Snowflake/> {snow ? 'Stop snowfall' : 'Snowfall'}</button><button onClick={onLogout}><LogOut/> Sign out</button></div></aside><section className="content"><header><div><small>OWNER DASHBOARD</small><h1>Good morning, owner.</h1></div>{tab === 'products' && <button className="add" onClick={() => setEditing(null)}><Plus size={16}/> Add item</button>}{tab === 'news' && <button className="add" onClick={() => setNewsEditing(null)}><Plus size={16}/> Add news</button>}</header>{error && <div className="dashboard-error" role="alert">{error}<button onClick={load}>Retry</button></div>}<div className="cards">{cards.map(([label, value, Icon]) => <div className="stat" key={label}><Icon/><small>{label}</small><strong>{loading ? '—' : value}</strong></div>)}</div>{loading ? <section className="panel loading-panel" role="status">Loading your dashboard…</section> : <>{tab === 'orders' && <section className="panel"><div className="panel-head"><div><p className="eyebrow">INBOX</p><h2>Order requests</h2></div><button onClick={load}>Refresh</button></div>{orders.map(o => <article className="order" key={o._id}><div><b>#{String(o._id).slice(-6).toUpperCase()}</b><h3>{o.customerName}</h3><small>{o.whatsappNumber} · {o.fulfilment} · {new Date(o.preferredDate).toLocaleDateString()}</small></div><div><strong>LKR {o.total.toLocaleString()}</strong><select aria-label={`Update order ${String(o._id).slice(-6)}`} value={o.status} onChange={e => setStatus(o._id, e.target.value)}><option>New</option><option>Pending</option><option>Confirmed</option><option>Preparing</option><option>Ready</option><option>Completed</option><option>Cancelled</option></select></div></article>)}{!orders.length && <p className="empty">No order requests yet.</p>}</section>}{tab === 'products' && <section className="panel"><div className="panel-head"><div><p className="eyebrow">MENU INVENTORY</p><h2>Products</h2></div><button className="add" onClick={() => setEditing(null)}><Plus size={16}/> Add item</button></div><div className="products-admin">{products.map(p => <article key={p._id}><img src={p.imageUrl || '/updatelogo.png'} alt=""/><div><b>{p.name}</b><small>{p.category} · LKR {p.price.toLocaleString()}</small></div><span className={p.isAvailable ? 'live' : 'off'}>{p.isAvailable ? 'Live' : 'Hidden'}</span><button onClick={() => setEditing(p)}>Edit</button><button onClick={() => toggle(p)}>{p.isAvailable ? 'Deactivate' : 'Activate'}</button><button className="danger" onClick={() => remove(p)}>Archive</button></article>)}</div>{!products.length && <p className="empty">No products yet. Add your first cake or coffee item.</p>}</section>}{tab === 'news' && <section className="panel"><div className="panel-head"><div><p className="eyebrow">CONTENT</p><h2>Latest news</h2></div><button className="add" onClick={() => setNewsEditing(null)}><Plus size={16}/> Add news</button></div><div className="products-admin">{news.map(item => <article key={item._id}><img src={item.imageUrl || '/updatelogo.png'} alt=""/><div><b>{item.title}</b><small>{new Date(item.date).toLocaleDateString()} · {item.isFeatured ? 'Featured' : 'Standard'}</small></div><span className={item.isPublished ? 'live' : 'off'}>{item.isPublished ? 'Published' : 'Hidden'}</span><button onClick={() => setNewsEditing(item)}>Edit</button><button className="danger" onClick={() => removeNews(item)}>Archive</button></article>)}</div>{!news.length && <p className="empty">No news yet. Add your first story.</p>}</section>}{tab === 'settings' && <SettingsPanel settings={settings} onSave={saveSettings}/>}</>}</section>{editing !== undefined && <ProductModal product={editing} onClose={() => setEditing(undefined)} onSaved={load}/>} {newsEditing !== undefined && <NewsModal item={newsEditing} onClose={() => setNewsEditing(undefined)} onSaved={load}/>}</main>;
}

function App() {
  const [logged, setLogged] = useState(null);
  useEffect(() => { fetch(`${API}/auth/me`, { credentials: 'include' }).then(response => setLogged(response.ok)).catch(() => setLogged(false)); }, []);
  async function logout() { try { await fetch(`${API}/auth/logout`, { method: 'POST', credentials: 'include' }); } finally { setLogged(false); } }
  if (logged === null) return <main className="login"><div><p>Checking your session…</p></div></main>;
  return logged ? <Dashboard onLogout={logout}/> : <Login onLogin={() => setLogged(true)}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
