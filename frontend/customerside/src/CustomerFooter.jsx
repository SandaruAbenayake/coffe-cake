import './CustomerFooter.css';
import doggyLogo from '../../../Assets/doggy/DOGGY.png';

export default function CustomerFooter() {
  return <footer className="customer-footer"><div className="customer-footer-brand"><span className="logo"><img className="logo-mark" src="/updatelogo.png" width="198" height="135" alt=""/><b>Cakes <i>&</i> Coffee</b></span><span>Sweet moments, brewed daily.</span></div><nav className="customer-footer-links" aria-label="Shop links"><a href="https://www.facebook.com/cakesandcoffee1/" target="_blank" rel="noreferrer">Facebook</a><a href="https://maps.app.goo.gl/x6TSmzSD56h8KGTi9" target="_blank" rel="noreferrer">Find us on Google Maps</a></nav><div className="customer-footer-meta"><span>© {new Date().getFullYear()}</span><a className="doggy-credit" href="#top" aria-label="Website by doggy_production"><img className="doggy-mark" src={doggyLogo} alt=""/><span>by doggy_production</span></a></div></footer>;
}
