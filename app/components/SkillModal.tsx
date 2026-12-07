"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  const [currentImg, setCurrentImg] = useState(0);

  const images =
    skill.gallery && skill.gallery.length > 0
      ? skill.gallery
      : skill.image
      ? [skill.image]
      : [];

  const nextImg = useCallback(() => {
    if (images.length > 1) {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  const prevImg = useCallback(() => {
    if (images.length > 1) {
      setCurrentImg((prev) => (prev - 1 + images.length) % images.length);
    }
  }, [images.length]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    closeBtnRef.current?.focus();

    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        nextImg();
      } else if (e.key === "ArrowLeft") {
        prevImg();
      }
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose, nextImg, prevImg]);

  const safeIdx = currentImg < images.length ? currentImg : 0;
  const currentMedia = images[safeIdx];

  return (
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
            <div className="modal-carousel">
              {isVideo(currentMedia) ? (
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
                <div className="carousel-image-wrap">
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
                </div>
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
          )}

          <div className="modal-body">
            <span className="modal-category">{categoryLabel}</span>

            <div className="modal-title-row">
              <h2 id="skill-modal-title">{skill.title}</h2>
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
  );
}
