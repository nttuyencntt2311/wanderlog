"use client";

import { useEffect, useRef, useState } from "react";
import { decode } from "blurhash";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  getFilmFilterCss,
  getVideoPosterUrl,
  isGifUrl,
  isVideoUrl,
  type FilmOverlayId,
} from "@/lib/media";

interface BlurHashImageProps {
  src: string;
  blurhash?: string | null;
  alt: string;
  className?: string;
  filmOverlay?: FilmOverlayId | string;
  flipX?: boolean;
  interactiveVideo?: boolean;
  objectPosition?: "top" | "center" | "bottom";
}

export function BlurHashImage({
  src,
  blurhash,
  alt,
  className = "",
  filmOverlay = "none",
  flipX = false,
  interactiveVideo = true,
  objectPosition = "center",
}: BlurHashImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  const isVideo = isVideoUrl(src);
  const isGif = isGifUrl(src);
  const filterCss = getFilmFilterCss(filmOverlay);
  const mediaStyle: React.CSSProperties = {
    filter: filterCss !== "none" ? filterCss : undefined,
    transform: flipX ? "scaleX(-1)" : undefined,
    objectPosition:
      objectPosition === "top"
        ? "center top"
        : objectPosition === "bottom"
        ? "center bottom"
        : "center center",
  };

  useEffect(() => {
    if (isVideo || isGif || !blurhash || !canvasRef.current) return;
    try {
      const pixels = decode(blurhash, 32, 32);
      const ctx = canvasRef.current.getContext("2d");
      if (!ctx) return;
      const imageData = ctx.createImageData(32, 32);
      imageData.data.set(pixels);
      ctx.putImageData(imageData, 0, 0);
    } catch {
      // Ignore malformed blurhash
    }
  }, [blurhash, isVideo, isGif]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className={`group/media relative overflow-hidden bg-neutral-100 ${className}`}>
      {isVideo ? (
        <>
          <video
            ref={videoRef}
            src={src}
            poster={getVideoPosterUrl(src)}
            autoPlay
            loop
            muted={muted}
            playsInline
            style={mediaStyle}
            className="relative h-full w-full object-cover"
          />
          {interactiveVideo && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute right-2 bottom-2 z-20 flex items-center gap-1 opacity-85 transition group-hover/media:opacity-100"
            >
              <button
                type="button"
                onClick={togglePlay}
                title={paused ? "Phát video" : "Tạm dừng"}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                title={muted ? "Bật tiếng" : "Tắt tiếng"}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
              >
                {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
              </button>
            </div>
          )}
          <span className="pointer-events-none absolute top-2 left-2 z-20 rounded-full bg-black/55 px-2 py-0.5 font-mono-meta text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            VIDEO
          </span>
        </>
      ) : (
        <>
          {!isGif && blurhash && (
            <canvas
              ref={canvasRef}
              width={32}
              height={32}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                loaded ? "opacity-0" : "opacity-100"
              }`}
            />
          )}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            draggable={false}
            style={mediaStyle}
            onLoad={() => setLoaded(true)}
            className={`relative h-full w-full object-cover transition-opacity duration-500 ${
              isGif || loaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {isGif && (
            <span className="pointer-events-none absolute top-2 left-2 z-20 rounded-full bg-black/55 px-2 py-0.5 font-mono-meta text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              GIF
            </span>
          )}
        </>
      )}

      {/* Film Overlays */}
      {(filmOverlay === "kodak" || filmOverlay === "vintage" || filmOverlay === "bw") && (
        <div className="film-grain-overlay pointer-events-none absolute inset-0 z-10" />
      )}
      {filmOverlay === "vintage" && (
        <div className="film-vignette-overlay pointer-events-none absolute inset-0 z-10" />
      )}
      {filmOverlay === "lightleak" && (
        <div className="film-lightleak-overlay pointer-events-none absolute inset-0 z-10" />
      )}
      {filmOverlay === "dreamy" && (
        <div className="film-dreamy-overlay pointer-events-none absolute inset-0 z-10" />
      )}
    </div>
  );
}