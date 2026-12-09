import { Globe, Mail } from 'lucide-react';

// ไอคอน GitHub แบบ SVG สำหรับปุ่มลิงก์โซเชียล
function GitHubIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Component ส่วนท้ายเว็บ (Footer) ปรับโทนทะเลลึกให้เข้ากับ NavBar และเปลี่ยนแสงตามสถานะไฟ `lampOn`
export function Footer({
  lampOn = false,
  onNavigate,
  setActiveView,
}) {
  // พากลับไปหน้าแรก ('home') โดยเรียกใช้ callback ที่ Component แม่ส่งมา
  const goHome = (e) => {
    e.preventDefault();
    if (typeof onNavigate === 'function') {
      onNavigate('home');
    }
    if (typeof setActiveView === 'function') {
      setActiveView('home');
    }
  };

  return (
    <footer className="pointer-events-auto relative z-30 -mt-3 w-full shrink-0">
      {/* กล่องหลักของ Footer สลับระดับความสว่างและแสงเรืองสีขาวเมื่อเปิดไฟ (`lampOn`) */}
      <div
        className={`relative overflow-hidden w-full min-h-[48px] px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 backdrop-blur-xl border-t transition-all duration-500 ${
          lampOn
            ? 'bg-linear-to-t from-[#041424]/95 via-[#072136]/85 to-[#0b2f4a]/90 border-white/60 shadow-[0_-8px_28px_rgba(2,12,27,0.85),0_0_22px_rgba(255,255,255,0.28),inset_0_1px_1px_rgba(255,255,255,0.65)]'
            : 'bg-linear-to-t from-[#03101d]/95 via-[#051a2d]/90 to-[#072136]/85 border-cyan-300/30 shadow-[0_-8px_24px_rgba(2,12,27,0.9),inset_0_1px_1px_rgba(165,243,252,0.2)]'
        }`}
      >
        {/* ชั้นแสงสะท้อนบางๆ ด้านบนเพื่อให้ดูมีมิติเหมือนผิวน้ำ */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-cyan-200/15 via-sky-300/5 to-transparent"
        />

        {/* ฝั่งซ้าย: ข้อความชวนติดต่อและปุ่มลิงก์ช่องทางติดต่อ */}
        <div className="relative z-10 flex items-center gap-3 text-xs text-cyan-100/90">
          <span className="font-medium drop-shadow-[0_1px_2px_rgba(2,12,27,0.85)]">
            Get in touch
          </span>

          {/* กลุ่มปุ่มไอคอนลิงก์ไปยัง GitHub, Website และ Email */}
          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/Mintchoc-lab"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-1.5 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 text-cyan-50 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://example.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="p-1.5 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 text-cyan-50 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:greenmintsweets@gmail.com"
              aria-label="Email"
              className="p-1.5 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 text-cyan-50 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* ฝั่งขวา: ลิงก์กลับหน้า Home ที่คำว่า Dev Blue Sea และปีลิขสิทธิ์ */}
        <div className="relative z-10 flex items-center gap-3 text-xs text-cyan-100/85">
          <a
            href="#home"
            onClick={goHome}
            title="กลับไปหน้าแรก (Home)"
            className="text-cyan-50 hover:text-white underline-offset-4 hover:underline drop-shadow-[0_1px_2px_rgba(2,12,27,0.85)] transition cursor-pointer"
          >
            Dev Blue Sea
          </a>
          <span className="opacity-50">•</span>
          <span className="drop-shadow-[0_1px_2px_rgba(2,12,27,0.85)]">
            2026
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;