import {
  FileText,
  FolderKanban,
  UserCircle,
  Bell,
  KeyRound,
  ArrowLeft,
  Shield,
} from "lucide-react";
import SeaBackdrop from "./SeaBackdrop";
import BubbleLayer from "./BubbleLayer";

const ADMIN_NAV_ITEMS = [
  { id: "articles", label: "Article management", path: "/admin/articles", icon: FileText },
  { id: "categories", label: "Category management", path: "/admin/categories", icon: FolderKanban },
  { id: "profile", label: "Profile", path: "/admin/profile", icon: UserCircle },
  { id: "notifications", label: "Notification", path: "/admin/notifications", icon: Bell },
  { id: "reset-password", label: "Reset password", path: "/admin/reset-password", icon: KeyRound },
];

function BulbIcon({ on }) {
  return (
    <svg
      className={`w-3.5 h-3.5 transition-all duration-300 ${
        on
          ? "text-sky-900 drop-shadow-[0_0_4px_rgba(255,255,255,0.95)]"
          : "text-slate-400"
      }`}
      viewBox="0 0 24 24"
      fill={on ? "currentColor" : "none"}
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

const liquidGlassPanelStyle = {
  background:
    "linear-gradient(155deg, rgba(255, 255, 255, 0.8) 0%, rgba(240, 253, 250, 0.58) 52%, rgba(224, 242, 254, 0.48) 100%)",
  backdropFilter: "blur(24px) saturate(175%)",
  WebkitBackdropFilter: "blur(24px) saturate(175%)",
  boxShadow:
    "0 22px 48px rgba(2, 12, 27, 0.3), 0 4px 18px rgba(14, 116, 144, 0.16), inset 0 1.5px 1px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(255, 255, 255, 0.45)",
};

export function AdminLayout({
  activeTab = "articles",
  onNavigate,
  onBackToBlog,
  toastMessage = "",
  lampOn = false,
  setLampOn = () => {},
  children,
}) {
  return (
    <div className="min-h-screen w-full text-slate-900 flex flex-col relative overflow-x-clip bg-[#021226]">
      {/* พื้นหลังชุดเดียวกับหน้าสมาชิก (SeaBackdrop + BubbleLayer) แบบคลุมเต็มจอ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <SeaBackdrop lampOn={lampOn} />
        <BubbleLayer lampOn={lampOn} />
      </div>

      {/* Topbar สไตล์เดียวกับฝั่ง Member + สวิตช์ไฟตู้ปลา */}
      <header className="sticky top-0 z-30 w-full">
        <nav className="relative w-full px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 bg-linear-to-b from-[#0b2f4a]/90 via-[#072136]/85 to-[#041424]/95 backdrop-blur-xl border-b border-cyan-300/35 shadow-[0_8px_28px_rgba(2,12,27,0.85),0_0_24px_rgba(34,211,238,0.18),inset_0_1px_1px_rgba(165,243,252,0.28)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-cyan-200/15 via-sky-300/5 to-transparent"
          />

          {/* ซ้าย: ป้าย ADMIN WORKSPACE แยกเด่นชัดเหนือชื่อ Dev Blue Sea */}
          <div className="relative z-10 flex flex-col items-start gap-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-[0.14em] uppercase bg-cyan-400/20 text-cyan-200 border border-cyan-300/45 shadow-[0_0_12px_rgba(34,211,238,0.22)]">
              <Shield className="w-3 h-3 text-cyan-300" />
              <span>ADMIN WORKSPACE</span>
            </span>

            <span className="text-lg sm:text-xl font-bold tracking-wide bg-linear-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(8,47,73,0.9)] leading-tight truncate">
              Dev Blue Sea
            </span>
          </div>

          {/* ขวา: สวิตช์เปิด-ปิดไฟตู้ปลา + ปุ่มกลับหน้าบล็อก */}
          <div className="relative z-10 flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={lampOn}
              onClick={() => setLampOn(!lampOn)}
              title={
                lampOn
                  ? "ปิดไฟตู้ปลา (Turn Off Light)"
                  : "เปิดไฟตู้ปลา (Turn On Light)"
              }
              aria-label="Toggle Aquarium Light"
              className={`group relative inline-flex items-center justify-between h-8 w-16 sm:w-[70px] rounded-full p-1 border transition-all duration-300 cursor-pointer select-none ${
                lampOn
                  ? "bg-linear-to-r from-cyan-500/70 via-sky-500/75 to-cyan-300/55 border-white/80 shadow-[0_0_16px_rgba(255,255,255,0.45),0_0_10px_rgba(34,211,238,0.4),inset_0_1px_1px_rgba(255,255,255,0.75)]"
                  : "bg-[#03101d]/90 border-cyan-900/70 hover:border-cyan-700/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]"
              }`}
            >
              <span
                className={`text-[10px] font-bold tracking-wider uppercase px-1.5 transition-colors duration-300 ${
                  lampOn
                    ? "order-1 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]"
                    : "order-2 text-cyan-200/50"
                }`}
              >
                {lampOn ? "ON" : "OFF"}
              </span>
              <span
                className={`flex items-center justify-center h-6 w-6 shrink-0 rounded-full transition-all duration-300 ${
                  lampOn
                    ? "order-2 bg-linear-to-b from-white via-slate-50 to-cyan-100 shadow-[0_0_12px_rgba(255,255,255,0.95),0_0_6px_rgba(255,255,255,0.8)]"
                    : "order-1 bg-linear-to-b from-slate-700 to-slate-900 border border-cyan-500/20 shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
                }`}
              >
                <BulbIcon on={lampOn} />
              </span>
            </button>

            <button
              type="button"
              onClick={onBackToBlog}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/25 to-sky-900/35 hover:from-cyan-400/35 hover:to-sky-700/40 border border-cyan-300/45 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-200" />
              <span>กลับหน้าบล็อก</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.92), rgba(224,247,250,0.82))",
            backdropFilter: "blur(18px)",
            boxShadow:
              "0 14px 32px rgba(3, 105, 161, 0.2), inset 0 1px 1px rgba(255,255,255,0.95)",
          }}
          className="fixed bottom-5 right-5 z-50 rounded-2xl border border-white/90 text-slate-900 px-4 py-3 text-xs sm:text-sm font-semibold"
        >
          {toastMessage}
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigation (Liquid Glass) */}
        <aside
          style={liquidGlassPanelStyle}
          className="lg:col-span-3 rounded-3xl p-3.5 border border-white/85 lg:sticky lg:top-24 transition-all duration-300"
        >
          <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-950/65">
            ADMIN MENU
          </p>
          <nav aria-label="Admin Sections" className="mt-1 space-y-1.5">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate?.(item.id, item.path)}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(2, 132, 199, 0.92) 0%, rgba(14, 165, 233, 0.85) 55%, rgba(6, 182, 212, 0.88) 100%)",
                          boxShadow:
                            "0 8px 20px rgba(2, 132, 199, 0.28), inset 0 1px 1px rgba(255,255,255,0.65)",
                        }
                      : undefined
                  }
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer text-left border ${
                    isActive
                      ? "text-white border-white/60"
                      : "text-slate-800 border-transparent hover:bg-white/60 hover:border-white/75"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-white" : "text-sky-800"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Admin Page Area */}
        <main className="lg:col-span-9 min-w-0">{children}</main>
      </div>
    </div>
  );
}