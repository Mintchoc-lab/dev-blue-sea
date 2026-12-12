export default function GallerySection({ onBackHome }) {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-4 px-2">
      <div className="flex items-center justify-between w-full max-w-5xl rounded-2xl bg-cyan-950/55 border border-cyan-200/30 px-4 py-2.5 backdrop-blur-md">
        <div>
          <h2 className="text-sm font-semibold text-cyan-50">
            Deep Sea ASCII Visuals
          </h2>
          <p className="text-xs text-cyan-200/70">
            ASCII fish, coral &amp; rock inside aquarium glass
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 transition cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}