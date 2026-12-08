import React from 'react';
import { useEffect, useState } from 'react';
import { getNews } from '../services/api.js';
import { getSaved, setSaved } from '../services/storage.js';

export default function NewsFeed({ type, title, subtitle }) {
  const [items,setItems] = useState([]); const [count,setCount] = useState(0);
  const [page,setPage] = useState(1); const [search,setSearch] = useState('');
  const [input,setInput] = useState(''); const [status,setStatus] = useState('loading');
  const [retry,setRetry] = useState(0);
  const [savedIds,setSavedIds] = useState(() => new Set(getSaved().filter(x=>x.kind===type).map(x=>x.id)));
  useEffect(() => {
    const controller = new AbortController(); setStatus('loading');
    getNews(type,page,search,controller.signal).then(data => { setItems(data.results||[]); setCount(data.count||0); setStatus('ready'); })
      .catch(error => { if(error.name!=='AbortError') setStatus('error'); });
    return () => controller.abort();
  },[type,page,search,retry]);
  function toggle(item) {
    const saved=getSaved(); const found=saved.some(x=>x.id===item.id&&x.kind===type);
    setSaved(found?saved.filter(x=>!(x.id===item.id&&x.kind===type)):[...saved,{...item,kind:type,note:''}]);
    setSavedIds(current => { const next=new Set(current); found?next.delete(item.id):next.add(item.id); return next; });
  }
  return <main><h1>{title}</h1><p className="subtitle">{subtitle}</p>
    <form className="search" onSubmit={e=>{e.preventDefault();setSearch(input.trim());setPage(1);}}>
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Пошук новин" aria-label="Пошук новин"/><button>Шукати</button>
    </form>
    {status==='loading'&&<p>Завантаження…</p>}
    {status==='error'&&<p className="error">Не вдалося завантажити дані. <button onClick={()=>setRetry(retry+1)}>Спробувати ще раз</button></p>}
    {status==='ready'&&items.length===0&&<p>Нічого не знайдено.</p>}
    {status==='ready'&&items.length>0&&<><div className="grid">{items.map(item=><article className="card" key={item.id}>
      <img src={item.image_url} alt=""/><div><small>{item.news_site} · {new Date(item.published_at).toLocaleDateString('uk-UA')}</small><h2>{item.title}</h2><p>{item.summary}</p>
      <a href={item.url} target="_blank" rel="noreferrer">Читати</a> <button onClick={()=>toggle(item)}>{savedIds.has(item.id)?'♥ Збережено':'♡ Зберегти'}</button></div>
    </article>)}</div><div className="pagination"><button disabled={page===1} onClick={()=>setPage(page-1)}>← Назад</button><span>Сторінка {page} з {Math.max(1,Math.ceil(count/9))}</span><button disabled={page>=Math.ceil(count/9)} onClick={()=>setPage(page+1)}>Далі →</button></div></>}
  </main>;
}


