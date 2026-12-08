import React from 'react';
import { useState } from 'react';
import { getSaved, setSaved } from '../services/storage.js';

export default function Saved() {
  const [items, setItems] = useState(getSaved);
  const [notes, setNotes] = useState(() => getSaved().map(x => x.note || ''));
  const [messages, setMessages] = useState({});
  function saveNote(index) {
    const note = notes[index].trim();
    if (note.length < 3) { setMessages({ ...messages, [index]: 'Введи щонайменше 3 символи.' }); return; }
    const next = getSaved(); next[index].note = note; setSaved(next); setItems(next);
    setMessages({ ...messages, [index]: 'Нотатку збережено.' });
  }
  function remove(index) {
    const next = items.filter((_,i) => i !== index); setSaved(next); setItems(next);
    setNotes(next.map(x => x.note || ''));
  }
  return <main><h1>Мої закладки</h1><p className="subtitle">Збережені статті та власні нотатки.</p>
    {items.length===0 ? <p>Закладок поки немає. Збережи новину на сторінці «Новини».</p> : items.map((item,i) => <article className="saved" key={`${item.kind}-${item.id}`}>
      <img src={item.image_url} alt=""/><div><small>{item.news_site} · {item.kind}</small><h2>{item.title}</h2>
      <label htmlFor={`note-${i}`}>Нотатка</label><textarea id={`note-${i}`} value={notes[i]||''} maxLength={500} onChange={e => setNotes(notes.map((n,j)=>j===i?e.target.value:n))} />
      <p className="feedback" role="status">{messages[i]}</p><button onClick={()=>saveNote(i)}>Зберегти нотатку</button> <button className="remove" onClick={()=>remove(i)}>Видалити</button></div>
    </article>)}</main>;
}

