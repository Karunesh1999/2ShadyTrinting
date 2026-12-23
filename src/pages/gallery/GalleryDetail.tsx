import { useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Share2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { GALLERY_ITEMS } from '../../data/gallery';

export default function GalleryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const touchStartX = useRef<number | null>(null);

  const currentIndex = GALLERY_ITEMS.findIndex((item) => item.id === id);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const item = GALLERY_ITEMS[safeIndex];

  const goToIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    navigate(`/gallery/${GALLERY_ITEMS[wrapped].id}`, { replace: true });
  };

  const handleShare = async () => {
    const shareData = {
      title: `${item.title} — 2Shady Tinting & Detailing`,
      text: item.alt,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share dialog
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    } else {
      toast.info('Sharing is not supported on this browser.');
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) goToIndex(safeIndex - 1);
    if (diff < -50) goToIndex(safeIndex + 1);
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 mx-auto flex max-w-[480px] flex-col bg-black text-white"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 safe-pt">
        <button
          type="button"
          onClick={() => navigate('/gallery')}
          aria-label="Close gallery viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="text-[12px] font-semibold text-neutral-300">
          {safeIndex + 1} / {GALLERY_ITEMS.length}
        </span>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share project photo"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      {/* Image Area */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2">
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-full w-full object-contain"
        />

        <button
          type="button"
          onClick={() => goToIndex(safeIndex - 1)}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm transition hover:bg-black/80"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => goToIndex(safeIndex + 1)}
          aria-label="Next image"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm transition hover:bg-black/80"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Footer */}
      <div className="space-y-3 border-t border-white/10 bg-black/90 px-4 py-4 safe-pb">
        <div>
          <span className="inline-block rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
            {item.categoryLabel}
          </span>
          <h1 className="mt-1.5 font-display text-[18px] font-bold">
            {item.title}
          </h1>
          <p className="mt-0.5 text-[12px] text-neutral-400">{item.alt}</p>
        </div>

        <Link
          to={`/quote?service=${encodeURIComponent(item.categoryLabel)}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button transition hover:bg-brand-red-dark"
        >
          <FileText className="h-4 w-4" />
          Get a Quote for Similar Work
        </Link>
      </div>
    </div>
  );
}
