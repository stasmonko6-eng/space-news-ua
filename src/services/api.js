const API = import.meta.env.VITE_NEWS_API || 'https://api.spaceflightnewsapi.net/v4/';
export async function getNews(type,page,search,signal) {
  const url=new URL(`${type}/`,API.endsWith('/')?API:`${API}/`);
  url.searchParams.set('limit','9'); url.searchParams.set('offset',String((page-1)*9));
  url.searchParams.set('ordering','-published_at'); if(search) url.searchParams.set('search',search);
  const response=await fetch(url,{signal}); if(!response.ok) throw new Error('Помилка API'); return response.json();
}
