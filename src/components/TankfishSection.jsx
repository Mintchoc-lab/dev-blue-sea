export default function TankfishSection({ onBackHome }) {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-4 px-2 sm:px-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-2xl bg-[#041b30]/75 border border-cyan-300/35 p-5 sm:p-7 backdrop-blur-md shadow-[0_12px_32px_rgba(2,12,27,0.65),0_0_24px_rgba(34,211,238,0.14)] text-cyan-50">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-0.5 text-[11px] font-mono tracking-wider text-cyan-200 uppercase">
              Tankfish Studio • Draft
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-white">
              Tankfish — ออกแบบตู้ปลาของคุณเอง
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-cyan-100/80">
              พื้นที่ทดลองจัดตู้ปลาสไตล์ ASCII เลือกปลา ปะการัง และบรรยากาศใต้น้ำ (กำลังพัฒนาฟีเจอร์แต่งตู้)
            </p>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 transition cursor-pointer shrink-0"
          >
            Back to Home
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-dashed border-cyan-300/25 bg-cyan-950/35 p-4 text-xs sm:text-sm text-cyan-100/75">
          โซนเครื่องมือแต่งตู้ปลา (เลือกชนิดปลา / ปะการัง / โทนแสง / บันทึกตู้) จะมาอยู่ในส่วนนี้เมื่อพร้อมใช้งานครับ
        </div>
      </div>
    </div>
  );
}