import { Bell, ExternalLink } from "lucide-react";

export function AdminNotificationsPage({
  notifications = [],
  onViewNotification,
}) {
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
        <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
        <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
          รายการแจ้งเตือนในระบบ Admin กดปุ่ม View เพื่อไปยังหน้าที่เกี่ยวข้อง
        </p>
      </div>

      {/* Notification List */}
      <div
        className="rounded-2xl border border-white/65 overflow-hidden"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.62)",
          backdropFilter: "blur(14px)",
        }}
      >
        {notifications.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-600">
            ไม่มีรายการแจ้งเตือนในขณะนี้ครับ
          </div>
        ) : (
          <div className="divide-y divide-slate-200/70">
            {notifications.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/40 transition"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      item.unread
                        ? "bg-cyan-100 text-cyan-800 border-cyan-200"
                        : "bg-white/75 text-slate-600 border-slate-200"
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      {item.unread && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-700 text-white">
                          Unread
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                      {item.message}
                    </p>
                    {item.time && (
                      <p className="text-[11px] text-slate-500 mt-1">
                        {item.time}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onViewNotification?.(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/90 text-cyan-900 border border-cyan-200 hover:bg-cyan-50 transition cursor-pointer self-end sm:self-center shrink-0"
                >
                  <span>View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}