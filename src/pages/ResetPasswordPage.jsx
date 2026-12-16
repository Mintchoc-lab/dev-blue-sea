import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import MemberLayout from '../components/MemberLayout';
import { getMemberProfile, saveMemberProfile } from '../data/mockMember';

export function ResetPasswordPage({ lampOn = false, profile, onProfileUpdate }) {
  const currentProfile = profile || getMemberProfile();

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  const toggleShow = (key) => {
    setShowPasswords((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // ตรวจสอบความถูกต้องก่อนเปิด Dialog ยืนยัน (Requirement #3)
  const handleOpenConfirmDialog = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const storedPassword = currentProfile.password || 'password123';

    if (!formData.currentPassword) {
      nextErrors.currentPassword = 'กรุณากรอกรหัสผ่านปัจจุบัน';
    } else if (formData.currentPassword !== storedPassword) {
      nextErrors.currentPassword = 'รหัสผ่านปัจจุบันไม่ถูกต้อง';
    }

    if (!formData.newPassword) {
      nextErrors.newPassword = 'กรุณากรอกรหัสผ่านใหม่';
    } else if (formData.newPassword.length < 6) {
      nextErrors.newPassword = 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร';
    } else if (formData.newPassword === formData.currentPassword) {
      nextErrors.newPassword = 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม';
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'กรุณายืนยันรหัสผ่านใหม่';
    } else if (formData.confirmPassword !== formData.newPassword) {
      nextErrors.confirmPassword = 'ยืนยันรหัสผ่านใหม่ไม่ตรงกัน';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setSuccessMessage('');
      return;
    }

    setConfirmModalOpen(true);
  };

  // ยืนยันการเปลี่ยนรหัสผ่านจาก Dialog / Modal
  const handleConfirmResetPassword = () => {
    const updated = saveMemberProfile({
      password: formData.newPassword,
    });

    if (typeof onProfileUpdate === 'function') {
      onProfileUpdate(updated);
    }

    setConfirmModalOpen(false);
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setFieldErrors({});
    setSuccessMessage('เปลี่ยนรหัสผ่านสำเร็จเรียบร้อยแล้ว!');
  };

  return (
    <MemberLayout lampOn={lampOn} profile={currentProfile}>
      <div>
        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200 mb-2">
            Member Settings • Security
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Reset password
          </h1>
          <p className="text-xs sm:text-sm text-slate-700 mt-1">
            ตั้งรหัสผ่านใหม่เพื่อความปลอดภัยของบัญชี Dev Blue Sea
          </p>
        </div>

        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-5 flex items-center gap-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleOpenConfirmDialog} noValidate className="space-y-4">
          {/* Current Password */}
          <div>
            <label
              htmlFor="current-password"
              className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
            >
              Current Password
            </label>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: fieldErrors.currentPassword
                  ? '1.5px solid rgba(225, 29, 72, 0.85)'
                  : '1px solid rgba(148, 163, 184, 0.45)',
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
            >
              <Lock className="w-4 h-4 text-sky-700 shrink-0" />
              <input
                id="current-password"
                type={showPasswords.current ? 'text' : 'password'}
                value={formData.currentPassword}
                onChange={handleChange('currentPassword')}
                placeholder="กรอกรหัสผ่านปัจจุบัน (ค่าเริ่มต้น: password123)"
                className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleShow('current')}
                aria-label={
                  showPasswords.current ? 'ซ่อนรหัสผ่านปัจจุบัน' : 'แสดงรหัสผ่านปัจจุบัน'
                }
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 transition cursor-pointer"
              >
                {showPasswords.current ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {fieldErrors.currentPassword && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {fieldErrors.currentPassword}
              </p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label
              htmlFor="new-password"
              className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
            >
              New Password
            </label>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: fieldErrors.newPassword
                  ? '1.5px solid rgba(225, 29, 72, 0.85)'
                  : '1px solid rgba(148, 163, 184, 0.45)',
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
            >
              <KeyRound className="w-4 h-4 text-sky-700 shrink-0" />
              <input
                id="new-password"
                type={showPasswords.next ? 'text' : 'password'}
                value={formData.newPassword}
                onChange={handleChange('newPassword')}
                placeholder="อย่างน้อย 6 ตัวอักษร"
                className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleShow('next')}
                aria-label={
                  showPasswords.next ? 'ซ่อนรหัสผ่านใหม่' : 'แสดงรหัสผ่านใหม่'
                }
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 transition cursor-pointer"
              >
                {showPasswords.next ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {fieldErrors.newPassword && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {fieldErrors.newPassword}
              </p>
            )}
          </div>

          {/* Confirm New Password */}
          <div>
            <label
              htmlFor="confirm-new-password"
              className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
            >
              Confirm New Password
            </label>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: fieldErrors.confirmPassword
                  ? '1.5px solid rgba(225, 29, 72, 0.85)'
                  : '1px solid rgba(148, 163, 184, 0.45)',
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
            >
              <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
              <input
                id="confirm-new-password"
                type={showPasswords.confirm ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange('confirmPassword')}
                placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleShow('confirm')}
                aria-label={
                  showPasswords.confirm
                    ? 'ซ่อนการยืนยันรหัสผ่าน'
                    : 'แสดงการยืนยันรหัสผ่าน'
                }
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 transition cursor-pointer"
              >
                {showPasswords.confirm ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {fieldErrors.confirmPassword && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>Reset password</span>
            </button>
          </div>
        </form>
      </div>

      {/* Dialog / Modal ยืนยันก่อนเปลี่ยนรหัสผ่าน (Requirement #3 Hint) */}
      {confirmModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-password-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white text-slate-900 p-6 sm:p-7 shadow-2xl border border-slate-200 text-center">
            <button
              type="button"
              onClick={() => setConfirmModalOpen(false)}
              aria-label="ปิดหน้าต่างยืนยัน"
              className="w-8 h-8 rounded-full hover:bg-slate-100 inline-flex items-center justify-center text-slate-500 hover:text-slate-800 absolute right-4 top-4 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto mb-3.5 w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>

            <h2
              id="reset-password-dialog-title"
              className="text-lg sm:text-xl font-bold text-slate-950 mb-1.5"
            >
              ยืนยันการเปลี่ยนรหัสผ่าน
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
              คุณต้องการเปลี่ยนรหัสผ่านของบัญชี{' '}
              <strong className="text-slate-900">{currentProfile.email}</strong>{' '}
              ใช่หรือไม่?
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmResetPassword}
                className="py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
              >
                ยืนยันเปลี่ยนรหัสผ่าน
              </button>
            </div>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}

export default ResetPasswordPage;