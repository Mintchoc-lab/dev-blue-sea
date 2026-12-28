import { useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Save,
  User,
  AtSign,
  Mail,
  FileText,
} from "lucide-react";

function buildProfileForm(profile) {
  return {
    displayName: profile?.displayName || "",
    username: profile?.username || "",
    email: profile?.email || "",
    bio: profile?.bio || "",
    avatar: profile?.avatar || "",
  };
}

export function AdminProfilePage({ profile, onSaveProfile }) {
  const [form, setForm] = useState(() => buildProfileForm(profile));
  const [error, setError] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const fileInputRef = useRef(null);

  const handleFieldChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError("");
    if (savedNotice) setSavedNotice("");
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("กรุณาเลือกไฟล์รูปภาพเท่านั้นครับ");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: String(reader.result || "") }));
      setError("");
      setSavedNotice("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.displayName.trim() || !form.email.trim()) {
      setError("กรุณากรอก Display Name และ Email ให้ครบครับ");
      return;
    }

    const nextProfile = {
      displayName: form.displayName.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      bio: form.bio.trim(),
      avatar: form.avatar,
    };

    onSaveProfile?.(nextProfile);
    setError("");
    setSavedNotice("บันทึกข้อมูลโปรไฟล์ Admin เรียบร้อยแล้ว");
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
        <h2 className="text-xl font-bold text-slate-900">Admin Profile</h2>
        <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
          ดูและแก้ไขข้อมูลโปรไฟล์ผู้ดูแลระบบ พร้อมอัปโหลดรูปประจำตัว
        </p>
      </div>

      {/* Saved Message */}
      {savedNotice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold text-emerald-900 bg-emerald-100/90 border border-emerald-300"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-5 sm:p-6 border border-white/65 space-y-5"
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

        {/* Avatar Upload Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-200/75">
          {form.avatar ? (
            <img
              src={form.avatar}
              alt={form.displayName || "Admin avatar"}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-sm shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-cyan-100 text-cyan-800 border-2 border-white flex items-center justify-center shrink-0">
              <User className="w-8 h-8" />
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm font-bold text-slate-900">รูปโปรไฟล์ Admin</p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-700 text-white hover:bg-cyan-800 transition cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>อัปโหลดรูปโปรไฟล์</span>
              </button>
              {form.avatar && (
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, avatar: "" }));
                    setSavedNotice("");
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-white/85 text-slate-700 border border-slate-300 hover:bg-slate-100 transition cursor-pointer"
                >
                  ลบรูป
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Name & Username */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="admin-display-name"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              Display Name *
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
              <User className="w-4 h-4 text-cyan-700 shrink-0" />
              <input
                id="admin-display-name"
                type="text"
                value={form.displayName}
                onChange={handleFieldChange("displayName")}
                className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              Username
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
              <AtSign className="w-4 h-4 text-cyan-700 shrink-0" />
              <input
                id="admin-username"
                type="text"
                value={form.username}
                onChange={handleFieldChange("username")}
                className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold text-slate-800 mb-1.5"
          >
            Email *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
            <Mail className="w-4 h-4 text-cyan-700 shrink-0" />
            <input
              id="admin-email"
              type="email"
              value={form.email}
              onChange={handleFieldChange("email")}
              className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label
            htmlFor="admin-bio"
            className="block text-xs font-semibold text-slate-800 mb-1.5"
          >
            Bio
          </label>
          <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-300 focus-within:ring-2 focus-within:ring-cyan-600">
            <FileText className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
            <textarea
              id="admin-bio"
              rows={3}
              value={form.bio}
              onChange={handleFieldChange("bio")}
              className="w-full bg-transparent text-sm text-slate-900 focus:outline-none resize-none"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save profile</span>
          </button>
        </div>
      </form>
    </section>
  );
}