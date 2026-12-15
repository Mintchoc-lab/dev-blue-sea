import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
  tag = 'Note',
  readTime = '4 min read',
  lampOn = false,
  showImage = true,
  onImageError,
}) {
  const postPath = id !== undefined && id !== null ? `/posts/${id}` : '/';

  return (
    <Link
      to={postPath}
      aria-label={`อ่านบทความ: ${title}`}
      className={`group relative block overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-cyan-300/70 ${
        lampOn
          ? 'bg-linear-to-b from-cyan-950/45 via-slate-900/45 to-slate-950/65 hover:border-cyan-100/80 border-cyan-200/45 shadow-[0_12px_30px_rgba(2,12,27,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:-translate-y-1'
          : 'bg-linear-to-b from-slate-900/60 to-slate-950/80 hover:bg-slate-900/80 border-slate-500/35 hover:border-cyan-300/45 shadow-[0_10px_24px_rgba(2,12,27,0.5),inset_0_1px_1px_rgba(255,255,255,0.16)] hover:-translate-y-1'
      }`}
    >
      <div>
        {/* กรอบรูปปกบทความด้านบน */}
        <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-cyan-200/20 bg-linear-to-br from-cyan-900/60 via-sky-950/75 to-slate-950">
          {showImage && image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              onError={onImageError}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-mono text-cyan-200/65">
              &gt;&lt;((((&apos;&gt; Aquarium Note
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/55" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-cyan-200/10" />

          <span className="absolute left-3 top-3 px-2.5 py-0.5 rounded-full bg-slate-950/65 border border-cyan-200/45 text-[11px] text-cyan-100 font-medium backdrop-blur-md">
            {category}
          </span>

          <span className="absolute right-3 top-3 px-2 py-0.5 rounded-full bg-slate-950/55 border border-white/20 text-[10px] text-cyan-100/85 backdrop-blur-md">
            {tag}
          </span>
        </div>

        {/* เนื้อหาบทความ */}
        <div className="p-5 pb-1">
          <h3 className="text-base sm:text-lg font-semibold text-white leading-snug mb-2 group-hover:text-cyan-100 transition">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-cyan-100/75 leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      {/* ผู้เขียน วันที่ และเวลาอ่าน */}
      <div className="mx-5 mt-4 mb-5 pt-3 border-t border-cyan-200/15 flex items-center justify-between gap-2 text-xs text-cyan-200/75">
        <div className="flex items-center gap-2 truncate">
          <span className="font-medium text-cyan-100/90 truncate">{author}</span>
          <span>•</span>
          <span>{date}</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">{readTime}</span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 font-medium text-cyan-100 group-hover:translate-x-0.5 transition-transform">
          Read note
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}

export default BlogCard;