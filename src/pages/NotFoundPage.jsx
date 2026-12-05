import { Link } from 'react-router-dom';
export default function NotFoundPage() { return <div className="state-card"><h3>Цю орбіту не знайдено</h3><p>Схоже, сторінка зникла за горизонтом подій.</p><Link className="button button-primary" to="/">На головну</Link></div>; }
