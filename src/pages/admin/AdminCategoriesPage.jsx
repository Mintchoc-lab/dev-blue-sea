import { useMemo, useState } from "react";
import {
  FolderPlus,
  Search,
  Pencil,
  Trash2,
  FolderKanban,
  X,
} from "lucide-react";
import { ConfirmModal } from "../../components/ConfirmModal";

const EMPTY_CATEGORY_FORM = {
  name: "",
  description: "",
};

function buildInitialCategoryForm(initialCategory) {
  if (!initialCategory) return EMPTY_CATEGORY_FORM;
  return {
    name: initialCategory.name || "",
    description: initialCategory.description || "",
  };
}

function CategoryFormModal({
  isOpen,
  initialCategory = null,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() =>
    buildInitialCategoryForm(initialCategory)
  );
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const isEditing = Boolean(initialCategory?.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("กรุณากรอกชื่อหมวดหมู่ก่อนบันทึกครับ");
      return;
    }
    setError("");
    onSave?.({
      name: form.name.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl p-6 border border-white/80 shadow-2xl text-slate-900"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(18px)",
        }}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {isEditing
              ? "แก้ไขหมวดหมู่ (Edit Category)"
              : "สร้างหมวดหมู่ใหม่ (Create Category)"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {error && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ชื่อหมวดหมู่ *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="เช่น React, Tailwind CSS, ASCII Art"
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              รายละเอียดหมวดหมู่
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="อธิบายสั้น ๆ ว่าหมวดหมู่นี้เกี่ยวกับบทความแบบไหน"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </div>

          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-200/70 transition cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 transition cursor-pointer"
            >
              {isEditing ? "บันทึกการแก้ไข" : "สร้างหมวดหมู่"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminCategoriesPage({
  categories = [],
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return categories;
    return categories.filter(
      (cat) =>
        cat.name?.toLowerCase().includes(query) ||
        cat.description?.toLowerCase().includes(query)
    );
  }, [categories, searchQuery]);

  const openCreateModal = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleSaveCategory = (payload) => {
    if (editingCategory) {
      onUpdateCategory?.(editingCategory.id, payload);
    } else {
      onCreateCategory?.(payload);
    }
    setIsFormOpen(false);
    setEditingCategory(null);
  };

  const handleConfirmDelete = () => {
    if (!categoryToDelete) return;
    onDeleteCategory?.(categoryToDelete.id);
    setCategoryToDelete(null);
  };

  return (
    <section className="space-y-5">
      {/* Header */}
      <div
        className="rounded-2xl p-5 border border-white/65 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.58)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Category management
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
            ดูรายการหมวดหมู่ทั้งหมด ค้นหา สร้าง แก้ไข และลบหมวดหมู่ของบล็อก
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm transition cursor-pointer shrink-0"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Create category</span>
        </button>
      </div>

      {/* Search Bar */}
      <div
        className="rounded-2xl p-4 border border-white/65"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.55)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาชื่อหมวดหมู่หรือคำอธิบาย..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl text-sm bg-white/85 border border-white/80 focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />
        </div>
      </div>

      {/* Category List */}
      <div
        className="rounded-2xl border border-white/65 overflow-hidden"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.62)",
          backdropFilter: "blur(14px)",
        }}
      >
        {filteredCategories.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-600">
            ไม่พบหมวดหมู่ที่ตรงกับคำค้นหาครับ
          </div>
        ) : (
          <div className="divide-y divide-slate-200/70">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/40 transition"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-cyan-100/90 text-cyan-800 flex items-center justify-center border border-white/80 shrink-0">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                      {category.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 mt-0.5 line-clamp-2">
                      {category.description || "ไม่มีคำอธิบายหมวดหมู่"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(category)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/85 text-slate-800 border border-slate-200 hover:bg-cyan-50 transition cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryToDelete(category)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Category Modal */}
      <CategoryFormModal
        key={editingCategory?.id ?? "create-category"}
        isOpen={isFormOpen}
        initialCategory={editingCategory}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(categoryToDelete)}
        title="ยืนยันการลบหมวดหมู่"
        description={`ต้องการลบหมวดหมู่ "${categoryToDelete?.name || ""}" ใช่หรือไม่?`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setCategoryToDelete(null)}
      />
    </section>
  );
}