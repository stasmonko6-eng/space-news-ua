import { SearchX } from 'lucide-react';
export default function EmptyState({ title = 'Тут поки тихо', text = 'Спробуй змінити параметри пошуку.' }) { return <div className="state-card"><div className="state-icon"><SearchX size={23} /></div><h3>{title}</h3><p>{text}</p></div>; }
