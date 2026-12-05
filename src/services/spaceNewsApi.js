const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'https://api.spaceflightnewsapi.net/v4').replace(/\/$/, '');

async function request(path, params = {}) {
  const url = new URL(`${API_BASE}/${path}/`);
  Object.entries(params).forEach(([key, value]) => { if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value); });
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Не вдалося завантажити дані (HTTP ${response.status}). Спробуй ще раз.`);
  return response.json();
}

export const getArticles = (params) => request('articles', params);
export const getBlogs = (params) => request('blogs', params);
export const getReports = (params) => request('reports', params);
export const getArticle = (id) => request(`articles/${encodeURIComponent(id)}`);
export async function getNewsSources() {
  const data = await getArticles({ limit: 100, ordering: '-published_at' });
  return [...new Set((data.results || []).map((item) => item.news_site).filter(Boolean))].sort();
}
