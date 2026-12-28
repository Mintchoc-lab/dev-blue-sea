import { useEffect, useRef, useState } from "react";
import {
  X,
  Upload,
  FileText,
  Send,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  Palette,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Eye,
  Code,
  Check,
  History,
} from "lucide-react";

const DEFAULT_CATEGORIES = ["React", "Tailwind CSS", "JavaScript", "UI/UX"];

const FONT_FAMILIES = [
  { label: "Modern Sans", value: "ui-sans-serif, system-ui, -apple-system, sans-serif" },
  { label: "Sarabun / Thai", value: "'Sarabun', 'Noto Sans Thai', sans-serif" },
  { label: "Editorial Serif", value: "Georgia, 'Times New Roman', serif" },
  { label: "Code Mono", value: "ui-monospace, SFMono-Regular, Menlo, monospace" },
];

const QUICK_FONT_SIZES = [13, 14, 16, 18, 20, 24, 28, 32];

const PRESET_TEXT_COLORS = [
  "#0f172a",
  "#0369a1",
  "#0284c7",
  "#047857",
  "#0d9488",
  "#6d28d9",
  "#be123c",
  "#c2410c",
];

const PRESET_HIGHLIGHT_COLORS = [
  "#fef08a",
  "#fde047",
  "#bae6fd",
  "#a7f3d0",
  "#fbcfe8",
  "#ddd6fe",
  "#fed7aa",
  "#e2e8f0",
];

function hexToRgba(hex, alphaPercent = 100) {
  const clean = String(hex || "#0f172a").replace("#", "");
  const normalized =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);

  const r = parseInt(normalized.slice(0, 2), 16) || 15;
  const g = parseInt(normalized.slice(2, 4), 16) || 23;
  const b = parseInt(normalized.slice(4, 6), 16) || 42;
  const alpha = Math.max(0, Math.min(100, Number(alphaPercent))) / 100;

  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
}

function buildInitialForm(initialArticle, categories) {
  const fallbackCategory = categories[0] || DEFAULT_CATEGORIES[0];
  return {
    title: initialArticle?.title || "",
    category: initialArticle?.category || fallbackCategory,
    thumbnail: initialArticle?.thumbnail || "",
    excerpt: initialArticle?.excerpt || "",
    content: initialArticle?.content || "",
    status: initialArticle?.status || "draft",
  };
}

export function ArticleFormModal({
  isOpen,
  initialArticle = null,
  categories = DEFAULT_CATEGORIES,
  onClose,
  onSave,
}) {
  const categoryOptions =
    categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  const [form, setForm] = useState(() =>
    buildInitialForm(initialArticle, categoryOptions)
  );
  const [errors, setErrors] = useState({});

  // ตัวอักษรและขนาด
  const [selectedFont, setSelectedFont] = useState(FONT_FAMILIES[0].value);
  const [fontSizeInput, setFontSizeInput] = useState("16");

  // สีตัวหนังสือ + ความโปร่งใส + ประวัติสี
  const [textHex, setTextHex] = useState("#0369a1");
  const [textOpacity, setTextOpacity] = useState(100);
  const [textHistory, setTextHistory] = useState([
    { hex: "#0f172a", opacity: 100, rgba: "rgba(15, 23, 42, 1.00)" },
    { hex: "#0369a1", opacity: 100, rgba: "rgba(3, 105, 161, 1.00)" },
  ]);

  // สีไฮไลต์ + ความโปร่งใส + ประวัติสีไฮไลต์
  const [highlightHex, setHighlightHex] = useState("#fef08a");
  const [highlightOpacity, setHighlightOpacity] = useState(75);
  const [highlightHistory, setHighlightHistory] = useState([
    { hex: "#fef08a", opacity: 75, rgba: "rgba(254, 240, 138, 0.75)" },
    { hex: "#bae6fd", opacity: 75, rgba: "rgba(186, 230, 253, 0.75)" },
  ]);

  const [activePopover, setActivePopover] = useState(null); // 'text' | 'highlight' | null
  const [showRawHtml, setShowRawHtml] = useState(false);

  const editorRef = useRef(null);
  const savedRangeRef = useRef(null);

  useEffect(() => {
    if (!isOpen || showRawHtml) return;
    if (
      editorRef.current &&
      editorRef.current.innerHTML !== (form.content || "")
    ) {
      editorRef.current.innerHTML = form.content || "";
    }
  }, [isOpen, showRawHtml, form.content]);

  if (!isOpen) return null;

  const isEditMode = Boolean(initialArticle?.id);
  const currentTextRgba = hexToRgba(textHex, textOpacity);
  const currentHighlightRgba = hexToRgba(highlightHex, highlightOpacity);

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const captureSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current?.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    const selection = window.getSelection();
    if (savedRangeRef.current && selection) {
      selection.removeAllRanges();
      selection.addRange(savedRangeRef.current);
    }
  };

  const syncEditorContent = () => {
    if (!editorRef.current) return;
    const nextHtml = editorRef.current.innerHTML;
    setForm((prev) => ({ ...prev, content: nextHtml }));
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: "" }));
    }
    captureSelection();
  };

  const pushColorToHistory = (type, entry) => {
    const setter = type === "text" ? setTextHistory : setHighlightHistory;
    setter((prev) => {
      const deduped = prev.filter((item) => item.rgba !== entry.rgba);
      return [entry, ...deduped].slice(0, 6);
    });
  };

  const applyInlineStyle = (styleProp, styleValue) => {
    restoreSelection();
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editorRef.current) return;

    const range = selection.getRangeAt(0);
    if (!editorRef.current.contains(range.commonAncestorContainer)) return;

    if (range.collapsed) {
      const span = document.createElement("span");
      span.style[styleProp] = styleValue;
      span.textContent = "\u200B";
      range.insertNode(span);

      const newRange = document.createRange();
      newRange.setStart(span.firstChild, 1);
      newRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(newRange);
    } else {
      const wrapper = document.createElement("span");
      wrapper.style[styleProp] = styleValue;
      try {
        range.surroundContents(wrapper);
      } catch {
        const fragment = range.extractContents();
        wrapper.appendChild(fragment);
        range.insertNode(wrapper);
      }
      const nextRange = document.createRange();
      nextRange.selectNodeContents(wrapper);
      selection.removeAllRanges();
      selection.addRange(nextRange);
    }

    syncEditorContent();
  };

  const applyCustomFontSize = (rawValue) => {
    const parsed = Math.max(8, Math.min(120, Number(rawValue) || 16));
    setFontSizeInput(String(parsed));
    applyInlineStyle("fontSize", `${parsed}px`);
  };

  const applyTextColor = (hex = textHex, opacity = textOpacity) => {
    const rgba = hexToRgba(hex, opacity);
    setTextHex(hex);
    setTextOpacity(opacity);
    pushColorToHistory("text", { hex, opacity, rgba });
    applyInlineStyle("color", rgba);
  };

  const applyHighlightColor = (
    hex = highlightHex,
    opacity = highlightOpacity
  ) => {
    const rgba = hexToRgba(hex, opacity);
    setHighlightHex(hex);
    setHighlightOpacity(opacity);
    pushColorToHistory("highlight", { hex, opacity, rgba });
    applyInlineStyle("backgroundColor", rgba);
  };

  const applyAlignment = (alignValue) => {
    restoreSelection();
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editorRef.current) return;

    const range = selection.getRangeAt(0);
    let block =
      range.startContainer.nodeType === Node.ELEMENT_NODE
        ? range.startContainer.closest("div, p, h1, h2, h3, li")
        : range.startContainer.parentElement?.closest("div, p, h1, h2, h3, li");

    if (!block || !editorRef.current.contains(block)) {
      const div = document.createElement("div");
      div.style.textAlign = alignValue;
      if (range.collapsed) {
        div.textContent = editorRef.current.textContent || "ข้อความ";
        editorRef.current.innerHTML = "";
        editorRef.current.appendChild(div);
      } else {
        const frag = range.extractContents();
        div.appendChild(frag);
        range.insertNode(div);
      }
    } else {
      block.style.textAlign = alignValue;
    }

    syncEditorContent();
  };

  const applyBasicCommand = (command) => {
    restoreSelection();
    document.execCommand(command, false, null);
    syncEditorContent();
  };

  const handleThumbnailUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, thumbnail: String(reader.result || "") }));
      if (errors.thumbnail) {
        setErrors((prev) => ({ ...prev, thumbnail: "" }));
      }
    };
    reader.readAsDataURL(file);
  };

  const hasMeaningfulContent = (htmlOrText) => {
    const plain = String(htmlOrText || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\u200B/g, "")
      .trim();
    return plain.length > 0;
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = "กรุณากรอกชื่อบทความครับ";
    }
    if (!form.category.trim()) {
      nextErrors.category = "กรุณาเลือกหมวดหมู่ครับ";
    }
    if (!hasMeaningfulContent(form.content)) {
      nextErrors.content = "กรุณากรอกเนื้อหาบทความครับ";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitWithStatus = (targetStatus) => (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      title: form.title.trim(),
      category: form.category.trim(),
      thumbnail: form.thumbnail.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      status: targetStatus,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/60 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div
        className="w-full max-w-5xl rounded-3xl border border-white/90 text-slate-900 overflow-hidden my-auto"
        style={{
          background:
            "linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(240, 253, 250, 0.9) 55%, rgba(224, 242, 254, 0.88) 100%)",
          backdropFilter: "blur(24px) saturate(175%)",
          boxShadow:
            "0 28px 68px rgba(2, 12, 27, 0.5), inset 0 1.5px 1px rgba(255, 255, 255, 0.95)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/80 bg-white/65">
          <div>
            <h2
              id="article-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900"
            >
              {isEditMode
                ? "แก้ไขบทความ (Edit Article)"
                : "สร้างบทความใหม่ (Create Article)"}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              พิมพ์ข้อความแล้วลากคลุมเพื่อปรับฟอนต์ ขนาด (เลือกหรือพิมพ์ px ได้) สีตัวหนังสือ ไฮไลต์ ความโปร่งใส และจัดหน้าตา
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="p-1.5 rounded-xl text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmitWithStatus(form.status)}
          noValidate
          className="p-5 sm:p-6 space-y-4"
        >
          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8">
              <label
                htmlFor="article-title"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                ชื่อบทความ *
              </label>
              <input
                id="article-title"
                type="text"
                value={form.title}
                onChange={handleFieldChange("title")}
                placeholder="เช่น จัดวาง Liquid Glass UI ด้วย Tailwind CSS"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
              {errors.title && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.title}
                </p>
              )}
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="article-category"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                หมวดหมู่ *
              </label>
              <select
                id="article-category"
                value={form.category}
                onChange={handleFieldChange("category")}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.category}
                </p>
              )}
            </div>
          </div>

          {/* Thumbnail & Excerpt */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-4">
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                รูปภาพหน้าปก (Thumbnail)
              </label>
              <div className="flex items-center gap-2.5">
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-sky-50 cursor-pointer transition shrink-0">
                  <Upload className="w-4 h-4 text-sky-700" />
                  <span>อัปโหลดรูป</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailUpload}
                    className="hidden"
                  />
                </label>

                {form.thumbnail && (
                  <div className="flex items-center gap-2">
                    <img
                      src={form.thumbnail}
                      alt="Thumbnail preview"
                      className="w-10 h-10 rounded-lg object-cover border border-slate-300"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, thumbnail: "" }))
                      }
                      className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      ลบ
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="sm:col-span-8">
              <label
                htmlFor="article-excerpt"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                คำโปรยสั้น ๆ (Excerpt)
              </label>
              <input
                id="article-excerpt"
                type="text"
                value={form.excerpt}
                onChange={handleFieldChange("excerpt")}
                placeholder="สรุปใจความสำคัญของบทความสั้น ๆ"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          </div>

          {/* Rich Editor Section */}
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="article-editor"
                className="text-xs font-semibold text-slate-800"
              >
                เนื้อหาบทความ *
              </label>

              <button
                type="button"
                onClick={() => setShowRawHtml((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-sky-50 transition cursor-pointer"
              >
                {showRawHtml ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-sky-700" />
                    <span>กลับไปหน้าจัดหน้า</span>
                  </>
                ) : (
                  <>
                    <Code className="w-3.5 h-3.5 text-sky-700" />
                    <span>ดูโค้ด HTML</span>
                  </>
                )}
              </button>
            </div>

            {/* Toolbar แถวที่ 1: ฟอนต์ + ขนาดตัวหนังสือ (พิมพ์และเลือกได้) + รูปแบบตัวอักษร + จัดหน้า */}
            <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-t-2xl border border-slate-300 bg-slate-50/95">
              {/* ฟอนต์ */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                <Type className="w-3.5 h-3.5 text-sky-800 shrink-0" />
                <select
                  aria-label="ฟอนต์ตัวหนังสือ"
                  value={selectedFont}
                  onChange={(e) => {
                    const fontVal = e.target.value;
                    setSelectedFont(fontVal);
                    applyInlineStyle("fontFamily", fontVal);
                  }}
                  className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f.label} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* ขนาดตัวอักษร: พิมพ์ระบุเองได้ + เลือกจากลิสต์ได้ */}
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200">
                <span className="text-[11px] font-semibold text-slate-600">
                  ขนาด:
                </span>
                <input
                  type="number"
                  min={8}
                  max={120}
                  aria-label="พิมพ์ระบุขนาดตัวอักษร (px)"
                  value={fontSizeInput}
                  onChange={(e) => setFontSizeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      applyCustomFontSize(fontSizeInput);
                    }
                  }}
                  onBlur={() => applyCustomFontSize(fontSizeInput)}
                  className="w-12 px-1 py-0.5 text-xs font-bold text-slate-900 bg-slate-100 rounded border border-slate-200 text-center focus:outline-none focus:ring-1 focus:ring-sky-600"
                />
                <span className="text-[11px] text-slate-500">px</span>
                <select
                  aria-label="เลือกขนาดตัวอักษรสำเร็จรูป"
                  value={fontSizeInput}
                  onChange={(e) => applyCustomFontSize(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-sky-800 focus:outline-none cursor-pointer"
                >
                  {QUICK_FONT_SIZES.map((sz) => (
                    <option key={sz} value={String(sz)}>
                      {sz}px
                    </option>
                  ))}
                </select>
              </div>

              <span className="h-5 w-px bg-slate-300 hidden sm:inline-block" />

              {/* แต่งตัวอักษรหลากหลาย */}
              <div className="inline-flex items-center gap-0.5 bg-white border border-slate-200 rounded-lg p-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("bold");
                  }}
                  title="ตัวหนา"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("italic");
                  }}
                  title="ตัวเอียง"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("underline");
                  }}
                  title="ขีดเส้นใต้"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <Underline className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("strikeThrough");
                  }}
                  title="ขีดทับ"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <Strikethrough className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* ลิสต์ */}
              <div className="inline-flex items-center gap-0.5 bg-white border border-slate-200 rounded-lg p-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("insertUnorderedList");
                  }}
                  title="ลิสต์หัวข้อจุด"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyBasicCommand("insertOrderedList");
                  }}
                  title="ลิสต์ตัวเลข"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* จัดตำแหน่งข้อความ */}
              <div className="inline-flex items-center gap-0.5 bg-white border border-slate-200 rounded-lg p-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyAlignment("left");
                  }}
                  title="จัดชิดซ้าย"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyAlignment("center");
                  }}
                  title="จัดกึ่งกลาง"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyAlignment("right");
                  }}
                  title="จัดชิดขวา"
                  className="p-1.5 rounded-md text-slate-800 hover:bg-sky-100 transition cursor-pointer"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Toolbar แถวที่ 2: สีตัวหนังสือ + สีไฮไลต์ + มองเห็นสีที่เลือก + ประวัติสีเดิม */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 py-2 border-x border-b border-slate-300 bg-sky-50/70">
              <div className="flex flex-wrap items-center gap-2">
                {/* ปุ่มเปิดแผงสีตัวหนังสือ */}
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    captureSelection();
                  }}
                  onClick={() =>
                    setActivePopover((prev) => (prev === "text" ? null : "text"))
                  }
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-sky-500 text-xs font-semibold text-slate-800 shadow-2xs transition cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-sky-700" />
                  <span>สีตัวหนังสือ</span>
                  <span
                    className="w-4 h-4 rounded-full border border-slate-400 shrink-0"
                    style={{ backgroundColor: currentTextRgba }}
                  />
                  <span className="text-[11px] text-slate-500">
                    {textOpacity}%
                  </span>
                </button>

                {/* ปุ่มเปิดแผงสีไฮไลต์ */}
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    captureSelection();
                  }}
                  onClick={() =>
                    setActivePopover((prev) =>
                      prev === "highlight" ? null : "highlight"
                    )
                  }
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-sky-500 text-xs font-semibold text-slate-800 shadow-2xs transition cursor-pointer"
                >
                  <Highlighter className="w-3.5 h-3.5 text-amber-700" />
                  <span>สีไฮไลต์</span>
                  <span
                    className="w-4 h-4 rounded-full border border-slate-400 shrink-0"
                    style={{ backgroundColor: currentHighlightRgba }}
                  />
                  <span className="text-[11px] text-slate-500">
                    {highlightOpacity}%
                  </span>
                </button>
              </div>

              {/* แถบประวัติสีเดิมที่เลือกแล้ว (กดคลิกใช้ซ้ำได้เลย) */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <History className="w-3.5 h-3.5 text-sky-700" />
                  <span>สีล่าสุด:</span>
                </span>

                <div className="flex items-center gap-1">
                  {textHistory.map((item) => (
                    <button
                      key={`th-${item.rgba}`}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyTextColor(item.hex, item.opacity);
                      }}
                      title={`สีตัวหนังสือ ${item.hex} (${item.opacity}%)`}
                      className="w-5 h-5 rounded-full border-2 border-white shadow-xs hover:scale-110 transition cursor-pointer"
                      style={{ backgroundColor: item.rgba }}
                    />
                  ))}
                </div>

                <span className="h-3.5 w-px bg-slate-300" />

                <div className="flex items-center gap-1">
                  {highlightHistory.map((item) => (
                    <button
                      key={`hh-${item.rgba}`}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyHighlightColor(item.hex, item.opacity);
                      }}
                      title={`สีไฮไลต์ ${item.hex} (${item.opacity}%)`}
                      className="w-5 h-5 rounded-md border border-slate-400/70 shadow-2xs hover:scale-110 transition cursor-pointer"
                      style={{ backgroundColor: item.rgba }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Popover เลือกสี + ความโปร่งใส + ประวัติสี */}
            {activePopover && (
              <div className="mt-2 p-4 rounded-2xl border border-slate-300 bg-white shadow-xl space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {activePopover === "text"
                        ? "ตั้งค่าสีตัวหนังสือ & ความโปร่งใส"
                        : "ตั้งค่าสีไฮไลต์ & ความโปร่งใส"}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-300"
                      style={
                        activePopover === "text"
                          ? { color: currentTextRgba, backgroundColor: "#f8fafc" }
                          : { backgroundColor: currentHighlightRgba, color: "#0f172a" }
                      }
                    >
                      ตัวอย่างสี
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePopover(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    ปิด
                  </button>
                </div>

                {/* พาเลตต์สี + Color Picker อิสระ */}
                <div className="flex flex-wrap items-center gap-2">
                  {(activePopover === "text"
                    ? PRESET_TEXT_COLORS
                    : PRESET_HIGHLIGHT_COLORS
                  ).map((presetHex) => {
                    const currentHex =
                      activePopover === "text" ? textHex : highlightHex;
                    const isSelected =
                      currentHex.toLowerCase() === presetHex.toLowerCase();
                    return (
                      <button
                        key={presetHex}
                        type="button"
                        onClick={() => {
                          if (activePopover === "text") {
                            setTextHex(presetHex);
                          } else {
                            setHighlightHex(presetHex);
                          }
                        }}
                        className={`w-7 h-7 rounded-full border flex items-center justify-center transition cursor-pointer ${
                          isSelected
                            ? "ring-2 ring-sky-600 ring-offset-1 border-white"
                            : "border-slate-300 hover:scale-105"
                        }`}
                        style={{ backgroundColor: presetHex }}
                        aria-label={`เลือกสี ${presetHex}`}
                      >
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-sky-900 drop-shadow" />
                        )}
                      </button>
                    );
                  })}

                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                    <span>เลือกสีเอง:</span>
                    <input
                      type="color"
                      value={activePopover === "text" ? textHex : highlightHex}
                      onChange={(e) => {
                        if (activePopover === "text") {
                          setTextHex(e.target.value);
                        } else {
                          setHighlightHex(e.target.value);
                        }
                      }}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer"
                    />
                  </label>
                </div>

                {/* สไลเดอร์ปรับความโปร่งใส */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <label className="text-xs font-semibold text-slate-700 shrink-0">
                    ความโปร่งใส:{" "}
                    <span className="font-bold text-sky-800">
                      {activePopover === "text"
                        ? `${textOpacity}%`
                        : `${highlightOpacity}%`}
                    </span>
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={
                      activePopover === "text" ? textOpacity : highlightOpacity
                    }
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (activePopover === "text") {
                        setTextOpacity(val);
                      } else {
                        setHighlightOpacity(val);
                      }
                    }}
                    className="flex-1 accent-sky-700 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (activePopover === "text") {
                        applyTextColor(textHex, textOpacity);
                      } else {
                        applyHighlightColor(highlightHex, highlightOpacity);
                      }
                      setActivePopover(null);
                    }}
                    className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition cursor-pointer shrink-0"
                  >
                    นำไปใช้กับข้อความ
                  </button>
                </div>
              </div>
            )}

            {/* พื้นที่พิมพ์เนื้อหาขนาดใหญ่ */}
            {showRawHtml ? (
              <textarea
                rows={12}
                value={form.content}
                onChange={handleFieldChange("content")}
                className="w-full rounded-b-2xl border border-slate-300 bg-slate-950 text-cyan-100 font-mono text-xs sm:text-sm p-4 leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            ) : (
              <div
                id="article-editor"
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={syncEditorContent}
                onKeyUp={captureSelection}
                onMouseUp={captureSelection}
                onBlur={syncEditorContent}
                data-placeholder="พิมพ์เนื้อหาบทความที่นี่ แล้วลากคลุมคำเพื่อปรับฟอนต์ ขนาด สี ไฮไลต์ หรือจัดกึ่งกลางได้เลย..."
                className="min-h-[300px] max-h-[460px] overflow-y-auto w-full rounded-b-2xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-600 empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400"
              />
            )}

            {errors.content && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {errors.content}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-200/80">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="button"
              onClick={handleSubmitWithStatus("draft")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-100 text-amber-950 border border-amber-300 hover:bg-amber-200/80 transition cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Save as draft</span>
            </button>
            <button
              type="button"
              onClick={handleSubmitWithStatus("published")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-700 text-white hover:bg-sky-800 shadow-sm transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Save and publish</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}