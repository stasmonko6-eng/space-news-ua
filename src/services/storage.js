const KEY='saved-news';
export function getSaved(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
export function setSaved(items){localStorage.setItem(KEY,JSON.stringify(items))}
