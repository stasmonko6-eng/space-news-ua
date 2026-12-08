import React from 'react';
import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Blogs from './pages/Blogs.jsx';
import Reports from './pages/Reports.jsx';
import Saved from './pages/Saved.jsx';

const pages = { home: Home, blogs: Blogs, reports: Reports, saved: Saved };
const links = [['home','Новини'],['blogs','Блоги'],['reports','Звіти'],['saved','Закладки']];
function getPage() { const key = location.hash.slice(1); return pages[key] ? key : 'home'; }

export default function App() {
  const [page, setPage] = useState(getPage);
  useEffect(() => { const update = () => setPage(getPage()); addEventListener('hashchange', update); return () => removeEventListener('hashchange', update); }, []);
  const Page = pages[page];
  return <>
    <header><a className="logo" href="#home">Орбіта</a><nav>{links.map(([key,label]) => <a key={key} className={page===key?'active':''} href={`#${key}`}>{label}</a>)}</nav></header>
    <Page />
    <footer>Новини космосу · Spaceflight News API · Монько Станіслав, 1П-24</footer>
  </>;
}

