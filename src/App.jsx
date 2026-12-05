import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import ArticleFeed from './components/ArticleFeed.jsx';
import HomePage from './pages/HomePage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import BookmarksPage from './pages/BookmarksPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import useBookmarks from './hooks/useBookmarks.js';
export default function App() {
  const bookmarks = useBookmarks();
  return <Routes><Route element={<SiteLayout />}><Route index element={<HomePage bookmarks={bookmarks} />} /><Route path="/blogs" element={<ArticleFeed type="blogs" bookmarks={bookmarks} title="Блоги" eyebrow="ДУМКИ З ОРБІТИ" description="Погляди, аналіз і голоси тих, хто досліджує космос." />} /><Route path="/reports" element={<ArticleFeed type="reports" bookmarks={bookmarks} title="Звіти місій" eyebrow="ПЕРЕВІРЕНО ДАНИМИ" description="Офіційні звіти та результати космічних місій." />} /><Route path="/bookmarks" element={<BookmarksPage bookmarks={bookmarks} />} /><Route path="/article/:id" element={<ArticlePage bookmarks={bookmarks} />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes>;
}
