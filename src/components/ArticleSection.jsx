import { useMemo, useState } from 'react';
import { Search, Sparkles, ArrowUpRight } from 'lucide-react';

const categories = ['Highlight', 'Study Plan', 'Aquarium & Art', 'General'];

const sampleArticles = [
  {
    id: 1,
    category: 'Highlight',
    tag: 'Study & Focus',
    title: 'จัดตารางอ่านหนังสือแบบชิวๆ แต่เก็บครบทุกหัวข้อ',
    excerpt:
      'เทคนิคแบ่งช่วงโฟกัสสั้นๆ สลับกับการพักสายตาดูตู้ปลา ช่วยให้เรียนได้ต่อเนื่องโดยไม่รู้สึกเหนื่อยล้าเกินไป',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    readTime: '4 min read',
  },
  {
    id: 2,
    category: 'Study Plan',
    tag: 'Planner',
    title: 'วางแผนการเรียนรายสัปดาห์สไตล์ Minimal & Calm',
    excerpt:
      'วิธีจัดลำดับสิ่งที่ต้องทำในแต่ละวันแบบไม่ยัดเยียด พร้อมเผื่อเวลาว่างสำหรับทบทวนและดูแลตัวเอง',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    readTime: '5 min read',
  },
  {
    id: 3,
    category: 'Aquarium & Art',
    tag: 'Tankfish & UI',
    title: 'แรงบันดาลใจแต่งตู้ปลา ASCII และแสงสีน้ำเงินลึก',
    excerpt:
      'จับคู่โทนสีน้ำทะเล แสงสะท้อนบนผิวน้ำ และตัวอักษร ASCII ให้กลายเป็นพื้นที่พักใจบนหน้าจอ',
    image:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80',
    readTime: '3 min read',
  },
];

export function ArticleSection({ lampOn = false }) {
  const [activeCategory, setActiveCategory] = useState('Highlight');
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState({});

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sampleArticles.filter((article) => {
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tag.toLowerCase().includes(q) ||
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
        {/* ส่วนหัว */}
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

        {/* แถบ Filter + Search แบบบางใสสไตล์ Frutiger Aero */}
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
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                      isActive
                        ? 'bg-linear-to-b from-cyan-300/35 to-sky-500/20 border-cyan-100/80 text-white shadow-[0_0_16px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.65)]'
                        : 'bg-white/5 hover:bg-cyan-400/15 border-cyan-200/20 text-cyan-100/80 hover:text-white'
                    }`}
                  >
                    {cat}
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
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-cyan-50">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* การ์ดบทความ 3 คอลัมน์ */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {filteredArticles.map((article) => {
              const showImage = Boolean(article.image) && !brokenImages[article.id];

              return (
                <article
                  key={article.id}
                  className={`group relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${
                    lampOn
                      ? 'bg-linear-to-b from-cyan-950/45 via-slate-900/45 to-slate-950/65 hover:border-cyan-100/80 border-cyan-200/45 shadow-[0_12px_30px_rgba(2,12,27,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:-translate-y-1'
                      : 'bg-linear-to-b from-slate-900/60 to-slate-950/80 hover:bg-slate-900/80 border-slate-500/35 hover:border-cyan-300/45 shadow-[0_10px_24px_rgba(2,12,27,0.5),inset_0_1px_1px_rgba(255,255,255,0.16)] hover:-translate-y-1'
                  }`}
                >
                  <div>
                    {/* กรอบรูปปกบทความด้านบน */}
                    <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-cyan-200/20 bg-linear-to-br from-cyan-900/60 via-sky-950/75 to-slate-950">
                      {showImage ? (
                        <img
                          src={article.image}
                          alt={article.title}
                          loading="lazy"
                          onError={() => handleImageError(article.id)}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs font-mono text-cyan-200/65">
                          &gt;&lt;((((&apos;&gt; Aquarium Note
                        </div>
                      )}

                      {/* ไฮไลต์แสงขอบบนสไตล์กระจกใส */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/55" />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-cyan-200/10" />

                      <span className="absolute left-3 top-3 px-2.5 py-0.5 rounded-full bg-slate-950/65 border border-cyan-200/45 text-[11px] text-cyan-100 font-medium backdrop-blur-md">
                        {article.category}
                      </span>

                      <span className="absolute right-3 top-3 px-2 py-0.5 rounded-full bg-slate-950/55 border border-white/20 text-[10px] text-cyan-100/85 backdrop-blur-md">
                        {article.tag}
                      </span>
                    </div>

                    {/* เนื้อหาบทความ */}
                    <div className="p-5 pb-1">
                      <h3 className="text-base sm:text-lg font-semibold text-white leading-snug mb-2 group-hover:text-cyan-100 transition">
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-cyan-100/75 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mx-5 mt-4 mb-5 pt-3 border-t border-cyan-200/15 flex items-center justify-between text-xs text-cyan-200/75">
                    <span>{article.readTime}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-cyan-100 group-hover:translate-x-0.5 transition-transform">
                      Read note
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              )
            })}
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