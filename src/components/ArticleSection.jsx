import { useEffect, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { BlogCard } from './BlogCard';
import { fetchBlogPosts, formatPostDate } from '../utils/blogHelpers';

const categories = ['Highlight', 'Study Plan', 'Aquarium & Art', 'General'];

export function ArticleSection({ lampOn = false }) {
  const [activeCategory, setActiveCategory] = useState('Highlight');
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState({});

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const loadPosts = async () => {
      setIsLoading(true);
      try {
        const data = await fetchBlogPosts({
          page,
          limit: 6,
          category: activeCategory,
          keyword: searchQuery,
        });

        if (isCancelled) return;

        const incomingPosts = Array.isArray(data?.posts) ? data.posts : [];
        setPosts((prevPosts) => {
          if (page === 1) return incomingPosts;

          const existingIds = new Set(prevPosts.map((post) => post.id));
          const uniqueNewPosts = incomingPosts.filter(
            (post) => !existingIds.has(post.id)
          );

          return [...prevPosts, ...uniqueNewPosts];
        });

        setHasMore(
          typeof data?.currentPage === 'number' &&
            typeof data?.totalPages === 'number' &&
            data.currentPage < data.totalPages
        );
      } catch (error) {
        if (!isCancelled) {
          console.error('Error fetching posts:', error);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      isCancelled = true;
    };
  }, [page, activeCategory, searchQuery]);

  const handleCategoryChange = (newCategory) => {
    if (newCategory === activeCategory) return;
    setActiveCategory(newCategory);
    setPosts([]);
    setPage(1);
    setHasMore(true);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setPosts([]);
    setPage(1);
    setHasMore(true);
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  const handleImageError = (key) => {
    setBrokenImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="blog"
      aria-labelledby="latest-articles-heading"
      className="w-full py-10 sm:py-12"
    >
      <div className="w-full">
        {/* ส่วนหัว Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-cyan-200/80 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Knowledge &amp; Creative Space</span>
            </div>
            <h2
              id="latest-articles-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight bg-linear-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(2,12,27,0.7)]"
            >
              Study &amp; Creative Notes
            </h2>
          </div>
        </div>

        {/* แถบ Filter + Search */}
        <div
          className={`rounded-2xl p-3.5 sm:p-4 border backdrop-blur-xl transition-all duration-500 mb-6 ${
            lampOn
              ? 'bg-cyan-950/35 border-cyan-200/50 shadow-[0_8px_24px_rgba(2,12,27,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]'
              : 'bg-slate-950/55 border-slate-400/35 shadow-[0_8px_20px_rgba(2,12,27,0.55),inset_0_1px_1px_rgba(255,255,255,0.16)]'
          }`}
        >
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    disabled={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition ${
                      isActive
                        ? 'bg-linear-to-b from-cyan-400/55 to-sky-700/65 border-cyan-100/90 text-white shadow-[0_0_18px_rgba(34,211,238,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)] cursor-default'
                        : 'bg-slate-900/35 hover:bg-cyan-400/25 border-cyan-200/20 hover:border-cyan-200/55 text-cyan-100/65 hover:text-white cursor-pointer'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-64 lg:w-72">
              <label htmlFor="article-search-desktop" className="sr-only">
                Search
              </label>
              <Search className="w-4 h-4 text-cyan-200/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="article-search-desktop"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="ค้นหาโน้ตหรือแผนการเรียน..."
                className="w-full pl-10 pr-4 py-2 rounded-full text-xs sm:text-sm text-cyan-50 placeholder:text-cyan-200/45 bg-slate-900/50 border border-cyan-200/30 focus:outline-none focus:border-cyan-200/75 transition"
              />
            </div>
          </div>

          {/* Mobile */}
          <div className="flex flex-col gap-3 md:hidden">
            <div className="relative">
              <label htmlFor="article-search-mobile" className="sr-only">
                Search
              </label>
              <Search className="w-4 h-4 text-cyan-200/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="article-search-mobile"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="ค้นหาโน้ตหรือแผนการเรียน..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-cyan-50 placeholder:text-cyan-200/45 bg-slate-900/55 border border-cyan-200/30 focus:outline-none focus:border-cyan-200/75 transition"
              />
            </div>

            <div>
              <label
                htmlFor="article-category-mobile"
                className="block text-xs font-medium text-cyan-100/75 mb-1.5"
              >
                Category
              </label>
              <select
                id="article-category-mobile"
                value={activeCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-cyan-50 bg-slate-900/75 border border-cyan-200/30 focus:outline-none focus:border-cyan-200/75 transition"
              >
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="bg-slate-900 text-cyan-50"
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid การ์ดบทความ */}
        {isLoading && posts.length === 0 ? (
          <div className="rounded-2xl border border-cyan-200/25 bg-slate-950/55 p-10 text-center text-sm text-cyan-100/80 backdrop-blur-md">
            Loading...
          </div>
        ) : posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {posts.map((post) => {
                const cardKey = `post-${post.id}`;
                return (
                  <BlogCard
                    key={cardKey}
                    id={post.id}
                    image={post.image}
                    category={post.category}
                    title={post.title}
                    description={post.description}
                    author={post.author}
                    date={formatPostDate(post.date)}
                    tag={post.tag}
                    readTime={post.readTime}
                    lampOn={lampOn}
                    showImage={Boolean(post.image) && !brokenImages[cardKey]}
                    onImageError={() => handleImageError(cardKey)}
                  />
                );
              })}
            </div>

            {hasMore && (
              <div className="text-center mt-8">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-full text-sm font-medium text-cyan-50 bg-slate-900/60 hover:bg-cyan-400/25 border border-cyan-200/35 hover:border-cyan-200/70 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoading ? 'Loading...' : 'View more'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-cyan-200/25 bg-slate-950/55 p-8 text-center text-sm text-cyan-100/75 backdrop-blur-md">
            ไม่พบบทความที่ตรงกับคำค้นหาหรือหมวดหมู่ที่เลือกครับ
          </div>
        )}
      </div>
    </section>
  );
}

export default ArticleSection;