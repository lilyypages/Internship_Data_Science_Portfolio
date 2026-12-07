"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { Skill } from "@/lib/skills";

type Props = {
  skill: Skill;
  categoryLabel: string;
  onClose: () => void;
};

const isVideo = (url?: string) =>
  Boolean(
    url &&
      (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url) ||
        url.includes("/video/upload/"))
  );

export default function SkillModal({ skill, categoryLabel, onClose }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [currentImg, setCurrentImg] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  const images = useMemo(
    () =>
      skill.gallery && skill.gallery.length > 0
        ? skill.gallery
        : skill.image
        ? [skill.image]
        : [],
    [skill.gallery, skill.image]
  );

  const goToSlide = useCallback(
    (index: number) => {
      if (images.length === 0) return;
      const bounded = ((index % images.length) + images.length) % images.length;
      setCurrentImg(bounded);
      if (isVideo(images[bounded])) {
        setIsZoomed(false);
      }
    },
    [images]
  );

  const nextImg = useCallback(() => {
    if (images.length > 1) {
      goToSlide(currentImg + 1);
    }
  }, [images.length, currentImg, goToSlide]);

  const prevImg = useCallback(() => {
    if (images.length > 1) {
      goToSlide(currentImg - 1);
    }
  }, [images.length, currentImg, goToSlide]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    closeBtnRef.current?.focus();

    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowRight") {
        nextImg();
      } else if (e.key === "ArrowLeft") {
        prevImg();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [isZoomed, onClose, nextImg, prevImg]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) nextImg();
      else prevImg();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const safeIdx = currentImg < images.length ? currentImg : 0;
  const currentMedia = images[safeIdx];
  const currentIsVideo = isVideo(currentMedia);

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>

          <div className="modal-scroll-area" ref={scrollRef}>
            {currentMedia && (
              <div className="modal-media-block">
                <div
                  className="modal-carousel"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {currentIsVideo ? (
                    <video
                      key={currentMedia}
                      src={currentMedia}
                      poster={skill.image}
                      preload="metadata"
                      className="carousel-image"
                      controls
                      autoPlay
                      muted
                      playsInline
                    />
                  ) : (
                    <button
                      type="button"
                      className="carousel-image-wrap is-zoomable"
                      onClick={() => setIsZoomed(true)}
                      aria-label={`Zoom image ${safeIdx + 1} of ${skill.title}`}
                    >
                      <Image
                        key={currentMedia}
                        src={currentMedia}
                        alt={`${skill.title} - ${safeIdx + 1}`}
                        fill
                        sizes="(max-width: 900px) 92vw, 860px"
                        quality={85}
                        className="carousel-image"
                        priority
                      />
                      <span className="carousel-zoom-hint" aria-hidden="true">
                        ⤢ Zoom
                      </span>
                    </button>
                  )}

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="carousel-btn prev"
                        onClick={prevImg}
                        aria-label="Previous slide"
                      >
                        ❮
                      </button>
                      <button
                        type="button"
                        className="carousel-btn next"
                        onClick={nextImg}
                        aria-label="Next slide"
                      >
                        ❯
                      </button>
                      <div className="carousel-counter" aria-live="polite">
                        {safeIdx + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Slide indicator dots */}
                {images.length > 1 && (
                  <div
                    className="carousel-dots"
                    role="tablist"
                    aria-label="Project media slides"
                  >
                    {images.map((media, idx) => (
                      <button
                        key={media}
                        type="button"
                        role="tab"
                        aria-selected={idx === safeIdx}
                        aria-label={`Go to ${isVideo(media) ? "video" : "slide"} ${idx + 1}`}
                        className={`carousel-dot${idx === safeIdx ? " is-active" : ""}`}
                        onClick={() => goToSlide(idx)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="modal-body">
              <span className="modal-category">{categoryLabel}</span>

              <div className="modal-title-row">
                <h2 id="skill-modal-title">{skill.title}</h2>
                <div className="modal-actions">
                  <button
                    type="button"
                    className={`modal-action-btn${copied ? " is-copied" : ""}`}
                    onClick={handleCopyLink}
                    aria-label="Copy direct link to this project"
                  >
                    {copied ? "Copied ✓" : "Copy Link"}
                  </button>
                  {skill.link && (
                    <a
                      href={skill.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-link-btn"
                    >
                      Details ↗
                    </a>
                  )}
                </div>
              </div>

              <p className="modal-desc">{skill.fullDesc}</p>

              {(skill.problem || skill.solution) && (
                <div className="modal-case-study">
                  {skill.problem && (
                    <div className="case-item">
                      <h3>The Problem</h3>
                      <p>{skill.problem}</p>
                    </div>
                  )}
                  {skill.solution && (
                    <div className="case-item">
                      <h3>The Solution</h3>
                      <p>{skill.solution}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="modal-section">
                <h3>Tools &amp; Platform</h3>
                <div className="modal-tech">
                  {skill.tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Highlights</h3>
                <ul className="modal-highlights">
                  {skill.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Dashboard / Image Inspection */}
      {isZoomed && currentMedia && !currentIsVideo && (
        <div
          className="lightbox-overlay"
          onClick={() => setIsZoomed(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen image preview of ${skill.title}`}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setIsZoomed(false)}
            aria-label="Close fullscreen preview"
          >
            ✕
          </button>

          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={`zoom-${currentMedia}`}
              src={currentMedia}
              alt={`${skill.title} - ${safeIdx + 1} (fullscreen)`}
              fill
              sizes="100vw"
              quality={85}
              className="lightbox-image"
              priority
            />
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="carousel-btn prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImg();
                }}
                aria-label="Previous slide"
              >
                ❮
              </button>
              <button
                type="button"
                className="carousel-btn next"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImg();
                }}
                aria-label="Next slide"
              >
                ❯
              </button>
              <div className="carousel-counter">
                {safeIdx + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
