import { useRef, useState } from 'react';
import {
  AlertCircle,
  AtSign,
  Camera,
  CheckCircle2,
  FileText,
  Mail,
  Move,
  RotateCcw,
  Save,
  Trash2,
  User,
  ZoomIn,
} from 'lucide-react';
import MemberLayout from '../components/MemberLayout';
import { DEFAULT_MEMBER_PROFILE, saveMemberProfile } from '../data/mockMember';

const LEGACY_DEFAULT_BIO =
  'Frontend developer exploring React, Tailwind CSS, and deep-sea UI design.';

function normalizeProfileState(sourceProfile) {
  const base = sourceProfile || DEFAULT_MEMBER_PROFILE;
  const cleanedBio = base.bio === LEGACY_DEFAULT_BIO ? '' : base.bio || '';

  return {
    name: base.name || '',
    username: base.username || '',
    email: base.email || '',
    bio: cleanedBio,
    avatarUrl: base.avatarUrl || '',
    avatarScale: typeof base.avatarScale === 'number' ? base.avatarScale : 1,
    avatarPosX: typeof base.avatarPosX === 'number' ? base.avatarPosX : 0,
    avatarPosY: typeof base.avatarPosY === 'number' ? base.avatarPosY : 0,
  };
}

function AvatarPreviewCircle({
  avatarUrl,
  name,
  scale = 1,
  posX = 0,
  posY = 0,
  sizeClass = 'w-24 h-24',
  draggable = false,
  onPointerDown,
}) {
  if (!avatarUrl) {
    return (
      <div
        aria-label="Default profile avatar"
        className={`${sizeClass} rounded-full bg-linear-to-b from-sky-100 to-cyan-200 text-sky-900 border-2 border-white shadow-sm flex flex-col items-center justify-center select-none`}
      >
        <User className="w-8 h-8 text-sky-700" />
        <span className="text-[9px] font-mono font-bold text-sky-800 mt-0.5">
          {`><'>`}
        </span>
      </div>
    );
  }

  return (
    <div
      onPointerDown={onPointerDown}
      className={`${sizeClass} rounded-full overflow-hidden border-2 border-sky-300 shadow-sm bg-slate-100 relative select-none ${
        draggable ? 'cursor-grab active:cursor-grabbing touch-none' : ''
      }`}
    >
      <img
        src={avatarUrl}
        alt={name || 'Profile avatar'}
        draggable={false}
        style={{
          transform: `translate(${posX}%, ${posY}%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="w-full h-full object-cover pointer-events-none"
      />
    </div>
  );
}

export function ProfilePage({ lampOn = false, profile, onProfileUpdate }) {
  const initialProfile = profile || DEFAULT_MEMBER_PROFILE;
  const fileInputRef = useRef(null);
  const dragStateRef = useRef(null);

  const [formData, setFormData] = useState(() =>
    normalizeProfileState(initialProfile)
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [uploadError, setUploadError] = useState('');
  const [saveSuccessMessage, setSaveSuccessMessage] = useState('');

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (saveSuccessMessage) {
      setSaveSuccessMessage('');
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError('');
    setSaveSuccessMessage('');

    if (!file.type.startsWith('image/')) {
      setUploadError('กรุณาเลือกไฟล์รูปภาพเท่านั้น (PNG, JPG, WebP)');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setUploadError('ขนาดไฟล์รูปภาพต้องไม่เกิน 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({
          ...prev,
          avatarUrl: reader.result,
          avatarScale: 1,
          avatarPosX: 0,
          avatarPosY: 0,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setFormData((prev) => ({
      ...prev,
      avatarUrl: '',
      avatarScale: 1,
      avatarPosX: 0,
      avatarPosY: 0,
    }));
    setUploadError('');
    setSaveSuccessMessage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResetCrop = () => {
    setFormData((prev) => ({
      ...prev,
      avatarScale: 1,
      avatarPosX: 0,
      avatarPosY: 0,
    }));
    if (saveSuccessMessage) setSaveSuccessMessage('');
  };

  const handlePointerDown = (e) => {
    if (!formData.avatarUrl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: formData.avatarPosX,
      originY: formData.avatarPosY,
    };
    if (saveSuccessMessage) setSaveSuccessMessage('');
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current) return;
    const dx = ((e.clientX - dragStateRef.current.startX) / 96) * 100;
    const dy = ((e.clientY - dragStateRef.current.startY) / 96) * 100;
    const nextX = Math.max(
      -45,
      Math.min(45, Math.round(dragStateRef.current.originX + dx))
    );
    const nextY = Math.max(
      -45,
      Math.min(45, Math.round(dragStateRef.current.originY + dy))
    );
    setFormData((prev) => ({
      ...prev,
      avatarPosX: nextX,
      avatarPosY: nextY,
    }));
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'กรุณากรอกชื่อที่แสดง';
    }
    if (!formData.username.trim()) {
      nextErrors.username = 'กรุณากรอก Username';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'กรุณากรอกอีเมล';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setSaveSuccessMessage('');
      return;
    }

    const updated = saveMemberProfile({
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim().toLowerCase(),
      bio: formData.bio.trim(),
      avatarUrl: formData.avatarUrl,
      avatarScale: formData.avatarScale,
      avatarPosX: formData.avatarPosX,
      avatarPosY: formData.avatarPosY,
    });

    if (typeof onProfileUpdate === 'function') {
      onProfileUpdate(updated);
    }

    setSaveSuccessMessage('บันทึกการแก้ไขโปรไฟล์เรียบร้อยแล้ว!');
  };

  const currentSidebarProfile = {
    ...initialProfile,
    ...formData,
  };

  return (
    <MemberLayout lampOn={lampOn} profile={currentSidebarProfile}>
      <div>
        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-900 border border-sky-200 mb-2">
            Member Settings • Profile
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-700 mt-1">
            ดูและแก้ไขข้อมูลโปรไฟล์ รวมถึงอัปโหลดและปรับขนาด/ตำแหน่งรูปประจำตัว
          </p>
        </div>

        {saveSuccessMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-5 flex items-center gap-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveSuccessMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* ส่วนอัปโหลดรูปโปรไฟล์ + ปรับขนาดและตำแหน่ง */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/75 border border-slate-200/85 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="shrink-0 mx-auto sm:mx-0"
              >
                <AvatarPreviewCircle
                  avatarUrl={formData.avatarUrl}
                  name={formData.name}
                  scale={formData.avatarScale}
                  posX={formData.avatarPosX}
                  posY={formData.avatarPosY}
                  sizeClass="w-24 h-24"
                  draggable={Boolean(formData.avatarUrl)}
                  onPointerDown={handlePointerDown}
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <p className="text-sm font-bold text-slate-950">
                  รูปโปรไฟล์ (Avatar)
                </p>
                <p className="text-xs text-slate-600 mt-0.5 mb-3">
                  รองรับไฟล์ JPG, PNG หรือ WebP ขนาดไม่เกิน 2MB (ลากที่รูปเพื่อเลื่อนตำแหน่งได้)
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>อัปโหลดรูปโปรไฟล์</span>
                  </button>

                  {formData.avatarUrl && (
                    <>
                      <button
                        type="button"
                        onClick={handleResetCrop}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-sky-50 text-slate-800 border border-slate-300 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-sky-700" />
                        <span>รีเซ็ตตำแหน่ง</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>ใช้รูป Default</span>
                      </button>
                    </>
                  )}
                </div>

                {uploadError && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{uploadError}</span>
                  </p>
                )}
              </div>
            </div>

            {formData.avatarUrl && (
              <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs text-slate-800">
                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <ZoomIn className="w-3.5 h-3.5 text-sky-700" />
                      ขนาดรูป (Zoom)
                    </span>
                    <span className="font-mono text-sky-900">
                      {formData.avatarScale.toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="2.5"
                    step="0.1"
                    value={formData.avatarScale}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        avatarScale: parseFloat(e.target.value),
                      }));
                      if (saveSuccessMessage) setSaveSuccessMessage('');
                    }}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Move className="w-3.5 h-3.5 text-sky-700" />
                      ซ้าย / ขวา (X)
                    </span>
                    <span className="font-mono text-sky-900">
                      {formData.avatarPosX}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    step="1"
                    value={formData.avatarPosX}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        avatarPosX: parseInt(e.target.value, 10),
                      }));
                      if (saveSuccessMessage) setSaveSuccessMessage('');
                    }}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Move className="w-3.5 h-3.5 text-sky-700" />
                      บน / ล่าง (Y)
                    </span>
                    <span className="font-mono text-sky-900">
                      {formData.avatarPosY}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    step="1"
                    value={formData.avatarPosY}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        avatarPosY: parseInt(e.target.value, 10),
                      }));
                      if (saveSuccessMessage) setSaveSuccessMessage('');
                    }}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Display Name และ Username อยู่แถวเดียวกัน */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
              >
                Display Name
              </label>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  border: fieldErrors.name
                    ? '1.5px solid rgba(225, 29, 72, 0.85)'
                    : '1px solid rgba(148, 163, 184, 0.45)',
                }}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
              >
                <User className="w-4 h-4 text-sky-700 shrink-0" />
                <input
                  id="profile-name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange('name')}
                  placeholder="ชื่อที่แสดงบนบล็อก"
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
                htmlFor="profile-username"
                className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
              >
                Username
              </label>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  border: fieldErrors.username
                    ? '1.5px solid rgba(225, 29, 72, 0.85)'
                    : '1px solid rgba(148, 163, 184, 0.45)',
                }}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
              >
                <AtSign className="w-4 h-4 text-sky-700 shrink-0" />
                <input
                  id="profile-username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange('username')}
                  placeholder="username"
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
              htmlFor="profile-email"
              className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
            >
              Email
            </label>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: fieldErrors.email
                  ? '1.5px solid rgba(225, 29, 72, 0.85)'
                  : '1px solid rgba(148, 163, 184, 0.45)',
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
            >
              <Mail className="w-4 h-4 text-sky-700 shrink-0" />
              <input
                id="profile-email"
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

          {/* Bio */}
          <div>
            <label
              htmlFor="profile-bio"
              className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
            >
              Bio
            </label>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: '1px solid rgba(148, 163, 184, 0.45)',
              }}
              className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-2xl focus-within:border-sky-600 transition"
            >
              <FileText className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
              <textarea
                id="profile-bio"
                rows={3}
                value={formData.bio}
                onChange={handleChange('bio')}
                placeholder="เขียนแนะนำตัวสั้น ๆ เกี่ยวกับคุณ..."
                className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none resize-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-md transition cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save changes</span>
            </button>
          </div>
        </form>
      </div>
    </MemberLayout>
  );
}

export default ProfilePage;