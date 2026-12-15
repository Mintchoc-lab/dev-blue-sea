import { useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import AquariumFrame from './components/AquariumFrame';
import HeroSection from './components/HeroSection';
import ArticleSection from './components/ArticleSection';
import PostDetailPage from './components/PostDetailPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import TankfishSection from './components/TankfishSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';
import SeaBackdrop from './components/SeaBackdrop';
import BubbleLayer from './components/BubbleLayer';
import AsciiOceanScene from './components/AsciiOceanScene';
import DiverFlashlight from './components/DiverFlashlight';
import { VIEWS, isValidView } from './utils/viewHelpers';

export default function App() {
  // สถานะเปิด-ปิดไฟตู้ปลา (เริ่มเป็น false = ปิดไฟ)
  const [lampOn, setLampOn] = useState(false);
  // สถานะหน้า/มุมมองปัจจุบัน ('home' | 'blog' | 'tankfish' | 'about' | 'gallery')
  const [activeView, setActiveView] = useState(VIEWS.HOME);

  const navigate = useNavigate();

  // ฟังก์ชันกลางสำหรับเปลี่ยนหน้า/มุมมองให้ NavBar และ Footer เรียกใช้ร่วมกัน
  const handleNavigate = (view) => {
    if (isValidView(view)) {
      setActiveView(view);
      navigate('/');
    }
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
          <Routes>
            <Route
              path="/posts/:id"
              element={<PostDetailPage lampOn={lampOn} />}
            />
            <Route
              path="/signup"
              element={<SignUpPage lampOn={lampOn} />}
            />
            <Route
              path="/login"
              element={<LoginPage lampOn={lampOn} />}
            />
            <Route
              path="*"
              element={
                <>
                  {activeView !== VIEWS.BLOG && (
                    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-2xl">
                      <AsciiOceanScene
                        lampOn={lampOn}
                        className="pointer-events-none"
                      />
                    </div>
                  )}

                  {/* สลับเนื้อหาตาม activeView: หน้า blog, tankfish, about, gallery หรือ home */}
                  {activeView === VIEWS.BLOG ? (
                    <ArticleSection
                      lampOn={lampOn}
                      onBackHome={() => handleNavigate(VIEWS.HOME)}
                    />
                  ) : activeView === VIEWS.TANKFISH ? (
                    <TankfishSection
                      onBackHome={() => handleNavigate(VIEWS.HOME)}
                    />
                  ) : activeView === VIEWS.ABOUT ? (
                    <AboutSection
                      onBackHome={() => handleNavigate(VIEWS.HOME)}
                    />
                  ) : activeView === VIEWS.GALLERY ? (
                    <GallerySection
                      onBackHome={() => handleNavigate(VIEWS.HOME)}
                    />
                  ) : (
                    <HeroSection onNavigate={handleNavigate} />
                  )}
                </>
              }
            />
          </Routes>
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