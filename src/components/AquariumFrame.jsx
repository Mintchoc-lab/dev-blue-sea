import BubbleLayer from './BubbleLayer';
import SeaBackdrop from './SeaBackdrop';
import DiverFlashlight from './DiverFlashlight';

// กรอบพื้นที่ตู้ปลาหลัก ปรับให้ขยายเต็มความกว้างหน้าจอระหว่าง NavBar และ Footer (ไม่มีปลาว่าย)
export default function AquariumFrame({ lampOn = false, children }) {
  return (
    <main className="relative flex-1 min-h-0 w-full flex flex-col">
      {/* พื้นที่ตู้ปลาเต็มจอ: ตัด padding ข้างและขอบกรอบออกเพื่อให้กลืนเต็มพื้นที่ */}
      <div
        className={`relative flex-1 min-h-0 w-full overflow-hidden rounded-none transition-all duration-500 ${lampOn
            ? 'bg-cyan-950/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),inset_0_0_36px_rgba(165,243,252,0.16)]'
            : 'bg-slate-950/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),inset_0_0_28px_rgba(8,47,73,0.4)]'
          }`}
      >
        {/* ฉากน้ำทะเล ลำแสงแดด และสีสันด้านใน */}
        <SeaBackdrop lampOn={lampOn} />

        {/* เลเยอร์ตกแต่งแสงสะท้อนผิวน้ำและขอบข้างแบบนุ่มๆ (ไม่เลื่อนตาม Scroll) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {/* แสงสะท้อนผิวน้ำด้านบน */}
          <div
            className={`absolute inset-x-0 top-0 h-44 transition-opacity duration-500 ${lampOn
                ? 'bg-linear-to-b from-white/25 via-cyan-200/12 to-transparent opacity-100'
                : 'bg-linear-to-b from-cyan-200/10 to-transparent opacity-60'
              }`}
          />

          {/* แสงขอบซ้าย-ขวาแบบกระจกโค้ง */}
          <div className="absolute inset-y-0 left-0 w-10 bg-linear-to-r from-white/10 via-cyan-200/5 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-10 bg-linear-to-l from-white/10 via-cyan-200/5 to-transparent" />
        </div>

        {/* ฟองอากาศลอยขึ้น */}
        <BubbleLayer lampOn={lampOn} />

        {/* ลูกเล่นแสงไฟฉายส่องใต้น้ำตอนปิดไฟ */}
        <DiverFlashlight lampOn={lampOn} />

        {/* เลเยอร์เนื้อหา: เลื่อนอ่านได้เฉพาะส่วนนี้ */}
        <div className="relative z-10 h-full overflow-y-auto px-6 sm:px-10 lg:px-16 py-8 pb-24">
          {children}
        </div>
      </div>
    </main>
  );
}