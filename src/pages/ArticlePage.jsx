import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, CalendarDays, ExternalLink } from 'lucide-react';
import { getArticle } from '../services/spaceNewsApi.js';
import { formatDate } from '../components/ArticleCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
export default function ArticlePage({ bookmarks }) {
  const { id } = useParams(); const [article, setArticle] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [reload, setReload] = useState(0);
  useEffect(() => { let active = true; setLoading(true); setError(''); getArticle(id).then((data) => { if (active) setArticle(data); }).catch((err) => { if (active) setError(err.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [id, reload]);
  if (loading) return <LoadingState />; if (error || !article) return <ErrorState message={error} onRetry={() => { setError(''); setReload((n) => n + 1); }} />;
  const saved = bookmarks.isSaved(article.id);
  return <article className="story-page"><Link to="/" className="back-link"><ArrowLeft size={15} /> НАЗАД ДО СТРІЧКИ</Link><div className="story-hero-image"><img src={article.image_url || 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=85'} alt="Космічне зображення до статті" /><span>{article.news_site}</span></div><div className="story-content"><div className="eyebrow"><span className="eyebrow-line" />КОСМІЧНА ХРОНІКА</div><h1>{article.title}</h1><div className="story-meta"><span><CalendarDays size={15} />{formatDate(article.published_at)}</span><span className="meta-divider" /><span>{article.news_site}</span><button className={`button button-secondary ${saved ? 'saved-action' : ''}`} onClick={() => bookmarks.toggleBookmark(article)}><Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Збережено' : 'Зберегти'}</button></div><p className="story-summary">{article.summary || 'Короткий зміст до цієї статті відсутній. Перейдіть до оригіналу, щоб прочитати повний матеріал.'}</p><div className="story-footer"><div><span>АВТОРСЬКИЙ МАТЕРІАЛ</span><b>{article.news_site || 'Space News'}</b></div><a className="button button-primary" href={article.url} target="_blank" rel="noreferrer">ЧИТАТИ ОРИГІНАЛ <ExternalLink size={15} /></a></div><Link className="more-link" to="/">БІЛЬШЕ НОВИН <ArrowUpRight size={14} /></Link></div></article>;
}
