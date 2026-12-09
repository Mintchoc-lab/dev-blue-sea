import { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { blogPosts } from '../data/blogPosts'; // ข้อมูลบทความทั้งหมด แยกไว้ที่ src/data/blogPosts.js
import { BlogCard } from './BlogCard'; // Card แสดงบทความ รับค่าผ่าน Props

// แก้รายชื่อหมวดหมู่ที่จุดเดียว (Desktop และ Mobile จะอัปเดตตามอัตโนมัติ)
const categories = ['General', 'Highlight', 'Study Plan', 'Aquarium & Art'];

export function ArticleSection({ lampOn = false }) {
  // 'General' = แสดงทุกบทความเมื่อเปิดหน้าเว็บครั้งแรก
  const [activeCategory, setActiveCategory] = useState('General');
  const [searchQuery, setSearchQuery] = useState('');
  // เก็บ id บทความที่โหลดรูปไม่ขึ้น เพื่อสลับไปแสดงภาพสำรอง
  const [brokenImages, setBrokenImages] = useState({});

  // ค้นหาจากทุกหมวดก่อนเมื่อมีคำค้นหา; ถ้าไม่มีให้กรองตาม activeCategory
  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return blogPosts.filter((article) => {
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        (article.description && article.description.toLowerCase().includes(q)) ||
        (article.tag && article.tag.toLowerCase().includes(q)) ||
        (article.author && article.author.toLowerCase().includes(q)) ||
        article.category.toLowerCase().includes(q);

      if (q) return matchesSearch;
      if (activeCategory === 'General') return true;
      return article.category === activeCategory;
    });
  }, [activeCategory, searchQuery]);

  const handleImageError = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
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

        {/* แถบ Filter + Search (ปรับธีมตามสถานะไฟฉาย lampOn) */}
        <div
          className={`rounded-2xl p-3.5 sm:p-4 border backdrop-blur-xl transition-all duration-500 mb-6 ${
            lampOn
              ? 'bg-cyan-950/35 border-cyan-200/50 shadow-[0_8px_24px_rgba(2,12,27,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]'
              : 'bg-slate-950/55 border-slate-400/35 shadow-[0_8px_20px_rgba(2,12,27,0.55),inset_0_1px_1px_rgba(255,255,255,0.16)]'
          }`}
        >
          {/* Desktop: Render ปุ่มหมวดหมู่ด้วย Array.map() */}
          <div className="hidden md:flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                      isActive
                        ? 'bg-linear-to-b from-cyan-300/35 to-sky-500/20 border-cyan-100/80 text-white shadow-[0_0_16px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.65)]'
                        : 'bg-white/5 hover:bg-cyan-400/15 border-cyan-200/20 text-cyan-100/80 hover:text-white'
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาโน้ตหรือแผนการเรียน..."
                className="w-full pl-10 pr-4 py-2 rounded-full text-xs sm:text-sm text-cyan-50 placeholder:text-cyan-200/45 bg-slate-900/50 border border-cyan-200/30 focus:outline-none focus:border-cyan-200/75 transition"
              />
            </div>
          </div>

          {/* Mobile: Render ตัวเลือกหมวดหมู่ด้วย Array.map() */}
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
                onChange={(e) => setSearchQuery(e.target.value)}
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
                onChange={(e) => setActiveCategory(e.target.value)}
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

        {/* Grid การ์ดบทความ: ปรับจำนวนคอลัมน์บนจอใหญ่ได้ที่ md:grid-cols-2 / lg:grid-cols-3 */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Render BlogCard ด้วย Array.map() และส่งข้อมูลผ่าน Props */}
            {filteredArticles.map((post) => (
              <BlogCard
                key={post.id}
                image={post.image}
                category={post.category}
                title={post.title}
                description={post.description}
                author={post.author}
                date={post.date}
                tag={post.tag}
                readTime={post.readTime}
                lampOn={lampOn}
                showImage={Boolean(post.image) && !brokenImages[post.id]}
                onImageError={() => handleImageError(post.id)}
              />
            ))}
          </div>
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