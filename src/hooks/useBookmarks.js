import { useEffect, useState } from 'react';
const STORAGE_KEY = 'orbita-bookmarks';
function readBookmarks() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } }
export default function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(readBookmarks);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks)); }, [bookmarks]);
  const isSaved = (id) => bookmarks.some((item) => String(item.id) === String(id));
  const toggleBookmark = (article) => setBookmarks((current) => current.some((item) => String(item.id) === String(article.id)) ? current.filter((item) => String(item.id) !== String(article.id)) : [{ ...article, note: '' }, ...current]);
  const updateNote = (id, note) => setBookmarks((current) => current.map((item) => String(item.id) === String(id) ? { ...item, note } : item));
  const removeBookmark = (id) => setBookmarks((current) => current.filter((item) => String(item.id) !== String(id)));
  return { bookmarks, isSaved, toggleBookmark, updateNote, removeBookmark };
}
