import { useCallback, useEffect, useState } from 'react';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getArticles, getBlogs, getReports } from '../services/spaceNewsApi.js';
import ArticleCard from './ArticleCard.jsx';
import LoadingState from './LoadingState.jsx';
import ErrorState from './ErrorState.jsx';
import EmptyState from './EmptyState.jsx';
const endpoints = { articles: getArticles, blogs: getBlogs, reports: getReports };
const PAGE_SIZE = 12;
export default function ArticleFeed({ type = 'articles', title, eyebrow, description, bookmarks, sources = [] }) {
  const [items, setItems] = useState([]); const [count, setCount] = useState(0); const [page, setPage] = useState(1);
  const [search, setSearch] = useState(''); const [source, setSource] = useState(''); const [from, setFrom] = useState(''); const [to, setTo] = useState('');
  const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [showFilters, setShowFilters] = useState(false); const [reload, setReload] = useState(0);
  const fetchItems = useCallback(async () => {
    setLoading(true); setError('');
    const params = { limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE, ordering: '-published_at', search: search.trim() || undefined, news_site: source || undefined, published_at_gte: from ? `${from}T00:00:00Z` : undefined, published_at_lte: to ? `${to}T23:59:59Z` : undefined };
    try { const data = await endpoints[type](params); setItems(data.results || []); setCount(data.count || 0); }
    catch (err) { setError(err.message || 'Не вдалося завантажити новини.'); }
    finally { setLoading(false); }
  }, [type, page, search, source, from, to, reload]);
  useEffect(() => { fetchItems(); }, [fetchItems]);
  const changeSearch = (value) => { setSearch(value); setPage(1); };
  const resetFilters = () => { setSource(''); setFrom(''); setTo(''); setSearch(''); setPage(1); };
  const pageCount = Math.max(1, Math.ceil(count / PAGE_SIZE));
  return <section><div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div><div className="heading-stamp"><span>SPACE<br />REPORT</span><b>№ 038</b></div></div><div className="feed-toolbar"><label className="search-box"><Search size={17} /><input value={search} onChange={(e) => changeSearch(e.target.value)} placeholder="Пошук у космічних новинах…" /><kbd>⌕</kbd></label><button className={`button filter-button ${showFilters ? 'selected' : ''}`} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} /> Фільтри {(source || from || to) && <i className="filter-indicator" />}</button><span className="results-count">ЗНАЙДЕНО <b>{count.toLocaleString('uk-UA')}</b></span></div>{showFilters && <div className="filters-panel"><label>ДЖЕРЕЛО<select value={source} onChange={(e) => { setSource(e.target.value); setPage(1); }}><option value="">Усі джерела</option>{sources.map((name) => <option key={name} value={name}>{name}</option>)}</select></label><label>ВІД<input type="date" value={from} max={to || undefined} onChange={(e) => { setFrom(e.target.value); setPage(1); }} /></label><label>ДО<input type="date" value={to} min={from || undefined} onChange={(e) => { setTo(e.target.value); setPage(1); }} /></label><button className="reset-button" onClick={resetFilters}><X size={14} /> Скинути</button></div>}{loading ? <LoadingState /> : error ? <ErrorState message={error} onRetry={() => setReload((n) => n + 1)} /> : items.length === 0 ? <EmptyState /> : <><div className="article-grid">{items.map((article) => <ArticleCard key={`${type}-${article.id}`} article={article} saved={bookmarks.isSaved(article.id)} onToggle={bookmarks.toggleBookmark} />)}</div><div className="pagination"><span>СТОРІНКА <b>{page}</b> З {pageCount}</span><div><button aria-label="Попередня сторінка" disabled={page <= 1} onClick={() => { setPage((n) => n - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><ChevronLeft size={17} /></button><button aria-label="Наступна сторінка" disabled={page >= pageCount} onClick={() => { setPage((n) => n + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><ChevronRight size={17} /></button></div></div></>}</section>;
}
