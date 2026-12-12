import axios from 'axios';

const API_BASE_URL = 'https://blog-post-project-api.vercel.app';

export function formatPostDate(isoDateString) {
  if (!isoDateString) return '';
  const date = new Date(isoDateString);
  if (Number.isNaN(date.getTime())) return isoDateString;

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export async function fetchBlogPosts({
  page = 1,
  limit = 6,
  category = 'Highlight',
  keyword = '',
}) {
  const categoryParam = category === 'Highlight' ? '' : category;

  const response = await axios.get(`${API_BASE_URL}/posts`, {
    params: {
      page,
      limit,
      ...(categoryParam ? { category: categoryParam } : {}),
      ...(keyword.trim() ? { keyword: keyword.trim() } : {}),
    },
  });

  return response.data;
}