import { useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { ConfirmModal } from "../../components/ConfirmModal";

export function AdminResetPasswordPage({ onResetPassword }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleOpenConfirm = (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      setError("รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษรครับ");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("รหัสผ่านใหม่กับช่องยืนยันรหัสผ่านไม่ตรงกันครับ");
      return;
    }

    setError("");
    setIsConfirmOpen(true);
  };

  const handleConfirmReset = () => {
    onResetPassword?.(newPassword);
    setNewPassword("");
    setConfirmPassword("");
    setIsConfirmOpen(false);
  };

  return (
    <section className="space-y-5">
      {/* Header */}
      <div
        className="rounded-2xl p-5 border border-white/65"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.58)",
          backdropFilter: "blur(14px)",
        }}
      >
        <h2 className="text-xl font-bold text-slate-900">Reset password</h2>
        <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
          ตั้งรหัสผ่านใหม่สำหรับบัญชี Admin และยืนยันผ่านหน้าต่างยืนยันก่อนบันทึก
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleOpenConfirm}
        noValidate
        className="rounded-2xl p-5 sm:p-6 border border-white/65 max-w-xl space-y-4"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.62)",
          backdropFilter: "blur(14px)",
        }}
      >
        {error && (
          <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
            {error}
          </p>
        )}

        <div>
          <label
            htmlFor="admin-new-password"
            className="block text-xs font-semibold text-slate-800 mb-1.5"
          >
            New Password *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
            <KeyRound className="w-4 h-4 text-cyan-700 shrink-0" />
            <input
              id="admin-new-password"
              type="password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="อย่างน้อย 6 ตัวอักษร"
              className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-confirm-password"
            className="block text-xs font-semibold text-slate-800 mb-1.5"
          >
            Confirm New Password *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
            <ShieldCheck className="w-4 h-4 text-cyan-700 shrink-0" />
            <input
              id="admin-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
              className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm transition cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>Reset password</span>
          </button>
        </div>
      </form>

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={isConfirmOpen}
        title="ยืนยันการเปลี่ยนรหัสผ่าน Admin"
        description="คุณต้องการยืนยันการเปลี่ยนรหัสผ่านใหม่สำหรับบัญชี Admin ใช่หรือไม่?"
        confirmLabel="Reset"
        cancelLabel="Cancel"
        variant="primary"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </section>
  );
}