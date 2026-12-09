const bubbles = [
  { id: 'b-1', left: 10, size: 7, duration: 10, delay: -1, drift: 12 },
  { id: 'b-2', left: 20, size: 11, duration: 13, delay: -5, drift: -14 },
  { id: 'b-3', left: 31, size: 5, duration: 8.5, delay: -2, drift: 10 },
  { id: 'b-4', left: 42, size: 13, duration: 14, delay: -8, drift: -12 },
  { id: 'b-5', left: 54, size: 8, duration: 11, delay: -4, drift: 14 },
  { id: 'b-6', left: 66, size: 10, duration: 12.5, delay: -7, drift: -11 },
  { id: 'b-7', left: 78, size: 6, duration: 9.5, delay: -3, drift: 11 },
  { id: 'b-8', left: 89, size: 12, duration: 13.5, delay: -6, drift: -15 },
];

export default function BubbleLayer({ lampOn = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      <style>{`
        @keyframes aquarium-bubble-rise {
          0% {
            transform: translate3d(0, 8vh, 0) scale(0.75);
            opacity: 0;
          }
          15% {
            opacity: 0.7;
          }
          50% {
            transform: translate3d(var(--drift, 12px), -45vh, 0) scale(1);
            opacity: 0.5;
          }
          85% {
            opacity: 0.2;
          }
          100% {
            transform: translate3d(calc(var(--drift, 12px) * -0.5), -105vh, 0) scale(1.15);
            opacity: 0;
          }
        }

        .animate-aquarium-bubble {
          animation: aquarium-bubble-rise var(--duration, 11s) linear var(--delay, 0s) infinite;
          will-change: transform, opacity;
        }
      `}</style>

      {bubbles.map((b) => (
        <span
          key={b.id}
          style={{
            left: `${b.left}%`,
            bottom: '-20px',
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--duration': `${b.duration}s`,
            '--delay': `${b.delay}s`,
            '--drift': `${b.drift}px`,
          }}
          className={`animate-aquarium-bubble absolute rounded-full border border-cyan-100/75 bg-gradient-to-br from-white/45 via-cyan-200/20 to-transparent shadow-[0_0_10px_rgba(165,243,252,0.45),inset_0_1px_2px_rgba(255,255,255,0.85)] ${
            lampOn ? 'opacity-65' : 'opacity-90'
          }`}
        />
      ))}
    </div>
  );
}