export default function SeaBackdrop({ lampOn = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <style>{`
        @keyframes gentle-surface-drift {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.72;
          }
          50% {
            transform: translate3d(16px, 6px, 0) scale(1.04);
            opacity: 0.92;
          }
        }

        @keyframes soft-reef-glow {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.45;
          }
          50% {
            transform: translate3d(-12px, -8px, 0) scale(1.06);
            opacity: 0.68;
          }
        }

        .animate-gentle-surface {
          animation: gentle-surface-drift 12s ease-in-out infinite;
        }

        .animate-soft-reef {
          animation: soft-reef-glow 11s ease-in-out infinite;
        }
      `}</style>

      {/* พื้นน้ำทะเลไล่ระดับแบบนุ่มลึก */}
      <div
        className={`absolute inset-0 transition-all duration-700 ${
          lampOn
            ? 'bg-gradient-to-b from-sky-500/45 via-cyan-800/55 to-slate-950/85'
            : 'bg-gradient-to-b from-cyan-950/60 via-slate-950/80 to-[#020b18]'
        }`}
      />

      {/* แสงแดดส่องจากผิวน้ำด้านบนแบบฟุ้งนุ่ม ไม่เป็นแท่ง */}
      <div
        className={`animate-gentle-surface absolute -top-24 left-[12%] h-[62vh] w-[42vw] rounded-full blur-3xl transition-opacity duration-700 ${
          lampOn
            ? 'bg-[radial-gradient(ellipse_at_top,rgba(224,242,254,0.42)_0%,rgba(56,189,248,0.18)_48%,transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.16)_0%,rgba(14,116,144,0.08)_50%,transparent_75%)]'
        }`}
      />
      <div
        style={{ animationDelay: '-5s' }}
        className={`animate-gentle-surface absolute -top-28 right-[14%] h-[56vh] w-[36vw] rounded-full blur-3xl transition-opacity duration-700 ${
          lampOn
            ? 'bg-[radial-gradient(ellipse_at_top,rgba(186,230,253,0.32)_0%,rgba(45,212,191,0.12)_50%,transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12)_0%,transparent_72%)]'
        }`}
      />

      {/* สีสันละมุนโทนทะเล/ปะการังด้านล่างแบบฟุ้งเบาๆ */}
      <div
        className={`animate-soft-reef absolute -bottom-24 left-[8%] h-72 w-72 rounded-full blur-3xl ${
          lampOn ? 'bg-teal-300/20' : 'bg-teal-500/10'
        }`}
      />
      <div
        style={{ animationDelay: '-4s' }}
        className={`animate-soft-reef absolute -bottom-20 right-[12%] h-72 w-72 rounded-full blur-3xl ${
          lampOn ? 'bg-rose-300/15' : 'bg-pink-500/8'
        }`}
      />
    </div>
  );
}