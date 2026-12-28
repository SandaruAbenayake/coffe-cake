import { useRef } from 'react';
import glassImage from '../../../Assets/ice-files/ice-assets/glass.png';
import './IceDropSection.css';

export default function IceDropSection() {
  const glass = useRef(null);
  return <div className="ice-drop-animation" aria-label="Chilled coffee glass"><div className="ice-drop-stage"><img className="ice-glass" ref={glass} src={glassImage} alt="A glass prepared for a chilled coffee" width="1200" height="1200"/></div></div>;
}
