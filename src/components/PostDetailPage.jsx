import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Lock,
  MessageSquare,
  Share2,
  SmilePlus,
  User,
  X,
} from 'lucide-react';
import { fetchBlogPostById, formatPostDate } from '../utils/blogHelpers';

export function PostDetailPage({ lampOn = false, currentUser = null }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const isLoggedIn = Boolean(currentUser);
  const [likesCount, setLikesCount] = useState(321);
  const [commentText, setCommentText] = useState('');
  const [copied, setCopied] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(
    'This article has been copied to your clipboard.'
  );
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [linkCopiedInMenu, setLinkCopiedInMenu] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authActionLabel, setAuthActionLabel] = useState('กดไลก์หรือแสดงความคิดเห็น');

  useEffect(() => {
    let isCancelled = false;

    const loadPost = async () => {
      setIsLoading(true);
      try {
        const foundPost = await fetchBlogPostById(id);
        if (!isCancelled) {
          setPost(foundPost);
          setLikesCount(
            typeof foundPost?.likes === 'number' ? foundPost.likes : 321
          );
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Error loading post detail:', error);
          setPost(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadPost();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!toastOpen) return;
    const timer = setTimeout(() => {
      setToastOpen(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, [toastOpen]);

  const openLoginAlert = (actionText) => {
    if (isLoggedIn) return;
    setAuthActionLabel(actionText);
    setAuthDialogOpen(true);
  };

  const handleGoToSignUp = () => {
    setAuthDialogOpen(false);
    navigate('/signup', { state: { from: location.pathname } });
  };

  const handleGoToLogin = () => {
    setAuthDialogOpen(false);
    navigate('/login', { state: { from: location.pathname } });
  };

  const handleLikeClick = () => {
    if (!isLoggedIn) {
      openLoginAlert('กดไลก์บทความ');
      return;
    }
    setLikesCount((prev) => prev + 1);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      openLoginAlert('แสดงความคิดเห็น');
      return;
    }
    if (!commentText.trim()) return;
    setCommentText('');
  };

  const handleCopyLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // fallback เงียบ ๆ กรณีเบราว์เซอร์บล็อก clipboard
    }
    setCopied(true);
    setToastMessage('This article has been copied to your clipboard.');
    setToastOpen(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleShareMenu = () => {
    setLinkCopiedInMenu(false);
    setShareMenuOpen((prev) => !prev);
  };

  const handleCopyFromShareMenu = async () => {
    await handleCopyLink();
    setLinkCopiedInMenu(true);
    setTimeout(() => {
      setShareMenuOpen(false);
      setLinkCopiedInMenu(false);
    }, 900);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareUrlEncoded = encodeURIComponent(shareUrl);
  const shareTitleEncoded = encodeURIComponent(post?.title || 'Dev Blue Sea Note');

  const hasCredit = Boolean(
    post?.imageCredit || post?.imageSource || post?.imageSourceUrl
  );

  const showTopBackButton = isLoading || Boolean(post);

  return (
    <article className="w-full max-w-4xl mx-auto py-6 sm:py-8 px-2 sm:px-4 text-slate-900">
      {/* ปุ่มย้อนกลับด้านบน (ซ่อนเมื่ออยู่ในหน้า Page Not Found เพื่อไม่ให้ปุ่มซ้ำ) */}
      {showTopBackButton && (
        <div className="mb-5">
          <Link
            to="/"
            className="liquid-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-900 hover:bg-white transition"
          >
            <ArrowLeft className="w-4 h-4 text-sky-700" />
            <span>กลับไปหน้าหลัก</span>
          </Link>
        </div>
      )}

      {isLoading ? (
        <div className="liquid-glass-card rounded-[28px] p-12 text-center text-sm sm:text-base font-medium text-slate-800">
          Loading note...
        </div>
      ) : !post ? (
        <div className="liquid-glass-card rounded-[28px] p-8 sm:p-12 text-center">
          <div className="liquid-glass-panel max-w-xl mx-auto rounded-[22px] px-6 py-8 sm:px-9 sm:py-10">
            <span className="liquid-pill inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-sky-900 tracking-wide uppercase mb-3">
              404 • Not Found
            </span>

            <p className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-6">
              Page Not Found
            </p>

            <Link
              to="/"
              className="liquid-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-950 hover:bg-white transition"
            >
              <ArrowLeft className="w-4 h-4 text-sky-700" />
              <span>กลับไปหน้าหลัก</span>
            </Link>
          </div>
        </div>
      ) : (
        <div
          className={`liquid-glass-card rounded-[28px] transition-all duration-500 ${
            lampOn ? 'liquid-glass-card--lit' : ''
          }`}
        >
          {/* รูปปกบทความแบบเต็มสัดส่วนจริง + เครดิตแหล่งที่มา */}
          {post.image && (
            <figure className="p-4 sm:p-6 pb-0">
              <div className="liquid-glass-panel w-full overflow-hidden rounded-[22px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-auto object-contain block"
                />
              </div>

              {hasCredit && (
                <figcaption className="mt-3 px-3.5 py-2.5 rounded-xl bg-white/75 border border-white/95 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-800">
                  <span className="inline-flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-sky-700 shrink-0" />
                    <span>
                      {post.imageCredit && (
                        <span>เครดิต: {post.imageCredit}</span>
                      )}
                      {post.imageCredit && post.imageSource && (
                        <span className="mx-1 text-sky-700 font-bold">•</span>
                      )}
                      {post.imageSource && (
                        <span>แหล่งที่มา: {post.imageSource}</span>
                      )}
                    </span>
                  </span>

                  {post.imageSourceUrl && (
                    <a
                      href={post.imageSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-sky-800 hover:text-slate-950 underline underline-offset-2 transition"
                    >
                      <span>ดูต้นฉบับ</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </figcaption>
              )}
            </figure>
          )}

          {/* ส่วนหัวและเนื้อหาบทความ */}
          <div className="p-5 sm:p-8 space-y-6">
            {/* กรอบหัวบทความรวมหมวดหมู่ ชื่อเรื่อง และเครดิตผู้เขียน/วันที่/เวลาอ่านไว้ในกรอบเดียว */}
            <header className="liquid-glass-panel rounded-[22px] p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 mb-3.5">
                <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/80 border border-white/95 text-slate-900 shadow-2xs">
                  {post.category}
                </span>
                {post.tag && (
                  <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/80 border border-white/95 text-slate-900 shadow-2xs">
                    {post.tag}
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 leading-snug tracking-tight mb-4">
                {post.title}
              </h1>

              <div className="pt-4 border-t border-slate-900/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-slate-900">
                {post.author && (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-sky-100 border border-sky-200 inline-flex items-center justify-center text-sky-700">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <span>{post.author}</span>
                  </span>
                )}
                {post.date && (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-sky-100 border border-sky-200 inline-flex items-center justify-center text-sky-700">
                      <Calendar className="w-3.5 h-3.5" />
                    </span>
                    <span>{formatPostDate(post.date)}</span>
                  </span>
                )}
                {post.readTime && (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-sky-100 border border-sky-200 inline-flex items-center justify-center text-sky-700">
                      <Clock className="w-3.5 h-3.5" />
                    </span>
                    <span>{post.readTime}</span>
                  </span>
                )}
              </div>
            </header>

            {/* กล่องเนื้อหาหลัก */}
            <div className="liquid-glass-panel rounded-[22px] p-5 sm:p-7 lg:p-8">
              {post.content?.trim() ? (
                <div className="markdown">
                  <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm sm:text-base text-slate-600">
                  ยังไม่มีเนื้อหาฉบับเต็มสำหรับบทความนี้ครับ
                </p>
              )}
            </div>

            {/* แถบ Reaction (Like) + Copy + เมนูแชร์ */}
            <div className="rounded-2xl bg-white/80 backdrop-blur-md text-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm border border-white/90">
              <button
                type="button"
                onClick={handleLikeClick}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-sky-50 text-slate-900 border border-slate-300 transition cursor-pointer"
              >
                <SmilePlus className="w-4 h-4 text-sky-600" />
                <span>{likesCount}</span>
              </button>

              <div className="relative flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-700" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleShareMenu}
                  aria-label="เลือกช่องทางแชร์"
                  aria-expanded={shareMenuOpen}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-slate-700" />
                  <span>Share</span>
                </button>

                {shareMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 bottom-full mb-2 w-48 rounded-2xl bg-white text-slate-800 border border-slate-200 shadow-xl p-1.5 z-30"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleCopyFromShareMenu}
                      className="w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm hover:bg-slate-100 flex items-center gap-2.5 transition cursor-pointer"
                    >
                      {linkCopiedInMenu ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700 font-medium">
                            คัดลอกลิงก์แล้ว
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-600" />
                          <span>คัดลอกลิงก์</span>
                        </>
                      )}
                    </button>

                    <a
                      role="menuitem"
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrlEncoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm hover:bg-slate-100 flex items-center gap-2.5 transition"
                    >
                      <span className="w-4 text-center font-bold text-blue-600">
                        f
                      </span>
                      <span>Facebook</span>
                    </a>

                    <a
                      role="menuitem"
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrlEncoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm hover:bg-slate-100 flex items-center gap-2.5 transition"
                    >
                      <span className="w-4 text-center font-bold text-xs text-sky-700">
                        in
                      </span>
                      <span>LinkedIn</span>
                    </a>

                    <a
                      role="menuitem"
                      href={`https://twitter.com/intent/tweet?url=${shareUrlEncoded}&text=${shareTitleEncoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm hover:bg-slate-100 flex items-center gap-2.5 transition"
                    >
                      <span className="w-4 text-center font-bold text-xs text-slate-900">
                        𝕏
                      </span>
                      <span>X (Twitter)</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* กล่อง Comment */}
            <div className="pt-5 border-t border-slate-900/12">
              <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900 mb-3">
                <MessageSquare className="w-4 h-4 text-sky-700" />
                <h3>Comment</h3>
              </div>

              <form onSubmit={handleCommentSubmit} className="space-y-3">
                <textarea
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="What are your thoughts?"
                  className="liquid-glass-panel w-full rounded-2xl focus:border-sky-600/60 focus:outline-none p-3.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-500 transition"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition cursor-pointer"
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>

            {/* ปุ่มกลับไปหน้าหลักด้านล่าง */}
            <div className="pt-5 border-t border-slate-900/12 flex items-center justify-between">
              <Link
                to="/"
                className="liquid-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-900 hover:bg-white transition"
              >
                <ArrowLeft className="w-4 h-4 text-sky-700" />
                <span>กลับไปหน้าหลัก</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Toast แจ้งเตือนเมื่อคัดลอกลิงก์บทความ */}
      {toastOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white/95 backdrop-blur-xl text-slate-900 border border-white shadow-[0_14px_34px_rgba(2,12,27,0.35)] ring-1 ring-emerald-500/25 px-4 py-3.5 flex items-start gap-3 transition-all duration-200"
        >
          <span className="mt-0.5 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 inline-flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-bold text-slate-950">
              Copied!
            </p>
            <p className="text-xs text-slate-700 mt-0.5">{toastMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setToastOpen(false)}
            aria-label="ปิดการแจ้งเตือน"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Alert Dialog แจ้งให้ Login ก่อน เมื่อยังไม่ได้เข้าสู่ระบบ */}
      {!isLoggedIn && authDialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-alert-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white text-slate-900 p-6 shadow-2xl border border-slate-200 text-center">
            <button
              type="button"
              onClick={() => setAuthDialogOpen(false)}
              aria-label="ปิดหน้าต่างแจ้งเตือน"
              className="w-8 h-8 rounded-full hover:bg-slate-100 inline-flex items-center justify-center text-slate-500 hover:text-slate-800 absolute right-4 top-4 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>

            <h4
              id="login-alert-title"
              className="text-lg sm:text-xl font-bold text-slate-900 mb-1.5"
            >
              Create an account to continue
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mb-5">
              กรุณาเข้าสู่ระบบก่อนจึงจะสามารถ{authActionLabel}ได้ครับ
            </p>

            <button
              type="button"
              onClick={handleGoToSignUp}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
            >
              Create account
            </button>

            <p className="mt-3 text-xs text-slate-500">
              Already have an account?{' '}
              <button
                type="button"
                onClick={handleGoToLogin}
                className="font-semibold text-slate-900 underline underline-offset-2 cursor-pointer"
              >
                Log in
              </button>
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

export default PostDetailPage;