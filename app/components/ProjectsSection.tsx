"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import SkillModal from "./SkillModal";
import type { Skill, SkillCategory } from "@/lib/skills";

type Props = {
  categories: SkillCategory[];
};

const PROJECT_PARAM_EVENT = "portfolio:project-change";

function subscribeProjectParam(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(PROJECT_PARAM_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(PROJECT_PARAM_EVENT, callback);
  };
}

function getProjectParamSnapshot(): string | null {
  return new URLSearchParams(window.location.search).get("project");
}

function getServerProjectParamSnapshot(): string | null {
  return null;
}

function ProjectRow({
  category,
  onSelectSkill,
}: {
  category: SkillCategory;
  onSelectSkill: (skill: Skill) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateScrollEdges = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(maxScroll - el.scrollLeft > 8);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    updateScrollEdges();

    el.addEventListener("scroll", updateScrollEdges, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateScrollEdges);
      ro.observe(el);
    } else {
      window.addEventListener("resize", updateScrollEdges, { passive: true });
    }

    return () => {
      el.removeEventListener("scroll", updateScrollEdges);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", updateScrollEdges);
    };
  }, [updateScrollEdges]);

  const scrollRow = (direction: -1 | 1) => {
    const el = listRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div
      className={`project-row-wrap${canLeft ? " can-scroll-left" : ""}${
        canRight ? " can-scroll-right" : ""
      }`}
    >
      {canLeft && (
        <button
          type="button"
          className="row-scroll-btn prev"
          onClick={() => scrollRow(-1)}
          aria-label={`Scroll ${category.title} projects left`}
        >
          ‹
        </button>
      )}

      <div className="project-list" ref={listRef}>
        {category.skills.map((skill, i) => (
          <article
            className="project-card"
            key={skill.id}
            onClick={() => onSelectSkill(skill)}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${skill.title}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectSkill(skill);
              }
            }}
          >
            <div className="project-image">
              {skill.image ? (
                <Image
                  src={skill.image}
                  alt={skill.title}
                  fill
                  sizes="(max-width: 600px) 85vw, (max-width: 900px) 48vw, 340px"
                />
              ) : (
                <div className="visual-placeholder">
                  {String(i + 1).padStart(2, "0")}
                </div>
              )}
            </div>

            <div className="project-content">
              <span>PROJECT {String(i + 1).padStart(2, "0")}</span>
              <h4>{skill.title}</h4>
              <p>{skill.shortDesc}</p>
              <span className="project-link" aria-hidden="true">
                View Details ↗
              </span>
            </div>
          </article>
        ))}
      </div>

      {canRight && (
        <button
          type="button"
          className="row-scroll-btn next"
          onClick={() => scrollRow(1)}
          aria-label={`Scroll ${category.title} projects right`}
        >
          ›
        </button>
      )}
    </div>
  );
}

export default function ProjectsSection({ categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const activeProjectId = useSyncExternalStore(
    subscribeProjectParam,
    getProjectParamSnapshot,
    getServerProjectParamSnapshot
  );

  const skillLookup = useMemo(() => {
    const map = new Map<string, { skill: Skill; categoryLabel: string }>();
    for (const cat of categories) {
      for (const skill of cat.skills) {
        map.set(skill.id, { skill, categoryLabel: cat.label });
      }
    }
    return map;
  }, [categories]);

  const totalProjects = useMemo(
    () => categories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [categories]
  );

  const activeEntry = activeProjectId
    ? skillLookup.get(activeProjectId) ?? null
    : null;

  const openSkill = useCallback((skill: Skill) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", skill.id);
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
    window.dispatchEvent(new Event(PROJECT_PARAM_EVENT));
  }, []);

  const closeSkill = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
    window.dispatchEvent(new Event(PROJECT_PARAM_EVENT));
  }, []);

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((cat) => cat.id === selectedCategory);

  return (
    <>
      <section className="section projects-section" id="projects">
        <div className="container">
          <div data-reveal="">
            <div className="section-label">03 / OUR EXPERTISE</div>
            <h2 className="main-project-title">
              What we <em>build.</em>
            </h2>
          </div>

          {/* Quick Category Filter Bar */}
          <div
            className="category-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
            data-reveal=""
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              className={`filter-pill${
                selectedCategory === "all" ? " is-active" : ""
              }`}
              onClick={() => setSelectedCategory("all")}
            >
              All <span className="filter-count">{totalProjects}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill${
                  selectedCategory === cat.id ? " is-active" : ""
                }`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.title}{" "}
                <span className="filter-count">{cat.skills.length}</span>
              </button>
            ))}
          </div>

          {visibleCategories.map((cat) => (
            <div className="project-category" key={cat.id} data-reveal="">
              <div className="category-heading">
                <div>
                  <span>
                    {cat.index} — {cat.label}
                  </span>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
              </div>

              <div className="capability-chips">
                {cat.coreCapabilities.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>

              <div className="tech-stack">
                {cat.tools.map((tool) => (
                  <span key={tool.name} className="tool-chip" title={tool.name}>
                    <Image
                      src={tool.iconUrl}
                      alt={tool.name}
                      width={80}
                      height={22}
                      sizes="80px"
                    />
                  </span>
                ))}
              </div>

              <ProjectRow category={cat} onSelectSkill={openSkill} />
            </div>
          ))}
        </div>
      </section>

      {activeEntry && (
        <SkillModal
          key={activeEntry.skill.id}
          skill={activeEntry.skill}
          categoryLabel={activeEntry.categoryLabel}
          onClose={closeSkill}
        />
      )}
    </>
  );
}
