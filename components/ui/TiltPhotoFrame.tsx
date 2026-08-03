"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface TiltPhotoFrameProps {
  src: string;
  name: string;
  className?: string;
}

/**
 * The hero portrait: an organic, morphing "blob" mask with a gradient
 * border ring. Tilts in 3D toward the cursor while the photo layer
 * parallaxes opposite the frame for a sense of depth. Falls back to an
 * initials monogram until a real photo exists at `src`.
 */
export function TiltPhotoFrame({ src, name, className }: TiltPhotoFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The <img> can finish (and fail) loading before hydration attaches the
  // onError listener, especially for an instant local 404 — this catches
  // that race so the fallback still shows instead of a broken image.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const photo = photoRef.current;
    if (!wrap || !photo) return;
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    wrap.style.transform = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    photo.style.transform = `translate3d(${x * -16}px, ${y * -16}px, 0) scale(1.06)`;
  };

  const handleLeave = () => {
    const wrap = wrapRef.current;
    const photo = photoRef.current;
    if (wrap) wrap.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    if (photo) photo.style.transform = "translate3d(0, 0, 0) scale(1)";
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={clsx(
        "blob-frame-outer transition-transform duration-300 ease-out [transform-style:preserve-3d] will-change-transform",
        className
      )}
    >
      <div className="blob-frame relative h-full w-full overflow-hidden">
        <div
          ref={photoRef}
          className="absolute inset-[-10%] transition-transform duration-300 ease-out"
        >
          {failed || !src ? (
            <div
              className="flex h-full w-full items-center justify-center text-6xl font-semibold text-background"
              style={{ background: "var(--accent-gradient)" }}
              aria-label={name}
            >
              {initials}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={imgRef}
              src={src}
              alt={name}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
    </div>
  );
}
