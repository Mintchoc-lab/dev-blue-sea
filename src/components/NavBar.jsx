import { useState } from 'react';

// ไอคอนรูปบ้านสำหรับเมนู Home
function HomeIcon() {
  return (
    <svg className="w-4 h-4 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </svg>
  );
}

// ไอคอนแว่นขยายสำหรับปุ่มค้นหา
function SearchIcon() {
  return (
    <svg className="w-4 h-4 text-cyan-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

// ไอคอนรูปคนสำหรับปุ่ม Login
function UserIcon() {
  return (
    <svg className="w-4 h-4 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
    </svg>
  );
}

// ไอคอนหลอดไฟสำหรับสวิตช์เปิด-ปิดไฟ โดยเปลี่ยนสีและแสงเรืองตามสถานะ `on`
function BulbIcon({ on }) {
  return (
    <svg
      className={`w-3.5 h-3.5 transition-all duration-300 ${
        on
          ? 'text-sky-900 drop-shadow-[0_0_4px_rgba(255,255,255,0.95)]'
          : 'text-slate-400'
      }`}
      viewBox="0 0 24 24"
      fill={on ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}

// โลโก้ปลา ASCII ที่ขยับดุ๊กดิ๊กได้เมื่อคลิก
function FishLogoIcon() {
  const [isWiggling, setIsWiggling] = useState(false);

  // ทริกเกอร์แอนิเมชันขยับปลาและรีเซ็ตให้กดซ้ำต่อเนื่องได้
  const handleWiggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setIsWiggling(false);
    requestAnimationFrame(() => {
      setIsWiggling(true);
    });

    window.clearTimeout(handleWiggle.timerId);
    handleWiggle.timerId = window.setTimeout(() => {
      setIsWiggling(false);
    }, 650);
  };

  return (
    <>
      <style>{`
        @keyframes fish-wiggle {
          0% { transform: translate(0, 0) rotate(0deg) scale(1); }
          20% { transform: translate(4px, -2px) rotate(8deg) scale(1.08); }
          45% { transform: translate(-3px, 2px) rotate(-7deg) scale(1.05); }
          70% { transform: translate(3px, 1px) rotate(5deg) scale(1.03); }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); }
        }
        .animate-fish-wiggle {
          animation: fish-wiggle 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      <button
        type="button"
        onClick={handleWiggle}
        title="คลิกเพื่อให้ปลาขยับ"
        aria-label="คลิกเพื่อให้ปลาขยับ"
        className="flex items-center justify-center cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
      >
        <pre
          aria-hidden="true"
          className={`font-mono text-[8px] md:text-[9px] leading-[1.05] text-cyan-50 drop-shadow-[0_0_8px_rgba(103,232,249,0.8)] select-none whitespace-pre ${
            isWiggling ? 'animate-fish-wiggle' : ''
          }`}
        >
          {` ><(((('> `}
        </pre>
      </button>
    </>
  );
}

// ไอคอนปุ่มเมนูมือถือ สลับระหว่างขีด 3 เส้นกับกากบาทตามสถานะ `open`
function MenuIcon({ open }) {
  if (open) {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6L6 18M6 6l12 12" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

// Component แถบนำทางหลักของเว็บ จัดการเมนู ลิงก์เปลี่ยนหน้า และสวิตช์เปิด-ปิดไฟ
export default function NavBar({
  lampOn = true,
  setLampOn = () => {},
  activeView = 'home',
  onNavigate,
  setActiveView,
}) {
  const [activeMenu, setActiveMenu] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);

  // ส่งคำสั่งเปลี่ยนหน้าไปยัง callback ที่ Component แม่ส่งมา
  const navigateTo = (view) => {
    if (typeof onNavigate === 'function') {
      onNavigate(view);
    }
    if (typeof setActiveView === 'function') {
      setActiveView(view);
    }
  };

  // รายการเมนูหลักบน Navbar (4 เมนู: Home, Blog, Tankfish, About)
  const navItems = [
    { name: 'Home', view: 'home', href: '#home', icon: <HomeIcon /> },
    { name: 'Blog', view: 'blog', href: '#blog' },
    { name: 'Tankfish', view: 'tankfish', href: '#tankfish' },
    { name: 'About', view: 'about', href: '#about' },
  ];

  // หาชื่อเมนูที่กำลังแอคทีฟอยู่จาก `activeView` ก่อน แล้วจึง fallback ไปใช้ `activeMenu`
  const viewToMenuMap = {
    home: 'Home',
    blog: 'Blog',
    tankfish: 'Tankfish',
    about: 'About',
  };
  const currentMenu = viewToMenuMap[activeView] || activeMenu;

  // อัปเดตเมนูที่เลือก และเปลี่ยนหน้าผ่าน state หากเมนูนั้นกำหนด `view` ไว้
  const handleSelectItem = (e, item) => {
    setActiveMenu(item.name);
    if (item.view) {
      e.preventDefault();
      navigateTo(item.view);
    }
  };

  // พากลับไปหน้าแรกและตั้งเมนูที่เลือกเป็น Home
  const goHome = (e) => {
    e.preventDefault();
    setActiveMenu('Home');
    navigateTo('home');
  };

  return (
    <header className="relative z-30 w-full">
      <nav className="relative overflow-hidden w-full grid grid-cols-[auto_1fr_auto] lg:flex lg:items-center lg:justify-between items-center gap-2 px-4 sm:px-6 lg:px-8 py-2.5 bg-linear-to-b from-[#0b2f4a]/90 via-[#072136]/85 to-[#041424]/95 backdrop-blur-xl border-b border-cyan-300/35 shadow-[0_8px_28px_rgba(2,12,27,0.85),0_0_24px_rgba(34,211,238,0.18),inset_0_1px_1px_rgba(165,243,252,0.28)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-cyan-200/15 via-sky-300/5 to-transparent"
        />

        {/* ซ้ายบน mobile: ปุ่มโลโก้ปลา | บน lg+: โลโก้ + ชื่อเว็บ */}
        <div className="relative z-10 flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-full bg-linear-to-b from-cyan-300/30 via-sky-500/20 to-blue-800/35 border border-cyan-200/50 shadow-[0_0_18px_rgba(34,211,238,0.32),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:scale-105 hover:brightness-110 transition shrink-0">
            <FishLogoIcon />
          </div>

          <a href="#home" onClick={goHome} className="hidden lg:flex items-center min-w-0 group">
            <span className="text-xl xl:text-2xl font-bold tracking-wide bg-linear-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(8,47,73,0.9)] whitespace-nowrap leading-tight">
              Dev Blue Sea
            </span>
          </a>
        </div>

        {/* กลางบน mobile: ชื่อเว็บอยู่กึ่งกลางพอดี */}
        <a
          href="#home"
          onClick={goHome}
          className="relative z-10 flex lg:hidden items-center justify-center text-center min-w-0 px-1"
        >
          <span className="text-base sm:text-xl font-bold tracking-wide bg-linear-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(8,47,73,0.9)] truncate max-w-full leading-tight">
            Dev Blue Sea
          </span>
        </a>

        {/* รายการเมนูนำทางสำหรับหน้าจอขนาดใหญ่ (lg ขึ้นไป) */}
        <ul className="hidden lg:flex items-center gap-2 xl:gap-4 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = currentMenu === item.name;
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleSelectItem(e, item)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-linear-to-b from-cyan-400/30 to-sky-600/30 border border-cyan-200/55 text-white shadow-[0_0_14px_rgba(34,211,238,0.28),inset_0_1px_1px_rgba(255,255,255,0.35)]'
                      : 'text-cyan-100/80 hover:text-white hover:bg-cyan-400/10'
                  }`}
                >
                  {item.icon && item.icon}
                  <span>{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* ปุ่มฝั่งขวา: ค้นหา, Login, Sign Up, สวิตช์ไฟ และปุ่มเมนูมือถือ */}
        <div className="relative z-10 flex items-center justify-end gap-2 sm:gap-2.5 md:gap-3 shrink-0">
          <button
            type="button"
            aria-label="Search"
            className="hidden sm:inline-flex p-2 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition cursor-pointer"
          >
            <SearchIcon />
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/20 to-sky-900/30 hover:from-cyan-400/30 hover:to-sky-700/35 border border-cyan-300/40 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition cursor-pointer whitespace-nowrap"
            >
              <UserIcon />
              <span>Login</span>
            </button>

            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/20 to-sky-900/30 hover:from-cyan-400/30 hover:to-sky-700/35 border border-cyan-300/40 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition cursor-pointer whitespace-nowrap"
            >
              Sign Up
            </button>
          </div>

          {/* สวิตช์เปิด-ปิดไฟตู้ปลา */}
          <button
            type="button"
            role="switch"
            aria-checked={lampOn}
            onClick={() => setLampOn(!lampOn)}
            title={lampOn ? 'ปิดไฟตู้ปลา (Turn Off Light)' : 'เปิดไฟตู้ปลา (Turn On Light)'}
            aria-label="Toggle Aquarium Light"
            className={`group relative inline-flex items-center justify-between h-8 w-16 sm:w-[70px] rounded-full p-1 border transition-all duration-300 cursor-pointer select-none ${
              lampOn
                ? 'bg-linear-to-r from-cyan-500/70 via-sky-500/75 to-cyan-300/55 border-white/80 shadow-[0_0_16px_rgba(255,255,255,0.45),0_0_10px_rgba(34,211,238,0.4),inset_0_1px_1px_rgba(255,255,255,0.75)]'
                : 'bg-[#03101d]/90 border-cyan-900/70 hover:border-cyan-700/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]'
            }`}
          >
            <span
              className={`text-[10px] font-bold tracking-wider uppercase px-1.5 transition-colors duration-300 ${
                lampOn ? 'order-1 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]' : 'order-2 text-cyan-200/50'
              }`}
            >
              {lampOn ? 'ON' : 'OFF'}
            </span>
            <span
              className={`flex items-center justify-center h-6 w-6 shrink-0 rounded-full transition-all duration-300 ${
                lampOn
                  ? 'order-2 bg-linear-to-b from-white via-slate-50 to-cyan-100 shadow-[0_0_12px_rgba(255,255,255,0.95),0_0_6px_rgba(255,255,255,0.8)]'
                  : 'order-1 bg-linear-to-b from-slate-700 to-slate-900 border border-cyan-500/20 shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
              }`}
            >
              <BulbIcon on={lampOn} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 transition cursor-pointer"
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* เมนูแบบเลื่อนลงสำหรับหน้าจอมือถือ */}
      {mobileOpen && (
        <div className="lg:hidden mx-auto max-w-7xl mt-2 p-4 rounded-2xl bg-[#04182b]/95 backdrop-blur-md border border-cyan-300/35 shadow-[0_10px_25px_rgba(2,12,27,0.75)] text-white">
          <ul className="flex flex-col gap-2 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = currentMenu === item.name;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      handleSelectItem(e, item);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl transition ${
                      isActive
                        ? 'bg-cyan-500/25 border border-cyan-300/50 text-white'
                        : 'text-cyan-100/85 hover:bg-cyan-400/10'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {item.icon}
                      {item.name}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ปุ่ม Login และ Sign Up สำหรับหน้าจอมือถือ */}
          <div className="mt-3 pt-3 border-t border-cyan-300/25 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                // เพิ่มโค้ดเปิดหน้า/Modal Login ได้ที่นี่
                setMobileOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/20 to-sky-900/30 hover:from-cyan-400/30 hover:to-sky-700/35 border border-cyan-300/40 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition cursor-pointer"
            >
              <UserIcon />
              <span>Login</span>
            </button>

            <button
              type="button"
              onClick={() => {
                // เพิ่มโค้ดเปิดหน้า/Modal Sign Up ได้ที่นี่
                setMobileOpen(false);
              }}
              className="flex items-center justify-center px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-linear-to-b from-cyan-400/45 to-sky-600/55 hover:from-cyan-300/55 hover:to-sky-500/65 border border-cyan-200/65 shadow-[0_0_14px_rgba(34,211,238,0.28),inset_0_1px_1px_rgba(255,255,255,0.4)] transition cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}