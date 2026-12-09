import { useState } from 'react';
import NavBar from './components/NavBar';
import AquariumFrame from './components/AquariumFrame';
import HeroSection from './components/HeroSection';
import ArticleSection from './components/ArticleSection';
import Footer from './components/Footer';
import SeaBackdrop from './components/SeaBackdrop';
import BubbleLayer from './components/BubbleLayer';
import AsciiOceanScene from './components/AsciiOceanScene';
import DiverFlashlight from './components/DiverFlashlight';

function TankfishSection({ onBackHome }) {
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

function AboutSection({ onBackHome }) {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-4 px-2 sm:px-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-2xl bg-[#041b30]/75 border border-cyan-300/35 p-5 sm:p-7 backdrop-blur-md shadow-[0_12px_32px_rgba(2,12,27,0.65),0_0_24px_rgba(34,211,238,0.14)] text-cyan-50">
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
            className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 transition cursor-pointer shrink-0"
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

export default function App() {
  // สถานะเปิด-ปิดไฟตู้ปลา (เริ่มเป็น false = ปิดไฟ)
  const [lampOn, setLampOn] = useState(false);
  // สถานะหน้า/มุมมองปัจจุบัน ('home' | 'blog' | 'tankfish' | 'about' | 'gallery')
  const [activeView, setActiveView] = useState('home');

  // ฟังก์ชันกลางสำหรับเปลี่ยนหน้า/มุมมองให้ NavBar และ Footer เรียกใช้ร่วมกัน
  const handleNavigate = (view) => {
    setActiveView(view);
  };

  return (
    <div className="h-dvh overflow-hidden bg-[#021226] text-white flex flex-col">
      {/* แถบนำทางด้านบน ส่ง lampOn และตัวเปลี่ยนหน้าเข้าไป */}
      <NavBar
        lampOn={lampOn}
        setLampOn={setLampOn}
        activeView={activeView}
        onNavigate={handleNavigate}
      />

      {/* พื้นที่เนื้อหาหลักและเลเยอร์บรรยากาศใต้น้ำ */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <SeaBackdrop lampOn={lampOn} />
        <BubbleLayer lampOn={lampOn} />

        {/* วาง <AsciiOceanScene> ไว้ข้างใน <AquariumFrame> เพื่อให้อยู่เฉพาะในกรอบกระจก */}
        <AquariumFrame lampOn={lampOn}>
          {activeView !== 'blog' && (
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-2xl">
              <AsciiOceanScene lampOn={lampOn} className="pointer-events-none" />
            </div>
          )}

          {/* สลับเนื้อหาตาม activeView: หน้า blog, tankfish, about, gallery หรือ home */}
          {activeView === 'blog' ? (
            <ArticleSection
              lampOn={lampOn}
              onBackHome={() => handleNavigate('home')}
            />
          ) : activeView === 'tankfish' ? (
            <TankfishSection onBackHome={() => handleNavigate('home')} />
          ) : activeView === 'about' ? (
            <AboutSection onBackHome={() => handleNavigate('home')} />
          ) : activeView === 'gallery' ? (
            <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-4 px-2">
              <div className="flex items-center justify-between w-full max-w-5xl rounded-2xl bg-cyan-950/55 border border-cyan-200/30 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <h2 className="text-sm font-semibold text-cyan-50">
                    Deep Sea ASCII Visuals
                  </h2>
                  <p className="text-xs text-cyan-200/70">
                    ASCII fish, coral &amp; rock inside aquarium glass
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-cyan-100 bg-white/10 hover:bg-cyan-400/20 border border-cyan-200/35 transition cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            <HeroSection onNavigate={handleNavigate} />
          )}
        </AquariumFrame>
        <DiverFlashlight lampOn={lampOn} />

        {/* ส่วนท้ายเว็บ รับ lampOn เพื่อเปลี่ยนแสงตามสถานะไฟ และ onNavigate เพื่อกด Dev Blue Sea กลับหน้า home */}
        <Footer
          lampOn={lampOn}
          onNavigate={handleNavigate}
          setActiveView={setActiveView}
        />
      </div>
    </div>
  );
}