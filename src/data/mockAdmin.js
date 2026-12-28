export const INITIAL_CATEGORIES = [
  {
    id: "cat-highlight",
    name: "Highlight",
    slug: "highlight",
    description: "บทความเด่นและสรุปสำคัญที่คัดมาให้อ่านง่าย",
  },
  {
    id: "cat-study-plan",
    name: "Study Plan",
    slug: "study-plan",
    description: "แผนการเรียน Full-Stack, React, Git, SQL และเทคนิคทวนเนื้อหา",
  },
  {
    id: "cat-aquarium-art",
    name: "Aquarium & Art",
    slug: "aquarium-art",
    description: "งาน Liquid Glass, ASCII fish, แสงไฟตู้ปลา และงานวาดดิจิทัล",
  },
  {
    id: "cat-general",
    name: "General",
    slug: "general",
    description: "บันทึกทั่วไป การทำงาน การสัมภาษณ์ และมุมมองส่วนตัว",
  },
];

export const INITIAL_ADMIN_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "บทความร่างรอการตรวจสอบ",
    message: "มีบทความสถานะ draft อยู่ในระบบ พร้อมให้กดแก้ไขหรือเผยแพร่",
    time: "10 นาทีที่แล้ว",
    unread: true,
    targetTab: "articles",
  },
  {
    id: "notif-2",
    title: "อัปเดตหมวดหมู่บทความ",
    message: "ตรวจสอบรายการหมวดหมู่ทั้งหมดในหน้า Category management",
    time: "1 ชั่วโมงที่แล้ว",
    unread: false,
    targetTab: "categories",
  },
];

export const INITIAL_ADMIN_PROFILE = {
  displayName: "Dev Blue Sea Admin",
  username: "dev_blue_sea",
  email: "admin@devbluesea.local",
  bio: "สายเขียนเว็บและวาดรูปที่หลงใหลงาน Liquid Glass กับตู้ปลา ASCII <'))))><",
  avatar: "",
};