export default function AboutSection({ onBackHome }) {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-4 px-2 sm:px-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-2xl bg-[#041b30]/75 border border-cyan-300/35 p-5 sm:p-7 backdrop-blur-md shadow-[0_12px_32px_rgba(2,12,27,0.65),0_0_24px_rgba(34,211,238,0.12)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-0.5 text-[11px] font-mono tracking-wider text-cyan-200 uppercase">
              About Dev Blue Sea
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-white">
              เกี่ยวกับ Dev Blue Sea
            </h2>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 transition cursor-pointer"
          >
            Back to Home
          </button>
        </div>

        <p className="mt-3 text-sm sm:text-base text-cyan-100/85 leading-relaxed">
          Dev Blue Sea คือพื้นที่บันทึกการเรียนรู้ การเขียนเว็บ ดีไซน์ UI โทนกระจกใส และงานทดลองสร้างสรรค์ใต้ท้องทะเลลึก ตั้งใจให้เป็นมุมผ่อนคลายที่เปิดกว้างสำหรับคนที่ชอบเรียนรู้ วางแผน และสร้างสิ่งใหม่ๆ ไปด้วยกัน
        </p>
      </div>
    </div>
  );
}