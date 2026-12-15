import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  UserCheck,
} from 'lucide-react';

const STORAGE_KEY = 'dev_blue_sea_mock_users';

const DEFAULT_MOCK_USERS = [
  {
    name: 'Kento Diver',
    email: 'diver@devbluesea.io',
    password: 'password123',
  },
  {
    name: 'Aquarium Reader',
    email: 'reader@devbluesea.io',
    password: 'password123',
  },
];

function getStoredUsers() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MOCK_USERS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_MOCK_USERS;
    }

    const normalized = parsed
      .filter((u) => u && (u.email || u.name))
      .map((u) => ({
        ...u,
        name: String(u.name || '').trim(),
        email: String(u.email || '').trim().toLowerCase(),
      }));

    return normalized.length > 0 ? normalized : DEFAULT_MOCK_USERS;
  } catch {
    return DEFAULT_MOCK_USERS;
  }
}

export function LoginPage({ lampOn = false, onAuthSuccess }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/';

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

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
    const trimmedIdentifier = formData.identifier.trim().toLowerCase();
    const password = formData.password;
    const nextFieldErrors = {};

    if (!trimmedIdentifier) {
      nextFieldErrors.identifier = 'กรุณากรอก Username หรือ Email';
    }

    if (!password) {
      nextFieldErrors.password = 'กรุณากรอกรหัสผ่าน';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setFormError('กรุณาตรวจสอบข้อมูลที่กรอกให้ครบถ้วนและถูกต้อง');
      return;
    }

    const users = getStoredUsers();
    const matchedUser = users.find((u) => {
      const userEmail = String(u.email || '').trim().toLowerCase();
      const userName = String(u.name || '').trim().toLowerCase();
      return userEmail === trimmedIdentifier || userName === trimmedIdentifier;
    });

    if (!matchedUser) {
      setFieldErrors({ identifier: 'ไม่พบบัญชีผู้ใช้งานนี้ในระบบ' });
      setFormError(
        'ไม่พบบัญชีผู้ใช้งานนี้ในระบบ กรุณาตรวจสอบ Username หรือ Email หรือสมัครสมาชิกก่อน'
      );
      return;
    }

    if (matchedUser.password !== password) {
      setFieldErrors({ password: 'รหัสผ่านไม่ถูกต้อง' });
      setFormError('รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง');
      return;
    }

    const publicProfile = {
      name: matchedUser.name || matchedUser.email || 'Member',
      email: matchedUser.email,
    };

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess(publicProfile);
    }

    setLoggedInUser(publicProfile);

    window.setTimeout(() => {
      navigate(redirectTarget, { replace: true });
    }, 650);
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
        {loggedInUser ? (
          <div className="text-center py-6 space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-950">
              เข้าสู่ระบบสำเร็จแล้ว!
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              ยินดีต้อนรับกลับมาครับ คุณ{' '}
              <strong className="text-slate-950">{loggedInUser.name}</strong>{' '}
              กำลังพาไปยังหน้าที่เกี่ยวข้อง...
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200 mb-2.5">
                Dev Blue Sea • Member
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Log in
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                เข้าสู่ระบบเพื่อใช้งาน Personal Blog ของคุณ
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
              {/* Username หรือ Email */}
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Username or Email
                </label>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.82)',
                    border: fieldErrors.identifier
                      ? '1.5px solid rgba(225, 29, 72, 0.85)'
                      : '1px solid rgba(148, 163, 184, 0.45)',
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                >
                  <UserCheck className="w-4 h-4 text-sky-700 shrink-0" />
                  <input
                    id="login-identifier"
                    type="text"
                    value={formData.identifier}
                    onChange={handleChange('identifier')}
                    placeholder="Username หรือ you@example.com"
                    className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {fieldErrors.identifier && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {fieldErrors.identifier}
                  </p>
                )}
              </div>

              {/* รหัสผ่าน */}
              <div>
                <label
                  htmlFor="login-password"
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
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange('password')}
                    placeholder="กรอกรหัสผ่านของคุณ"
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
                <LogIn className="w-4 h-4" />
                <span>Log in</span>
              </button>
            </form>

            <p className="mt-5 text-center text-xs sm:text-sm text-slate-700">
              Don&apos;t have an account?{' '}
              <Link
                to="/signup"
                state={{ from: redirectTarget }}
                className="font-bold text-sky-900 hover:text-slate-950 underline underline-offset-2"
              >
                Sign up
              </Link>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default LoginPage;