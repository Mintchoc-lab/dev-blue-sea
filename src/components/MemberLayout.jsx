import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft, KeyRound, User } from 'lucide-react';

export default function MemberLayout({ lampOn = false, profile, children }) {
  const navItems = [
    {
      to: '/profile',
      label: 'Profile',
      description: 'ข้อมูลส่วนตัวและรูปโปรไฟล์',
      icon: User,
    },
    {
      to: '/reset-password',
      label: 'Reset password',
      description: 'เปลี่ยนรหัสผ่านบัญชี',
      icon: KeyRound,
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto py-6 sm:py-10 px-3 sm:px-5 text-slate-900">
      <div className="mb-5">
        <Link
          to="/"
          className="liquid-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-900 hover:bg-white transition"
        >
          <ArrowLeft className="w-4 h-4 text-sky-700" />
          <span>กลับไปหน้าหลัก</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-start">
        {/* Sidebar เมนูสมาชิก (Requirement #1) */}
        <aside
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(22px) saturate(155%)',
            WebkitBackdropFilter: 'blur(22px) saturate(155%)',
            border: '1px solid rgba(255, 255, 255, 0.96)',
            boxShadow:
              '0 18px 44px rgba(2, 12, 27, 0.36), inset 0 1px 1px rgba(255, 255, 255, 1)',
          }}
          className={`rounded-[26px] p-4 sm:p-5 transition-all duration-500 ${
            lampOn ? 'ring-2 ring-cyan-200/70' : ''
          }`}
        >
          {/* หัว Sidebar แสดงย่อโปรไฟล์ปัจจุบัน */}
          <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200/80">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-11 h-11 rounded-full object-cover border border-sky-200 shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-800 border border-sky-200 flex items-center justify-center font-bold text-sm shrink-0">
                {(profile?.name || 'A').charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-950 truncate">
                {profile?.name || 'Aquarium Reader'}
              </p>
              <p className="text-xs text-slate-600 truncate">
                {profile?.username ? `@${profile.username}` : profile?.email || ''}
              </p>
            </div>
          </div>

          <p className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Member Menu
          </p>

          <nav aria-label="Member sidebar" className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-start gap-3 px-3.5 py-3 rounded-2xl transition ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-800 hover:bg-sky-50/90'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isActive ? 'text-cyan-300' : 'text-sky-700'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold leading-tight">
                          {item.label}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 leading-snug ${
                            isActive ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* พื้นที่เนื้อหาหลักทางขวา */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(22px) saturate(155%)',
            WebkitBackdropFilter: 'blur(22px) saturate(155%)',
            border: '1px solid rgba(255, 255, 255, 0.96)',
            boxShadow:
              '0 22px 54px rgba(2, 12, 27, 0.42), inset 0 1px 1px rgba(255, 255, 255, 1)',
          }}
          className={`rounded-[28px] p-6 sm:p-8 transition-all duration-500 ${
            lampOn ? 'ring-2 ring-cyan-200/70' : ''
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}