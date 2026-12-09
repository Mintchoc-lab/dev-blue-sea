import { useEffect, useRef, useState } from 'react';

const BRIGHTNESS_LEVELS = [
  { id: 'low', label: 'Low', alpha: 0.14, midAlpha: 0.05, radius: 240 },
  { id: 'med', label: 'Med', alpha: 0.25, midAlpha: 0.10, radius: 310 },
  { id: 'high', label: 'High', alpha: 0.38, midAlpha: 0.15, radius: 380 },
];

const STORAGE_ENABLED_KEY = 'dev_blue_sea_flashlight_enabled_v2';
const STORAGE_LEVEL_KEY = 'dev_blue_sea_flashlight_level_v2';

function checkIsDesktopOrTablet() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(min-width: 768px)').matches;
}

export default function DiverFlashlight({ lampOn = false }) {
  const overlayRef = useRef(null);
  const [isDesktopViewport, setIsDesktopViewport] = useState(
    checkIsDesktopOrTablet
  );

  // ตั้งค่าเริ่มต้นให้ "ปิดไว้ก่อน" (false) เสมอ
  const [flashlightEnabled, setFlashlightEnabled] = useState(false);

  const [levelId, setLevelId] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LEVEL_KEY);
      return saved && BRIGHTNESS_LEVELS.some((lv) => lv.id === saved)
        ? saved
        : 'med';
    } catch {
      return 'med';
    }
  });

  const currentLevel =
    BRIGHTNESS_LEVELS.find((lv) => lv.id === levelId) || BRIGHTNESS_LEVELS[1];

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (e) => {
      setIsDesktopViewport(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_ENABLED_KEY,
        String(flashlightEnabled)
      );
    } catch {
      // ข้ามหากเข้าถึง localStorage ไม่ได้
    }
  }, [flashlightEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LEVEL_KEY, levelId);
    } catch {
      // ข้ามหากเข้าถึง localStorage ไม่ได้
    }
  }, [levelId]);

  useEffect(() => {
    if (lampOn || !isDesktopViewport) return undefined;

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) {
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        setFlashlightEnabled((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lampOn, isDesktopViewport]);

  // ลำแสงติดตามเมาส์ทำงานเฉพาะตอนเปิดไฟฉาย (flashlightEnabled === true) เท่านั้น
  useEffect(() => {
    if (lampOn || !flashlightEnabled || !isDesktopViewport) return undefined;

    const handleMouseMove = (e) => {
      const el = overlayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [lampOn, flashlightEnabled, isDesktopViewport]);

  if (lampOn) return null;

  const showBeam = flashlightEnabled && isDesktopViewport;

  return (
    <>
      {showBeam && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 hidden md:block"
          style={{
            background: `radial-gradient(${currentLevel.radius}px circle at var(--x, 50%) var(--y, 50%), rgba(224, 242, 254, ${currentLevel.alpha}), rgba(56, 189, 248, ${currentLevel.midAlpha}) 45%, transparent 75%)`,
          }}
        />
      )}

      {/* ปุ่มสี่เหลี่ยมมุมมนโปร่งใสสไตล์ Frutiger Aero: จุดไฟสีแดงตอนปิด / สีเขียวตอนเปิด */}
      <div
        aria-label="Flashlight controls"
        className={`fixed bottom-16 left-4 z-40 hidden md:flex items-center rounded-lg border border-cyan-200/30 bg-gradient-to-b from-white/10 via-cyan-200/5 to-slate-950/25 text-[11px] text-cyan-50 backdrop-blur-[6px] transition-all duration-200 ${
          flashlightEnabled
            ? 'gap-1 p-1 shadow-[0_0_16px_rgba(34,211,238,0.22),inset_0_1px_0_rgba(255,255,255,0.35)]'
            : 'p-0.5 shadow-[0_0_12px_rgba(34,211,238,0.14),inset_0_1px_0_rgba(255,255,255,0.28)]'
        }`}
      >
        <button
          type="button"
          onClick={() => setFlashlightEnabled((prev) => !prev)}
          aria-pressed={flashlightEnabled}
          title={
            flashlightEnabled
              ? 'ปิดไฟฉาย (กด F)'
              : 'เปิดไฟฉาย (กด F)'
          }
          className={`flex items-center gap-1.5 rounded-md font-medium tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
            flashlightEnabled
              ? 'bg-white/15 px-2.5 py-0.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
              : 'px-2 py-0.5 text-[10px] text-cyan-100/90 hover:bg-white/10 hover:text-white'
          }`}
        >
          {/* จุดไฟกลม: สีแดงเมื่อปิด / สีเขียวเมื่อเปิด */}
          <span
            className={`rounded-full transition-all duration-200 ${
              flashlightEnabled
                ? 'h-2 w-2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]'
                : 'h-2 w-2 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.95)]'
            }`}
          />
          <span>{flashlightEnabled ? 'Flashlight On' : 'Flashlight'}</span>
        </button>

        {flashlightEnabled && (
          <>
            <span className="h-3.5 w-px bg-cyan-200/20" aria-hidden="true" />
            <div className="flex items-center gap-0.5">
              {BRIGHTNESS_LEVELS.map((lv) => {
                const active = lv.id === levelId;
                return (
                  <button
                    key={lv.id}
                    type="button"
                    onClick={() => setLevelId(lv.id)}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-cyan-200/30 text-white font-semibold border border-cyan-100/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                        : 'text-cyan-100/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {lv.label}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}