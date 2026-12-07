"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import SkillModal from "./SkillModal";
import type { Skill, SkillCategory } from "@/lib/skills";

type Props = {
  categories: SkillCategory[];
};

export default function ProjectsSection({ categories }: Props) {
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [activeCategoryLabel, setActiveCategoryLabel] = useState("");

  const openSkill = useCallback((skill: Skill, categoryLabel: string) => {
    setActiveSkill(skill);
    setActiveCategoryLabel(categoryLabel);
  }, []);

  const closeSkill = useCallback(() => {
    setActiveSkill(null);
  }, []);

  return (
    <>
      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-label">03 / OUR EXPERTISE</div>
          <h2 className="main-project-title">
            What we <em>build.</em>
          </h2>

          {categories.map((cat) => (
            <div className="project-category" key={cat.id}>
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

              <div className="project-list">
                {cat.skills.map((skill, i) => (
                  <article
                    className="project-card"
                    key={skill.id}
                    onClick={() => openSkill(skill, cat.label)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View details for ${skill.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openSkill(skill, cat.label);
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
            </div>
          ))}
        </div>
      </section>

      {activeSkill && (
        <SkillModal
          key={activeSkill.id}
          skill={activeSkill}
          categoryLabel={activeCategoryLabel}
          onClose={closeSkill}
        />
      )}
    </>
  );
}
