import React, { useEffect, useRef, useState } from "react";
import {
  Download,
  Gauge,
  Maximize,
  Minimize,
  MoreVertical,
  Pause,
  PictureInPicture2,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { cn } from "../../lib/utils";

interface VideoPlayerProps {
  src: string;
  className?: string;
}

const PLAYBACK_RATES = [0.5, 1, 1.5, 2];

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, className }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
    setMenuOpen(false);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = src;
    link.download = src.split("/").pop() || "video.mp4";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setMenuOpen(false);
  };

  const cyclePlaybackRate = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextIndex = (PLAYBACK_RATES.indexOf(playbackRate) + 1) % PLAYBACK_RATES.length;
    const nextRate = PLAYBACK_RATES[nextIndex];
    video.playbackRate = nextRate;
    setPlaybackRate(nextRate);
  };

  const handlePictureInPicture = async () => {
    const video = videoRef.current;
    if (!video || !document.pictureInPictureEnabled) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch {
      // Ignore PiP errors if unsupported
    }
    setMenuOpen(false);
  };

  return (
    <div
      className={cn(
        isFullscreen
          ? "fixed inset-y-0 left-1/2 z-50 flex w-full max-w-[480px] -translate-x-1/2 items-center justify-center bg-black md:max-w-[460px] xl:max-w-[440px]"
          : cn("relative overflow-hidden rounded-xl bg-black", className)
      )}
    >
      {isFullscreen && (
        <button
          type="button"
          onClick={() => setIsFullscreen(false)}
          aria-label="Exit fullscreen"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80"
        >
          <X className="h-5 w-5" />
        </button>
      )}
      <video
        ref={videoRef}
        src={src}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        className={cn(
          "h-full w-full cursor-pointer",
          isFullscreen ? "object-contain" : "object-cover"
        )}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>

        <Popover open={menuOpen} onOpenChange={setMenuOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Video options"
              className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            side="top"
            className="w-48 rounded-xl border border-brand-border bg-brand-surface p-1.5 shadow-lg"
          >
            <div className="flex flex-col text-[13px] font-medium text-brand-black">
              <button
                type="button"
                onClick={handleFullscreen}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-bg"
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4 text-brand-muted" />
                ) : (
                  <Maximize className="h-4 w-4 text-brand-muted" />
                )}
                <span>{isFullscreen ? "Exit fullscreen" : "Fullscreen"}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-bg"
              >
                <Download className="h-4 w-4 text-brand-muted" />
                <span>Download</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleMute();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-bg"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4 text-brand-muted" />
                ) : (
                  <Volume2 className="h-4 w-4 text-brand-muted" />
                )}
                <span>{isMuted ? "Unmute" : "Mute"}</span>
              </button>
              <button
                type="button"
                onClick={cyclePlaybackRate}
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-bg"
              >
                <span className="flex items-center gap-2.5">
                  <Gauge className="h-4 w-4 text-brand-muted" />
                  <span>Playback speed</span>
                </span>
                <span className="text-[11px] font-semibold text-brand-muted">
                  {playbackRate}x
                </span>
              </button>
              <button
                type="button"
                onClick={() => void handlePictureInPicture()}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-bg"
              >
                <PictureInPicture2 className="h-4 w-4 text-brand-muted" />
                <span>Picture in picture</span>
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
