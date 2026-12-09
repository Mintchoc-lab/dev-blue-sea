export default function HeroSection({ onNavigate }) {
  return (
    <section className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-3.5 sm:px-6 pb-24 sm:pb-20 select-none">
      <div className="w-full max-w-md sm:max-w-2xl rounded-2xl sm:rounded-3xl bg-[#02162e]/80 sm:bg-[#031b36]/60 border border-cyan-200/30 px-4 py-5 sm:px-8 sm:py-9 backdrop-blur-md shadow-[0_12px_36px_rgba(1,12,28,0.72)]">
        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-cyan-200 bg-cyan-400/15 border border-cyan-300/30 mb-3 sm:mb-4">
          Personal Blog &amp; Creative Notes
        </span>

        <h1 className="text-2xl sm:text-5xl font-extrabold leading-tight tracking-tight bg-linear-to-b from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(34,211,238,0.35)]">
          Welcome to Dev Blue Sea
        </h1>

        <p className="mt-2.5 sm:mt-4 text-xs sm:text-base font-normal leading-relaxed text-cyan-50/90 max-w-xl mx-auto">
          พื้นที่บันทึกการเรียนรู้ Full Stack Development, เทคนิคการทำเว็บ,
          UI ดีไซน์ และงานสร้างสรรค์แสนผ่อนคลายใต้ท้องทะเลลึก
        </p>

        <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate?.('blog')}
            className="w-full sm:w-auto px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold tracking-wide text-white bg-linear-to-b from-cyan-300/45 via-sky-500/50 to-blue-700/70 hover:from-cyan-200/55 hover:to-blue-600/75 border border-cyan-200/50 shadow-[0_0_18px_rgba(56,189,248,0.35)] transition cursor-pointer"
          >
            Explore Blog
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.('gallery')}
            className="w-full sm:w-auto px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold tracking-wide text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 backdrop-blur-sm transition cursor-pointer"
          >
            Visual Gallery
          </button>
        </div>
      </div>
    </section>
  );
}