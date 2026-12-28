export const MEMBER_PROFILE_STORAGE_KEY = 'dev_blue_sea_member_profile';

export const DEFAULT_MEMBER_PROFILE = {
  name: 'Aquarium Reader',
  username: '',
  email: 'reader@devbluesea.io',
  bio: '',
  avatarUrl: '',
  avatarScale: 1,
  avatarPosX: 0,
  avatarPosY: 0,
  password: 'password123',
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'ยินดีต้อนรับสู่ Dev Blue Sea',
    description: 'คุณสามารถจัดการโปรไฟล์และตั้งค่าความปลอดภัยบัญชีได้ที่เมนูสมาชิก',
    time: 'เมื่อสักครู่',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'บทความใหม่: React Router Part 2',
    description: 'เรียนรู้การจัดการ Member Management และ Nested Routes',
    time: '2 ชั่วโมงที่แล้ว',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'อัปเดตธีมตู้ปลา Liquid Glass',
    description: 'ทดลองเปิด-ปิดไฟตู้ปลาได้ที่สวิตช์มุมขวาบนของ Navbar',
    time: '1 วันที่แล้ว',
    unread: false,
  },
];

export function getMemberProfile() {
  try {
    const raw = window.localStorage.getItem(MEMBER_PROFILE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_MEMBER_PROFILE };
    const parsed = JSON.parse(raw);
    const cleanedUsername =
      parsed.username === 'aquarium_diver' ? '' : parsed.username || '';
    return {
      ...DEFAULT_MEMBER_PROFILE,
      ...parsed,
      username: cleanedUsername,
      avatarUrl: parsed.avatarUrl || '',
      avatarScale:
        typeof parsed.avatarScale === 'number' ? parsed.avatarScale : 1,
      avatarPosX: typeof parsed.avatarPosX === 'number' ? parsed.avatarPosX : 0,
      avatarPosY: typeof parsed.avatarPosY === 'number' ? parsed.avatarPosY : 0,
    };
  } catch {
    return { ...DEFAULT_MEMBER_PROFILE };
  }
}

export function saveMemberProfile(updatedFields) {
  const current = getMemberProfile();
  const next = { ...current, ...updatedFields };
  window.localStorage.setItem(MEMBER_PROFILE_STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function createFreshMemberProfile(newFields = {}) {
  const fresh = {
    ...DEFAULT_MEMBER_PROFILE,
    name: newFields.name || DEFAULT_MEMBER_PROFILE.name,
    username: newFields.username || '',
    email: newFields.email || DEFAULT_MEMBER_PROFILE.email,
    password: newFields.password || DEFAULT_MEMBER_PROFILE.password,
    bio: '',
    avatarUrl: '',
    avatarScale: 1,
    avatarPosX: 0,
    avatarPosY: 0,
  };
  window.localStorage.setItem(MEMBER_PROFILE_STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}