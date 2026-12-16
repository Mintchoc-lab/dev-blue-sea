import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';

const STORAGE_KEY = 'dev_blue_sea_mock_users';

function getStoredUsers() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function SignUpPage({ lampOn = false, onAuthSuccess }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/';

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [createdUser, setCreatedUser] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedUsername = formData.username.trim().replace(/^@+/, '');
    const trimmedEmail = formData.email.trim().toLowerCase();
    const password = formData.password;
    const nextErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'กรุณากรอกชื่อที่แสดง (Display Name)';
    }

    if (!trimmedUsername) {
      nextErrors.username = 'กรุณาตั้ง Username ของคุณ';
    } else if (!/^[a-zA-Z0-9._-]+$/.test(trimmedUsername)) {
      nextErrors.username =
        'Username ใช้ได้เฉพาะตัวอักษรภาษาอังกฤษ ตัวเลข จุด (.) ขีดล่าง (_) และขีดกลาง (-)';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'กรุณากรอกอีเมล';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง (ตัวอย่าง: name@example.com)';
    }

    if (!password) {
      nextErrors.password = 'กรุณากรอกรหัสผ่าน';
    } else if (password.length < 6) {
      nextErrors.password = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError('กรุณาตรวจสอบข้อมูลที่กรอกให้ครบถ้วนและถูกต้อง');
      return;
    }

    const existingUsers = getStoredUsers();
    const isEmailTaken = existingUsers.some(
      (u) => String(u.email || '').trim().toLowerCase() === trimmedEmail
    );
    if (isEmailTaken) {
      setFieldErrors({ email: 'อีเมลนี้ถูกใช้งานแล้ว' });
      setFormError('อีเมลนี้มีบัญชีในระบบแล้ว กรุณาใช้อีเมลอื่นหรือเข้าสู่ระบบ');
      return;
    }

    const isUsernameTaken = existingUsers.some(
      (u) =>
        String(u.username || '').trim().toLowerCase() ===
        trimmedUsername.toLowerCase()
    );
    if (isUsernameTaken) {
      setFieldErrors({ username: 'Username นี้ถูกใช้งานแล้ว' });
      setFormError('Username นี้มีผู้ใช้งานแล้ว กรุณาตั้งชื่ออื่น');
      return;
    }

    const newUser = {
      name: trimmedName,
      username: trimmedUsername,
      email: trimmedEmail,
      password,
    };

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...existingUsers, newUser])
    );

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess(newUser);
    }

    setCreatedUser(newUser);
  };

  const handleContinue = () => {
    navigate(redirectTarget, { replace: true });
  };

  return (
    <section className="w-full max-w-lg mx-auto py-8 sm:py-12 px-3 sm:px-4 text-slate-900">
      <div className="mb-5">
        <Link
          to="/"
          className="liquid-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-900 hover:bg-white transition"
        >
          <ArrowLeft className="w-4 h-4 text-sky-700" />
          <span>กลับไปหน้าหลัก</span>
        </Link>
      </div>

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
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
        {createdUser ? (
          <div className="text-center py-6 space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-950">
              สมัครสมาชิกสำเร็จแล้ว!
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              ยินดีต้อนรับคุณ{' '}
              <strong className="text-slate-950">{createdUser.name}</strong> (@
              {createdUser.username}) สู่ Dev Blue Sea
            </p>
            <button
              type="button"
              onClick={handleContinue}
              className="w-full mt-2 py-3 px-5 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer"
            >
              Continue
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200 mb-2.5">
                Dev Blue Sea • New Member
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Sign up
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                สร้างบัญชีสมาชิกเพื่อใช้งาน Personal Blog ของคุณ
              </p>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-3 text-xs sm:text-sm font-medium text-rose-700"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Display Name และ Username */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Display Name
                  </label>
                  <div
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.82)',
                      border: fieldErrors.name
                        ? '1.5px solid rgba(225, 29, 72, 0.85)'
                        : '1px solid rgba(148, 163, 184, 0.45)',
                    }}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                  >
                    <User className="w-4 h-4 text-sky-700 shrink-0" />
                    <input
                      id="signup-name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder="ชื่อที่แสดง"
                      className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-username"
                    className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Username
                  </label>
                  <div
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.82)',
                      border: fieldErrors.username
                        ? '1.5px solid rgba(225, 29, 72, 0.85)'
                        : '1px solid rgba(148, 163, 184, 0.45)',
                    }}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                  >
                    <AtSign className="w-4 h-4 text-sky-700 shrink-0" />
                    <input
                      id="signup-username"
                      type="text"
                      value={formData.username}
                      onChange={handleChange('username')}
                      placeholder="ตั้ง username เอง"
                      className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {fieldErrors.username && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {fieldErrors.username}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Email
                </label>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.82)',
                    border: fieldErrors.email
                      ? '1.5px solid rgba(225, 29, 72, 0.85)'
                      : '1px solid rgba(148, 163, 184, 0.45)',
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                >
                  <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                  <input
                    id="signup-email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Password
                </label>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.82)',
                    border: fieldErrors.password
                      ? '1.5px solid rgba(225, 29, 72, 0.85)'
                      : '1px solid rgba(148, 163, 184, 0.45)',
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                >
                  <Lock className="w-4 h-4 text-sky-700 shrink-0" />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange('password')}
                    placeholder="อย่างน้อย 6 ตัวอักษร"
                    className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                    className="p-1 rounded-lg text-slate-500 hover:text-slate-900 transition cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-5 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Sign up</span>
              </button>
            </form>

            <p className="mt-5 text-center text-xs sm:text-sm text-slate-700">
              Already have an account?{' '}
              <Link
                to="/login"
                state={{ from: redirectTarget }}
                className="font-bold text-sky-900 hover:text-slate-950 underline underline-offset-2"
              >
                Log in
              </Link>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default SignUpPage;