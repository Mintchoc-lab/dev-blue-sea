import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';

const STORAGE_KEY = 'dev_blue_sea_mock_users';

const DEFAULT_MOCK_USERS = [
  {
    name: 'Kento Diver',
    email: ' diver@devbluesea.io',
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
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MOCK_USERS;
  } catch {
    return DEFAULT_MOCK_USERS;
  }
}

export function SignUpPage({ lampOn = false, onAuthSuccess }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!trimmedName) {
      nextErrors.name = 'กรุณากรอกชื่อสำหรับแสดงบนบล็อก';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'ชื่อสำหรับแสดงต้องมีอย่างน้อย 2 ตัวอักษร';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'กรุณากรอกอีเมล';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง (ตัวอย่าง: name@example.com)';
    } else {
      const existingUsers = getStoredUsers();
      const isDuplicate = existingUsers.some(
        (user) => String(user.email || '').trim().toLowerCase() === trimmedEmail
      );
      if (isDuplicate) {
        nextErrors.email = 'อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่นหรือเข้าสู่ระบบ';
      }
    }

    if (!password) {
      nextErrors.password = 'กรุณากำหนดรหัสผ่าน';
    } else if (password.length < 6) {
      nextErrors.password = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    }

    return {
      isValid: Object.keys(nextErrors).length === 0,
      nextErrors,
      cleanUser: {
        name: trimmedName,
        email: trimmedEmail,
        password,
      },
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, nextErrors, cleanUser } = validateForm();

    if (!isValid) {
      setErrors(nextErrors);
      return;
    }

    const currentUsers = getStoredUsers();
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...currentUsers, cleanUser])
      );
    } catch {
      // ข้ามเงียบ ๆ หากเบราว์เซอร์จำกัดการเข้าถึง localStorage
    }

    const publicProfile = {
      name: cleanUser.name,
      email: cleanUser.email,
    };

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess(publicProfile);
    }

    setSubmittedUser(publicProfile);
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
        {submittedUser ? (
          /* Success State (Requirement #2) */
          <div className="text-center py-4 space-y-5">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200">
                <Sparkles className="w-3.5 h-3.5 text-sky-700" />
                <span>Account Created</span>
              </span>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                สมัครสมาชิกสำเร็จแล้ว!
              </h1>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                ยินดีต้อนรับสู่ <strong className="text-slate-950">Dev Blue Sea</strong>{' '}
                คุณ <strong className="text-slate-950">{submittedUser.name}</strong> (
                <span className="text-sky-900 font-medium">{submittedUser.email}</span>)
              </p>
            </div>

            <div className="rounded-2xl bg-white/75 border border-white p-4 text-xs text-slate-700">
              บัญชีจำลองพร้อมใช้งานสำหรับทดลองฟีเจอร์บนบล็อกและหน้า Log in ถัดไปครับ
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="w-full py-3 px-5 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* ฟอร์ม Sign Up */
          <div>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200 mb-2.5">
                Dev Blue Sea • Member
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Sign up
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                สร้างบัญชีสำหรับอ่านและโต้ตอบบน Personal Blog
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* ชื่อที่แสดง */}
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
                    border: errors.name
                      ? '1.5px solid rgba(225, 29, 72, 0.85)'
                      : '1px solid rgba(148, 163, 184, 0.45)',
                  }}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
                >
                  <User className="w-4 h-4 text-sky-700 shrink-0" />
                  <input
                    id="signup-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Username"
                    className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* อีเมล */}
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
                    border: errors.email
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
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* รหัสผ่าน */}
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
                    border: errors.password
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
                {errors.password && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-5 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer"
              >
                Create account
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