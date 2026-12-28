import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import NavBar from './components/NavBar';
import AquariumFrame from './components/AquariumFrame';
import HeroSection from './components/HeroSection';
import ArticleSection from './components/ArticleSection';
import PostDetailPage from './components/PostDetailPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import TankfishSection from './components/TankfishSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';
import SeaBackdrop from './components/SeaBackdrop';
import BubbleLayer from './components/BubbleLayer';
import AsciiOceanScene from './components/AsciiOceanScene';
import DiverFlashlight from './components/DiverFlashlight';
import { AdminLayout } from './components/AdminLayout';
import { AdminArticlesPage } from './pages/admin/AdminArticlesPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminProfilePage } from './pages/admin/AdminProfilePage';
import { AdminNotificationsPage } from './pages/admin/AdminNotificationsPage';
import { AdminResetPasswordPage } from './pages/admin/AdminResetPasswordPage';
import {
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PROFILE,
  INITIAL_CATEGORIES,
} from './data/mockAdmin';
import { blogPosts as initialBlogPosts } from './data/blogPosts';
import {
  createFreshMemberProfile,
  getMemberProfile,
  saveMemberProfile,
} from './data/mockMember';
import { VIEWS, isValidView } from './utils/viewHelpers';

function normalizeArticle(post, index) {
  return {
    id: post.id ?? `post-${index + 1}`,
    title: post.title || `บทความที่ ${index + 1}`,
    category: post.category || INITIAL_CATEGORIES[0]?.name || 'React',
    excerpt: post.excerpt || post.description || '',
    content: post.content || post.body || '',
    thumbnail: post.thumbnail || post.image || '',
    status: post.status === 'draft' ? 'draft' : 'published',
  };
}

function buildInitialAdminArticles() {
  if (!Array.isArray(initialBlogPosts)) return [];
  return initialBlogPosts.map(normalizeArticle);
}

function getActiveAdminTab(pathname) {
  if (pathname.startsWith('/admin/categories')) return 'categories';
  if (pathname.startsWith('/admin/profile')) return 'profile';
  if (pathname.startsWith('/admin/notifications')) return 'notifications';
  if (pathname.startsWith('/admin/reset-password')) return 'reset-password';
  return 'articles';
}

function AdminAccessGate({
  adminPassword,
  onSuccess,
  onBackToBlog,
}) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('กรุณากรอกรหัสผ่าน Admin หรือกด Quick Demo Access ครับ');
      return;
    }
    if (passcode.trim() !== adminPassword) {
      setError('รหัสผ่าน Admin ไม่ถูกต้องครับ');
      return;
    }
    setError('');
    setPasscode('');
    onSuccess?.();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 text-slate-900"
      style={{
        background:
          'linear-gradient(160deg, #e0f7fa 0%, #b2ebf2 38%, #80deea 72%, #4dd0e1 100%)',
      }}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6 sm:p-7 border border-white/80 shadow-2xl space-y-5"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-cyan-700 text-white flex items-center justify-center shadow-sm">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-800">
                Restricted Area
              </p>
              <h1 className="text-lg font-bold text-slate-900">
                Admin Mode Access
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToBlog}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/80 text-slate-800 border border-white hover:bg-white transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>กลับบล็อก</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          หน้านี้แยกสิทธิ์สำหรับผู้ดูแลระบบ (Admin) ออกจากผู้ใช้งานทั่วไป
          กรุณายืนยันรหัสผ่านเพื่อเข้าสู่พื้นที่จัดการบทความและหมวดหมู่
        </p>

        <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
          {error && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <div>
            <label
              htmlFor="admin-gate-password"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              Admin Passcode
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
              <KeyRound className="w-4 h-4 text-cyan-700 shrink-0" />
              <input
                id="admin-gate-password"
                type="password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError('');
                }}
                placeholder={`รหัสเริ่มต้น: ${adminPassword}`}
                className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 transition cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>เข้าสู่ระบบ Admin</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setError('');
                onSuccess?.();
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/85 text-cyan-900 border border-cyan-200 hover:bg-white transition cursor-pointer"
            >
              Demo Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  // สถานะเปิด-ปิดไฟตู้ปลา (เริ่มเป็น false = ปิดไฟ)
  const [lampOn, setLampOn] = useState(false);
  // สถานะหน้า/มุมมองปัจจุบัน ('home' | 'blog' | 'tankfish' | 'about' | 'gallery')
  const [activeView, setActiveView] = useState(VIEWS.HOME);
  // เปิดเว็บครั้งแรกให้เป็น null เหมือนเว็บทั่วไป (ยังไม่ล็อกอิน) จนกว่าจะสมัครหรือล็อกอิน
  const [memberProfile, setMemberProfile] = useState(null);

  // แยกสถานะการเข้าโหมด Admin ออกจาก Member ปกติ
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // State ของฝั่ง Admin (#1–#12)
  const [adminArticles, setAdminArticles] = useState(() =>
    buildInitialAdminArticles()
  );
  const [adminCategories, setAdminCategories] = useState(INITIAL_CATEGORIES);
  const [adminProfile, setAdminProfile] = useState(INITIAL_ADMIN_PROFILE);
  const [adminNotifications, setAdminNotifications] = useState(
    INITIAL_ADMIN_NOTIFICATIONS
  );
  const [adminPassword, setAdminPassword] = useState('admin1234');
  const [adminToast, setAdminToast] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const activeAdminTab = getActiveAdminTab(location.pathname);

  // ซิงก์บทความจาก public/posts.json เข้า adminArticles เพื่อไม่ให้รายการใหม่ตกหล่น
  useEffect(() => {
    let cancelled = false;

    const syncArticlesFromPublicJson = async () => {
      try {
        const postsUrl = `${import.meta.env.BASE_URL}posts.json`.replace(
          /\/\/+/g,
          '/'
        );
        const { data } = await axios.get(postsUrl);
        if (cancelled || !Array.isArray(data)) return;

        const normalizedPosts = data.map(normalizeArticle);

        setAdminArticles((prev) => {
          const byId = new Map(prev.map((item) => [String(item.id), item]));
          for (const item of normalizedPosts) {
            byId.set(String(item.id), {
              ...byId.get(String(item.id)),
              ...item,
            });
          }
          return Array.from(byId.values());
        });
      } catch (error) {
        console.error('Failed to sync posts.json to admin:', error);
      }
    };

    syncArticlesFromPublicJson();

    return () => {
      cancelled = true;
    };
  }, []);

  const triggerAdminToast = (message) => {
    setAdminToast(message);
    window.clearTimeout(window.__adminToastTimer);
    window.__adminToastTimer = window.setTimeout(() => {
      setAdminToast('');
    }, 3000);
  };

  // ฟังก์ชันกลางสำหรับเปลี่ยนหน้า/มุมมองให้ NavBar และ Footer เรียกใช้ร่วมกัน
  const handleNavigate = (view) => {
    if (isValidView(view)) {
      setActiveView(view);
      navigate('/');
    }
  };

  const handleAuthSuccess = (authedUser, mode = 'login') => {
    if (mode === 'signup') {
      const fresh = createFreshMemberProfile({
        name: authedUser?.name,
        username: authedUser?.username,
        email: authedUser?.email,
        password: authedUser?.password,
      });
      setMemberProfile(fresh);
      return;
    }

    const saved = getMemberProfile();
    const updated = saveMemberProfile({
      name: authedUser?.name || saved.name,
      username:
        authedUser?.username !== undefined
          ? authedUser.username
          : saved.username,
      email: authedUser?.email || saved.email,
      password: authedUser?.password || saved.password,
    });
    setMemberProfile(updated);
  };

  const handleLogout = () => {
    setMemberProfile(null);
  };

  const handleProfileUpdate = (updatedProfile) => {
    setMemberProfile(updatedProfile);
  };

  // Handlers: Article Management (#2–#6)
  const handleCreateArticle = (payload) => {
    const created = {
      id: `article-${Date.now()}`,
      ...payload,
    };
    setAdminArticles((prev) => [created, ...prev]);
    triggerAdminToast(
      payload.status === 'published'
        ? `เผยแพร่บทความ "${created.title}" เรียบร้อยแล้ว`
        : `บันทึกฉบับร่าง "${created.title}" เรียบร้อยแล้ว`
    );
  };

  const handleUpdateArticle = (articleId, payload) => {
    setAdminArticles((prev) =>
      prev.map((item) =>
        item.id === articleId ? { ...item, ...payload } : item
      )
    );
    triggerAdminToast(`อัปเดตบทความ "${payload.title}" เรียบร้อยแล้ว`);
  };

  const handleDeleteArticle = (articleId) => {
    const target = adminArticles.find((item) => item.id === articleId);
    setAdminArticles((prev) => prev.filter((item) => item.id !== articleId));
    triggerAdminToast(
      `ลบบทความ "${target?.title || 'รายการที่เลือก'}" เรียบร้อยแล้ว`
    );
  };

  // Handlers: Category Management (#7–#9)
  const handleCreateCategory = (payload) => {
    const created = {
      id: `cat-${Date.now()}`,
      slug: payload.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9ก-๙]+/g, '-'),
      ...payload,
    };
    setAdminCategories((prev) => [...prev, created]);
    triggerAdminToast(`สร้างหมวดหมู่ "${created.name}" เรียบร้อยแล้ว`);
  };

  const handleUpdateCategory = (categoryId, payload) => {
    setAdminCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId ? { ...cat, ...payload } : cat
      )
    );
    triggerAdminToast(`แก้ไขหมวดหมู่ "${payload.name}" เรียบร้อยแล้ว`);
  };

  const handleDeleteCategory = (categoryId) => {
    const target = adminCategories.find((cat) => cat.id === categoryId);
    setAdminCategories((prev) => prev.filter((cat) => cat.id !== categoryId));
    triggerAdminToast(
      `ลบหมวดหมู่ "${target?.name || 'รายการที่เลือก'}" เรียบร้อยแล้ว`
    );
  };

  // Handlers: Profile, Notification & Reset Password (#10–#12)
  const handleSaveAdminProfile = (nextProfile) => {
    setAdminProfile(nextProfile);
    triggerAdminToast('บันทึกข้อมูลโปรไฟล์ Admin เรียบร้อยแล้ว');
  };

  const handleViewAdminNotification = (notif) => {
    setAdminNotifications((prev) =>
      prev.map((item) =>
        item.id === notif.id ? { ...item, unread: false } : item
      )
    );
    const tab = notif.targetTab || 'articles';
    navigate(`/admin/${tab}`);
  };

  const handleResetAdminPassword = (nextPassword) => {
    setAdminPassword(nextPassword);
    triggerAdminToast('เปลี่ยนรหัสผ่าน Admin เรียบร้อยแล้ว');
  };

  const categoryNames = adminCategories.map((cat) => cat.name);

  if (isAdminRoute) {
    if (!isAdminAuthenticated) {
      return (
        <AdminAccessGate
          adminPassword={adminPassword}
          onSuccess={() => setIsAdminAuthenticated(true)}
          onBackToBlog={() => navigate('/')}
        />
      );
    }

    return (
      <AdminLayout
        activeTab={activeAdminTab}
        lampOn={lampOn}
        setLampOn={setLampOn}
        onNavigate={(_tabId, path) => navigate(path)}
        onBackToBlog={() => {
          setIsAdminAuthenticated(false);
          navigate('/');
        }}
        toastMessage={adminToast}
      >
        <Routes>
          <Route
            path="/admin"
            element={
              <AdminArticlesPage
                articles={adminArticles}
                categories={categoryNames}
                onCreateArticle={handleCreateArticle}
                onUpdateArticle={handleUpdateArticle}
                onDeleteArticle={handleDeleteArticle}
              />
            }
          />
          <Route
            path="/admin/articles"
            element={
              <AdminArticlesPage
                articles={adminArticles}
                categories={categoryNames}
                onCreateArticle={handleCreateArticle}
                onUpdateArticle={handleUpdateArticle}
                onDeleteArticle={handleDeleteArticle}
              />
            }
          />
          <Route
            path="/admin/categories"
            element={
              <AdminCategoriesPage
                categories={adminCategories}
                onCreateCategory={handleCreateCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            }
          />
          <Route
            path="/admin/profile"
            element={
              <AdminProfilePage
                key={adminProfile.email}
                profile={adminProfile}
                onSaveProfile={handleSaveAdminProfile}
              />
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <AdminNotificationsPage
                notifications={adminNotifications}
                onViewNotification={handleViewAdminNotification}
              />
            }
          />
          <Route
            path="/admin/reset-password"
            element={
              <AdminResetPasswordPage
                key={adminPassword}
                onResetPassword={handleResetAdminPassword}
              />
            }
          />
          <Route
            path="/admin/*"
            element={
              <AdminArticlesPage
                articles={adminArticles}
                categories={categoryNames}
                onCreateArticle={handleCreateArticle}
                onUpdateArticle={handleUpdateArticle}
                onDeleteArticle={handleDeleteArticle}
              />
            }
          />
        </Routes>
      </AdminLayout>
    );
  }

  return (
    <div className="h-dvh overflow-hidden bg-[#021226] text-white flex flex-col">
      {/* แถบนำทางด้านบน ส่ง lampOn, สถานะสมาชิก และตัวเปลี่ยนหน้าเข้าไป */}
      <NavBar
        lampOn={lampOn}
        setLampOn={setLampOn}
        activeView={activeView}
        onNavigate={handleNavigate}
        currentUser={memberProfile}
        onLogout={handleLogout}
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
              element={
                <PostDetailPage lampOn={lampOn} currentUser={memberProfile} />
              }
            />
            <Route
              path="/signup"
              element={
                <SignUpPage
                  lampOn={lampOn}
                  onAuthSuccess={(user) => handleAuthSuccess(user, 'signup')}
                />
              }
            />
            <Route
              path="/login"
              element={
                <LoginPage
                  lampOn={lampOn}
                  onAuthSuccess={(user) => handleAuthSuccess(user, 'login')}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  key={
                    memberProfile?.email || memberProfile?.username || 'guest'
                  }
                  lampOn={lampOn}
                  profile={memberProfile}
                  onProfileUpdate={handleProfileUpdate}
                />
              }
            />
            <Route
              path="/reset-password"
              element={
                <ResetPasswordPage
                  lampOn={lampOn}
                  profile={memberProfile}
                  onProfileUpdate={handleProfileUpdate}
                />
              }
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