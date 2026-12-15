import axios from 'axios';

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
} = {}) {
  const response = await axios.get('/posts.json');
  const allPosts = Array.isArray(response.data) ? response.data : [];

  const trimmedKeyword = keyword.trim().toLowerCase();
  const filteredPosts = allPosts.filter((post) => {
    const matchCategory =
      !category || category === 'Highlight' || post.category === category;

    const matchKeyword =
      !trimmedKeyword ||
      post.title?.toLowerCase().includes(trimmedKeyword) ||
      post.description?.toLowerCase().includes(trimmedKeyword);

    return matchCategory && matchKeyword;
  });

  const totalItems = filteredPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * limit;
  const posts = filteredPosts.slice(startIndex, startIndex + limit);

  return {
    posts,
    totalPages,
    currentPage: safePage,
    totalItems,
  };
}

export async function fetchBlogPostById(postId) {
  const response = await axios.get('/posts.json');
  const allPosts = Array.isArray(response.data) ? response.data : [];

  return allPosts.find((post) => String(post.id) === String(postId)) || null;
}