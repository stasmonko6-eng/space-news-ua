import { useEffect, useState } from 'react';
import { ArrowDownRight, Orbit } from 'lucide-react';
import ArticleFeed from '../components/ArticleFeed.jsx';
import { getNewsSources } from '../services/spaceNewsApi.js';
export default function HomePage({ bookmarks }) {
  const [sources, setSources] = useState([]);
  useEffect(() => { getNewsSources().then(setSources).catch(() => {}); }, []);
  return <><div className="hero"><div className="hero-content"><div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />КОСМОС ПОЧИНАЄТЬСЯ З ЦІКАВОСТІ</div><h2>Всесвіт ближче,<br />ніж <em>будь-коли.</em></h2><p>Новини, відкриття та місії, що змінюють наше уявлення про космос.</p><a className="hero-cta" href="#latest">ДО СТРІЧКИ <ArrowDownRight size={16} /></a><div className="hero-coordinates">40° 26′ 46.8″ N &nbsp; 79° 58′ 56.4″ W</div></div><div className="hero-art"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="planet"><div className="planet-ring" /><div className="planet-shadow" /></div><div className="hero-label label-top"><Orbit size={14} /> DEEP SPACE / 001</div><div className="hero-label label-bottom"><span className="live-dot" /> СИГНАЛ З ПЛАНЕТИ ЗЕМЛЯ</div><div className="hero-cross cross-one">+</div><div className="hero-cross cross-two">+</div></div><div className="hero-index">01 <span>/</span> 04</div></div><div id="latest"><ArticleFeed bookmarks={bookmarks} sources={sources} title="Останні сигнали" eyebrow="НА ПОВЕРХНІ РАДАРА" description="Головні історії з усіх куточків космічної індустрії." /></div></>;
}
