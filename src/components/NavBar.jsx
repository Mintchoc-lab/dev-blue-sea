import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  KeyRound,
  LogOut,
  Shield,
  User,
} from 'lucide-react';
import { INITIAL_NOTIFICATIONS } from '../data/mockMember';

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
function SearchIcon({ className = 'w-4 h-4 text-cyan-100' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

// ไอคอนกากบาทสำหรับล้างคำค้นหาหรือปิดช่องค้นหา
function CloseSearchIcon({ className = 'w-3.5 h-3.5 text-cyan-100' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18M6 6l12 12" />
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

// สไตล์ Liquid Glass สีขาวขุ่นสำหรับกล่องผลลัพธ์ค้นหาและเมนู Dropdown
const liquidGlassDropdownStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.94)',
  backdropFilter: 'blur(24px) saturate(160%)',
  WebkitBackdropFilter: 'blur(24px) saturate(160%)',
  border: '1px solid rgba(255, 255, 255, 0.98)',
  boxShadow:
    '0 22px 50px rgba(2, 12, 27, 0.42), 0 0 24px rgba(255, 255, 255, 0.35), inset 0 1px 1px rgba(255, 255, 255, 1)',
  color: '#0f172a',
};

const liquidGlassItemStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.72)',
  border: '1px solid rgba(226, 232, 240, 0.9)',
};

// Component แถบนำทางหลักของเว็บ จัดการเมนู ลิงก์เปลี่ยนหน้า ค้นหาบทความ Notification เมนูสมาชิก และสวิตช์เปิด-ปิดไฟ
export default function NavBar({
  lampOn = true,
  setLampOn = () => {},
  activeView = 'home',
  onNavigate,
  setActiveView,
  currentUser = null,
  onLogout = () => {},
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const searchWrapperRef = useRef(null);
  const searchInputRef = useRef(null);
  const notifWrapperRef = useRef(null);
  const memberMenuRef = useRef(null);

  const [activeMenu, setActiveMenu] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);

  // State สำหรับฟีเจอร์ Search-to-Navigation
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(false);

  // State สำหรับ Notification และ Member Dropdown (Requirement #4)
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);
  const [adminToast, setAdminToast] = useState('');

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  // ดึงข้อมูลบทความจาก /posts.json เพื่อใช้ค้นหาข้ามทุกบทความ
  useEffect(() => {
    let isCancelled = false;

    const loadPosts = async () => {
      setIsLoadingPosts(true);
      try {
        const response = await fetch('/posts.json');
        if (!response.ok) return;
        const data = await response.json();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.posts)
          ? data.posts
          : [];
        if (!isCancelled) {
          setPosts(list);
        }
      } catch (error) {
        console.error('Error loading posts for search:', error);
      } finally {
        if (!isCancelled) {
          setIsLoadingPosts(false);
        }
      }
    };

    loadPosts();

    return () => {
      isCancelled = true;
    };
  }, []);

  // โฟกัสช่องค้นหาอัตโนมัติเมื่อเปิดแถบค้นหา
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // ปิดกล่องผลลัพธ์ค้นหา / Notification / Profile Menu เมื่อคลิกนอกบริเวณ
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target)
      ) {
        setSearchOpen(false);
      }
      if (
        notifWrapperRef.current &&
        !notifWrapperRef.current.contains(e.target)
      ) {
        setNotifOpen(false);
      }
      if (
        memberMenuRef.current &&
        !memberMenuRef.current.contains(e.target)
      ) {
        setMemberMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!adminToast) return;
    const timer = setTimeout(() => setAdminToast(''), 2600);
    return () => clearTimeout(timer);
  }, [adminToast]);

  // กรองบทความจาก title, description/excerpt, content, category และ tag
  const matchedPosts = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return [];

    return posts.filter((post) => {
      const title = String(post?.title || '').toLowerCase();
      const description = String(
        post?.description || post?.excerpt || ''
      ).toLowerCase();
      const content = String(post?.content || '').toLowerCase();
      const category = String(post?.category || '').toLowerCase();
      const tag = String(post?.tag || '').toLowerCase();

      return (
        title.includes(keyword) ||
        description.includes(keyword) ||
        content.includes(keyword) ||
        category.includes(keyword) ||
        tag.includes(keyword)
      );
    });
  }, [posts, searchQuery]);

  // พาไปยังหน้าบทความที่เลือก (`/posts/:id`) แล้วรีเซ็ตช่องค้นหา
  const handleSelectPost = (postId) => {
    setSearchQuery('');
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(`/posts/${postId}`);
  };

  // ส่งคำสั่งเปลี่ยนหน้าไปยัง callback ที่ Component แม่ส่งมา (และกลับไป '/' หากอยู่หน้าบทความ)
  const navigateTo = (view) => {
    if (location.pathname !== '/') {
      navigate('/');
    }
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

  const handleMarkNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notifId ? { ...item, unread: false } : item
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const handleSelectProfile = () => {
    setMemberMenuOpen(false);
    setMobileOpen(false);
    navigate('/profile');
  };

  const handleSelectResetPassword = () => {
    setMemberMenuOpen(false);
    setMobileOpen(false);
    navigate('/reset-password');
  };

  const handleSelectAdminPanel = () => {
    setMemberMenuOpen(false);
    setMobileOpen(false);
    setAdminToast('Admin panel (mock view) พร้อมใช้งานสำหรับบัญชีสมาชิกครับ');
  };

  const handleSelectLogout = () => {
    setMemberMenuOpen(false);
    setMobileOpen(false);
    onLogout();
    navigate('/login');
  };

  const hasKeyword = searchQuery.trim().length > 0;
  const displayUserName = currentUser?.name || 'Aquarium Reader';
  const avatarLetter = displayUserName.charAt(0).toUpperCase();

  return (
    <header className="relative z-30 w-full">
      <nav className="relative overflow-visible w-full grid grid-cols-[auto_1fr_auto] lg:flex lg:items-center lg:justify-between items-center gap-2 px-4 sm:px-6 lg:px-8 py-2.5 bg-linear-to-b from-[#0b2f4a]/90 via-[#072136]/85 to-[#041424]/95 backdrop-blur-xl border-b border-cyan-300/35 shadow-[0_8px_28px_rgba(2,12,27,0.85),0_0_24px_rgba(34,211,238,0.18),inset_0_1px_1px_rgba(165,243,252,0.28)]">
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

        {/* ปุ่มฝั่งขวา: ค้นหา, Notification + Profile Dropdown (เมื่อล็อกอิน) หรือ Login/Sign Up, สวิตช์ไฟ และปุ่มเมนูมือถือ */}
        <div className="relative z-10 flex items-center justify-end gap-2 sm:gap-2.5 md:gap-3 shrink-0">
          {/* ช่องค้นหาบทความและพาไปหน้า View Post Page */}
          <div ref={searchWrapperRef} className="relative hidden sm:flex items-center">
            {searchOpen ? (
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.98)',
                  color: '#0f172a',
                }}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full shadow-lg"
              >
                <SearchIcon className="w-4 h-4 text-sky-700 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setSearchOpen(false);
                    } else if (e.key === 'Enter' && matchedPosts.length > 0) {
                      e.preventDefault();
                      handleSelectPost(matchedPosts[0].id);
                    }
                  }}
                  placeholder="ค้นหาบทความ..."
                  aria-label="ค้นหาบทความ"
                  style={{ color: '#0f172a' }}
                  className="w-44 md:w-56 bg-transparent text-xs sm:text-sm font-medium placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery) {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    } else {
                      setSearchOpen(false);
                    }
                  }}
                  aria-label="ล้างคำค้นหาหรือปิดช่องค้นหา"
                  className="p-0.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 transition cursor-pointer"
                >
                  <CloseSearchIcon className="w-3.5 h-3.5 text-slate-600" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                title="ค้นหาบทความ"
                className="inline-flex p-2 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition cursor-pointer"
              >
                <SearchIcon />
              </button>
            )}

            {/* รายการผลลัพธ์การค้นหาสีขาวขุ่น Liquid Glass แบบกว้าง */}
            {searchOpen && hasKeyword && (
              <div
                role="listbox"
                aria-label="ผลการค้นหาบทความ"
                style={liquidGlassDropdownStyle}
                className="absolute right-0 top-full mt-2.5 w-[24rem] sm:w-[32rem] md:w-[38rem] max-w-[92vw] max-h-[26rem] overflow-y-auto rounded-3xl p-3 z-50 text-left"
              >
                {isLoadingPosts ? (
                  <p className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-700">
                    กำลังค้นหาบทความ...
                  </p>
                ) : matchedPosts.length === 0 ? (
                  <p className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-700">
                    ไม่พบบทความที่ตรงกับ &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {matchedPosts.map((post) => (
                      <li key={post.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectPost(post.id)}
                          style={liquidGlassItemStyle}
                          className="w-full px-4 py-3 rounded-2xl text-left hover:bg-sky-50/95 hover:border-sky-300 transition cursor-pointer flex flex-col gap-1"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-sm font-bold text-slate-950 leading-snug">
                              {post.title}
                            </span>
                            {post.category && (
                              <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200">
                                {post.category}
                              </span>
                            )}
                          </div>
                          {(post.description || post.excerpt || post.content) && (
                            <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                              {post.description || post.excerpt || post.content}
                            </p>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Notification Bell บน Navbar (Requirement #4) */}
          {currentUser && (
            <div ref={notifWrapperRef} className="relative hidden sm:flex items-center">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setMemberMenuOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                title="การแจ้งเตือน"
                className="relative inline-flex p-2 rounded-full bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/35 text-cyan-100 shadow-[inset_0_1px_1px_rgba(165,243,252,0.25)] transition cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-cyan-300 text-slate-950 text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  role="menu"
                  aria-label="รายการแจ้งเตือน"
                  style={liquidGlassDropdownStyle}
                  className="absolute right-0 top-full mt-2.5 w-80 sm:w-96 rounded-3xl p-3.5 z-50 text-left"
                >
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-200/80">
                    <span className="text-xs sm:text-sm font-bold text-slate-950">
                      Notifications ({unreadCount} ใหม่)
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-xs font-semibold text-sky-800 hover:text-slate-950 cursor-pointer"
                      >
                        อ่านทั้งหมดแล้ว
                      </button>
                    )}
                  </div>

                  <ul className="space-y-2 max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <li key={notif.id}>
                        <button
                          type="button"
                          onClick={() => handleMarkNotificationRead(notif.id)}
                          style={liquidGlassItemStyle}
                          className={`w-full px-3.5 py-2.5 rounded-2xl text-left hover:bg-sky-50/90 transition cursor-pointer ${
                            notif.unread ? 'ring-1 ring-sky-300' : 'opacity-80'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs sm:text-sm font-bold text-slate-950">
                              {notif.title}
                            </span>
                            {notif.unread && (
                              <span className="w-2 h-2 rounded-full bg-sky-600 mt-1.5 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">
                            {notif.description}
                          </p>
                          <span className="block text-[11px] text-slate-500 mt-1">
                            {notif.time}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* เมนูสมาชิกแบบ Dropdown (เมื่อล็อกอินแล้ว) หรือปุ่ม Login / Sign Up */}
          {currentUser ? (
            <div ref={memberMenuRef} className="relative hidden sm:flex items-center">
              <button
                type="button"
                onClick={() => {
                  setMemberMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                aria-expanded={memberMenuOpen}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/25 to-sky-900/35 hover:from-cyan-400/35 hover:to-sky-700/40 border border-cyan-300/45 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition cursor-pointer whitespace-nowrap"
              >
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={displayUserName}
                    className="w-6 h-6 rounded-full object-cover border border-cyan-200"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-cyan-300/30 border border-cyan-200/60 text-white text-xs font-bold flex items-center justify-center">
                    {avatarLetter}
                  </span>
                )}
                <span className="max-w-[120px] truncate">{displayUserName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-cyan-200" />
              </button>

              {memberMenuOpen && (
                <div
                  role="menu"
                  aria-label="เมนูผู้ใช้งาน"
                  style={liquidGlassDropdownStyle}
                  className="absolute right-0 top-full mt-2.5 w-56 rounded-2xl p-2 z-50 text-left"
                >
                  <div className="px-3 py-2 mb-1 border-b border-slate-200/80">
                    <p className="text-xs font-bold text-slate-950 truncate">
                      {displayUserName}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {currentUser.email || 'reader@devbluesea.io'}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSelectProfile}
                    className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-800 hover:bg-sky-50 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <User className="w-4 h-4 text-sky-700" />
                    <span>Profile</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSelectResetPassword}
                    className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-800 hover:bg-sky-50 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4 text-sky-700" />
                    <span>Reset password</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSelectAdminPanel}
                    className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-800 hover:bg-sky-50 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <Shield className="w-4 h-4 text-sky-700" />
                    <span>Admin panel</span>
                  </button>

                  <div className="my-1 border-t border-slate-200/80" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSelectLogout}
                    className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-rose-600" />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/20 to-sky-900/30 hover:from-cyan-400/30 hover:to-sky-700/35 border border-cyan-300/40 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition cursor-pointer whitespace-nowrap"
              >
                <UserIcon />
                <span>Login</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-cyan-50 bg-linear-to-b from-cyan-500/20 to-sky-900/30 hover:from-cyan-400/30 hover:to-sky-700/35 border border-cyan-300/40 shadow-[inset_0_1px_1px_rgba(165,243,252,0.3),0_2px_8px_rgba(2,12,27,0.45)] transition cursor-pointer whitespace-nowrap"
              >
                Sign Up
              </button>
            </div>
          )}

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

      {/* Toast แจ้งเตือนเมื่อกด Admin panel */}
      {adminToast && (
        <div
          role="status"
          className="fixed top-20 right-4 sm:right-6 z-50 rounded-2xl bg-white/95 backdrop-blur-xl text-slate-900 border border-white shadow-xl px-4 py-3 text-xs sm:text-sm font-semibold"
        >
          {adminToast}
        </div>
      )}

      {/* เมนูแบบเลื่อนลงสำหรับหน้าจอมือถือ */}
      {mobileOpen && (
        <div className="lg:hidden mx-auto max-w-7xl mt-2 p-4 rounded-2xl bg-[#04182b]/95 backdrop-blur-md border border-cyan-300/35 shadow-[0_10px_25px_rgba(2,12,27,0.75)] text-white">
          {/* ช่องค้นหาบนมือถือ */}
          <div className="mb-3">
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                color: '#0f172a',
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white shadow-sm"
            >
              <SearchIcon className="w-4 h-4 text-sky-700 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาบทความ..."
                aria-label="ค้นหาบทความบนมือถือ"
                style={{ color: '#0f172a' }}
                className="w-full bg-transparent text-sm font-medium placeholder:text-slate-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="ล้างคำค้นหา"
                  className="p-0.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition cursor-pointer"
                >
                  <CloseSearchIcon className="w-3.5 h-3.5 text-slate-600" />
                </button>
              )}
            </div>

            {hasKeyword && (
              <div
                style={liquidGlassDropdownStyle}
                className="mt-2 max-h-60 overflow-y-auto rounded-2xl p-2"
              >
                {matchedPosts.length === 0 ? (
                  <p className="px-3 py-2 text-xs font-medium text-slate-700">
                    ไม่พบบทความที่ตรงกับ &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {matchedPosts.map((post) => (
                      <li key={post.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectPost(post.id)}
                          style={liquidGlassItemStyle}
                          className="w-full px-3 py-2 rounded-xl text-left hover:bg-sky-50 transition cursor-pointer flex flex-col gap-0.5"
                        >
                          <span className="text-xs font-bold text-slate-950 line-clamp-1">
                            {post.title}
                          </span>
                          {(post.description || post.excerpt || post.content) && (
                            <p className="text-[11px] text-slate-700 line-clamp-1">
                              {post.description || post.excerpt || post.content}
                            </p>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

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

          {/* เมนูสมาชิกบนมือถือ หรือปุ่ม Login / Sign Up */}
          {currentUser ? (
            <div className="mt-3 pt-3 border-t border-cyan-300/25 space-y-1.5">
              <div className="px-2 pb-1 text-xs text-cyan-200/80">
                เข้าสู่ระบบในชื่อ <strong className="text-white">{displayUserName}</strong> ({unreadCount} แจ้งเตือนใหม่)
              </div>
              <button
                type="button"
                onClick={handleSelectProfile}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-cyan-50 bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/30 transition cursor-pointer"
              >
                <User className="w-4 h-4 text-cyan-300" />
                <span>Profile</span>
              </button>
              <button
                type="button"
                onClick={handleSelectResetPassword}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-cyan-50 bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/30 transition cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-cyan-300" />
                <span>Reset password</span>
              </button>
              <button
                type="button"
                onClick={handleSelectAdminPanel}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-cyan-50 bg-cyan-950/50 hover:bg-cyan-400/20 border border-cyan-300/30 transition cursor-pointer"
              >
                <Shield className="w-4 h-4 text-cyan-300" />
                <span>Admin panel</span>
              </button>
              <button
                type="button"
                onClick={handleSelectLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-200 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-400/30 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-300" />
                <span>Log out</span>
              </button>
            </div>
          ) : (
            <div className="mt-3 pt-3 border-t border-cyan-300/25 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  navigate('/login');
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
                  navigate('/signup');
                  setMobileOpen(false);
                }}
                className="flex items-center justify-center px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-linear-to-b from-cyan-400/45 to-sky-600/55 hover:from-cyan-300/55 hover:to-sky-500/65 border border-cyan-200/65 shadow-[0_0_14px_rgba(34,211,238,0.28),inset_0_1px_1px_rgba(255,255,255,0.4)] transition cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}