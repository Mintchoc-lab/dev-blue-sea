import logo from "../assets/hh..svg";
import menuIcon from "../assets/Vector.svg";

function NavBar() {
  return (
    <header className="max-w-[1440px] mx-auto px-4 md:px-[120px]">
      <nav className="relative overflow-hidden w-full rounded-full bg-gradient-to-b from-white/40 via-white/15 to-[#08263a]/50 backdrop-blur-xl border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_2px_2px_rgba(255,255,255,0.85),inset_0_-2px_6px_rgba(0,0,0,0.2)] px-6 md:px-10 h-14 md:h-[74px] flex items-center justify-between">
        {/* แถบเงาแก้ววาวด้านบน */}
        <div className="pointer-events-none absolute inset-x-4 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/35 to-transparent" />

        <a href="#" className="relative z-10 flex items-center">
          <img
            src={logo}
            alt="hh. logo"
            className="w-[22.67px] h-[11.95px] md:w-[41.56px] md:h-[21.91px] brightness-0 invert drop-shadow"
          />
        </a>

        <div className="relative z-10 hidden md:flex items-center gap-3">
          {/* ปุ่ม Log in แก้วใส */}
          <button className="relative overflow-hidden px-7 py-2 rounded-full bg-gradient-to-b from-white/30 to-white/10 hover:from-white/40 hover:to-white/20 border border-white/60 text-white text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.8)] transition cursor-pointer">
            Log in
          </button>

          {/* ปุ่ม Sign up ฟ้าเงาวาว (Aqua Glossy) */}
          <button className="relative overflow-hidden px-7 py-2 rounded-full bg-gradient-to-b from-[#d0f2ff] via-[#5cc6f2] to-[#1d8ec4] hover:brightness-110 border border-white/85 text-[#052338] text-sm font-semibold shadow-[0_4px_15px_rgba(125,211,252,0.5),inset_0_2px_1px_rgba(255,255,255,0.95)] transition cursor-pointer">
            Sign up
          </button>
        </div>

        <button
          aria-label="Open menu"
          className="relative z-10 md:hidden w-6 h-6 flex items-center justify-center"
        >
          <img
            src={menuIcon}
            alt="Menu"
            className="w-[18px] h-[12px] brightness-0 invert"
          />
        </button>
      </nav>
    </header>
  );
}

export default NavBar;
