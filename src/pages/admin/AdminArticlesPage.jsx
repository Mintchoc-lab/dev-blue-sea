import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Image as ImageIcon,
} from "lucide-react";
import { ArticleFormModal } from "../../components/ArticleFormModal";
import { ConfirmModal } from "../../components/ConfirmModal";

export function AdminArticlesPage({
  articles = [],
  categories = ["React", "CSS & UI", "JavaScript", "Aquarium Dev"],
  onCreateArticle,
  onUpdateArticle,
  onDeleteArticle,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "draft" | "published"
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [articleToDelete, setArticleToDelete] = useState(null);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const normalizedCategoryFilter = categoryFilter.trim().toLowerCase();

    return articles.filter((item) => {
      const matchesSearch =
        !normalizedQuery ||
        item.title?.toLowerCase().includes(normalizedQuery) ||
        item.excerpt?.toLowerCase().includes(normalizedQuery) ||
        item.content?.toLowerCase().includes(normalizedQuery);

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        item.category?.trim().toLowerCase() === normalizedCategoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [articles, searchQuery, statusFilter, categoryFilter]);

  const openCreateModal = () => {
    setEditingArticle(null);
    setIsFormOpen(true);
  };

  const openEditModal = (article) => {
    setEditingArticle(article);
    setIsFormOpen(true);
  };

  const handleSaveArticle = (payload) => {
    if (editingArticle) {
      onUpdateArticle?.(editingArticle.id, payload);
    } else {
      onCreateArticle?.(payload);
    }
    setIsFormOpen(false);
    setEditingArticle(null);
  };

  const handleConfirmDelete = () => {
    if (!articleToDelete) return;
    onDeleteArticle?.(articleToDelete.id);
    setArticleToDelete(null);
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
            Article management
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
            จัดการบทความทั้งหมด ค้นหา กรองสถานะ draft / published สร้าง แก้ไข และลบบทความ
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create article</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div
        className="rounded-2xl p-4 border border-white/65 grid grid-cols-1 md:grid-cols-12 gap-3"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.55)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาชื่อบทความหรือคำโปรย..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl text-sm bg-white/85 border border-white/80 focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl text-sm bg-white/85 border border-white/80 focus:outline-none focus:ring-2 focus:ring-cyan-600"
          >
            <option value="all">ทุกสถานะ (All status)</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl text-sm bg-white/85 border border-white/80 focus:outline-none focus:ring-2 focus:ring-cyan-600"
          >
            <option value="all">ทุกหมวดหมู่ (All categories)</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Articles List */}
      <div
        className="rounded-2xl border border-white/65 overflow-hidden"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.62)",
          backdropFilter: "blur(14px)",
        }}
      >
        {filteredArticles.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-600">
            ไม่พบบทความที่ตรงกับเงื่อนไขการค้นหาหรือตัวกรองครับ
          </div>
        ) : (
          <div className="divide-y divide-slate-200/70">
            {filteredArticles.map((article) => {
              const isPublished = article.status === "published";
              return (
                <div
                  key={article.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/40 transition"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {article.thumbnail ? (
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="w-20 h-14 rounded-xl object-cover border border-white/80 shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-14 rounded-xl bg-cyan-100/80 text-cyan-800 flex items-center justify-center border border-white/80 shrink-0">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                          {article.title}
                        </h3>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            isPublished
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {isPublished ? "published" : "draft"}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyan-100/90 text-cyan-900">
                          {article.category || "ทั่วไป"}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1 line-clamp-1">
                        {article.excerpt ||
                          article.content ||
                          "ไม่มีคำอธิบายย่อ"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(article)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/85 text-slate-800 border border-slate-200 hover:bg-cyan-50 transition cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setArticleToDelete(article)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create / Edit Article Modal */}
      <ArticleFormModal
        key={editingArticle?.id ?? "create-article"}
        isOpen={isFormOpen}
        initialArticle={editingArticle}
        categories={categories}
        onClose={() => {
          setIsFormOpen(false);
          setEditingArticle(null);
        }}
        onSave={handleSaveArticle}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(articleToDelete)}
        title="ยืนยันการลบบทความ"
        description={`ต้องการลบบทความ "${articleToDelete?.title || ""}" ใช่หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setArticleToDelete(null)}
      />
    </section>
  );
}