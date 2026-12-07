import type { CSSProperties } from "react";
import Image from "next/image";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import ScrollReveal from "./components/ScrollReveal";
import { skillCategories } from "@/lib/skills";

const teamMembers = [
  {
    name: "Prayuda Afifan Handoyo",
    desc: "Berfokus pada data engineering dan machine learning dengan perolehan IPK 3,95. Berpengalaman membangun sistem data secara end-to-end, mulai dari perancangan pipeline dan pemodelan data hingga tahap deployment.",
    image: "/assets/team/member_01.jpg",
    linkedin: "https://www.linkedin.com/in/prayudahandoyo/",
    cv: "/assets/cv/CVATSPrayuda.pdf",
  },
  {
    name: "Anindya Artanti Pambudi",
    desc: "Berpengalaman dua kali sebagai Data Analyst Intern dengan perolehan IPK 3,96. Menguasai statistika, analisis data, machine learning, database management, serta data engineering untuk mengolah data menjadi solusi yang akurat.",
    image: "/assets/team/member_02.jpg",
    linkedin: "https://www.linkedin.com/in/anindyaartanti/",
    cv: "/assets/cv/CVATSAnin.pdf",
  },
  {
    name: "Lois Ryannareta",
    desc: "Aktif mengembangkan diri secara akademis maupun nonakademis dengan fokus pada analisis, pengolahan, dan visualisasi data. Menguasai statistika, machine learning, business intelligence, dan database management.",
    image: "/assets/team/member_03.jpg",
    linkedin: "https://www.linkedin.com/in/loisryannareta",
    cv: "/assets/cv/CVATSLois.pdf",
  },
  {
    name: "Viola Herfina Putri",
    desc: "Berfokus pada analisis dan visualisasi data yang dipadukan dengan eksplorasi UI design. Mampu mengubah data mentah menjadi sajian visual yang fungsional, logis, sekaligus memiliki nilai estetika tinggi.",
    image: "/assets/team/member_04.jpg",
    linkedin: "https://www.linkedin.com/in/violaherfina",
    cv: "/assets/cv/CVATSVio.pdf",
  },
  {
    name: "Dhea Meidiyana Windawati",
    desc: "Berfokus pada bidang data analytics, khususnya dalam pengolahan dan visualisasi data. Aktif berorganisasi serta memiliki pemahaman kuat di bidang statistika, machine learning, dan database management.",
    image: "/assets/team/member_05.jpg",
    linkedin: "https://www.linkedin.com/in/dheameidiyana/",
    cv: "/assets/cv/CVATSDhea.pdf",
  },
  {
    name: "Talitha Sukma Mahardika",
    desc: "Berfokus pada Data Analysis, Data Science, dan Web Development. Mampu mengolah data menjadi informasi bernilai serta mengembangkannya ke bentuk dashboard analitik maupun aplikasi web fungsional.",
    image: "/assets/team/member_06.jpg",
    linkedin: "https://www.linkedin.com/in/talithasm",
    cv: "/assets/cv/CVATSTalitha.pdf",
  },
];

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-aurora" aria-hidden="true">
            <span className="aurora a1" />
            <span className="aurora a2" />
            <span className="aurora a3" />
            <span className="aurora a4" />
          </div>

          <div className="container hero-inner">
            <div className="hero-content">
              <p className="eyebrow">MAGANG BERDAMPAK · UNS 2027</p>

              <div className="hero-title-wrap">
                <div className="hero-orbit" aria-hidden="true">
                  <div className="orbit-ring ring-1" />
                  <div className="orbit-ring ring-2" />
                  <div className="orbit-dot dot-1" />
                  <div className="orbit-dot dot-2" />
                </div>

                <h1>
                  Data
                  <br />
                  Science
                </h1>
                <p className="hero-script">Portfolio</p>
              </div>

              <p className="hero-description">
                Bridging data, technology, and innovation through real-world
                projects.
              </p>

              <a href="#about" className="primary-button">
                EXPLORE OUR WORK ↓
              </a>
            </div>

            <div className="hero-right">
              <div className="hero-orb" aria-hidden="true" />

              <p className="hero-label">OUR VISION</p>
              <h2>
                Transforming
                <br />
                complex data
                <br />
                into meaningful
                <br />
                decisions.
              </h2>
              <div className="hero-caption">
                MAGANG BERDAMPAK
                <br />
                SAINS DATA UNS 2027
                <span>KELOMPOK 05</span>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>DATA · TECHNOLOGY · INNOVATION</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about">
          <div className="container">
            <div className="section-label" data-reveal="">
              01 / INTRODUCTION
            </div>
            <div className="about-layout">
              <div data-reveal="">
                <h2>
                  Data with
                  <br />
                  <em>purpose.</em>
                </h2>
              </div>
              <div
                className="about-description"
                data-reveal=""
                style={{ "--reveal-delay": "90ms" } as CSSProperties}
              >
                <span className="small-label">ABOUT THE PROGRAM</span>
                <h3>Apa itu Magang Berdampak?</h3>
                <p>
                  Magang Berdampak merupakan wadah bagi mahasiswa untuk terjun
                  langsung ke dunia industri, merasakan dinamika kerja
                  profesional secara nyata, dan mengembangkan kapasitas diri di
                  luar ruang perkuliahan. Melalui program ini, mahasiswa
                  didorong untuk berkolaborasi, menghadapi tantangan nyata,
                  serta melahirkan karya inovatif yang memberi dampak positif
                  bagi masyarakat dan industri.
                </p>
                <p>
                  Sebagai mahasiswa sains data, kami ingin membawa pengetahuan
                  dan pengalaman yang kami peroleh di perkuliahan ke dunia
                  industri — mulai dari pengolahan dan eksplorasi data,
                  pembangunan model analitik, hingga perancangan sistem yang
                  fungsional. Kami percaya bahwa ilmu yang kami pelajari akan
                  lebih bermakna ketika mampu diimplementasikan menjadi solusi
                  nyata yang tepat guna.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="section team-section" id="team">
          <div className="container">
            <div className="section-label" data-reveal="">
              02 / THE PEOPLE
            </div>
            <div className="section-heading" data-reveal="">
              <h2>
                Meet our <em>team.</em>
              </h2>
              <p>
                Six curious minds, different perspectives, one shared passion
                for creating impact.
              </p>
            </div>

            <div className="team-grid">
              {teamMembers.map((m, i) => (
                <article
                  className="member-card"
                  key={m.name}
                  data-reveal=""
                  style={
                    {
                      "--reveal-delay": `${(i % 2) * 80}ms`,
                    } as CSSProperties
                  }
                >
                  <div className="member-photo">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(max-width: 600px) 96px, 168px"
                    />
                  </div>
                  <div className="member-info">
                    <h3>{m.name}</h3>
                    <p>{m.desc}</p>
                    <div className="member-links">
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn ↗
                      </a>
                      <a
                        href={m.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View CV ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERTISE / PROJECTS */}
        <ProjectsSection categories={skillCategories} />

        {/* CLOSING */}
        <section className="closing" id="contact">
          <div className="container" data-reveal="">
            <span className="section-label">LET&apos;S COLLABORATE</span>
            <h2>
              Let&apos;s make
              <br />
              data <em>matter.</em>
            </h2>
            <p>
              We are ready to learn, collaborate, and create something impactful
              together.
            </p>
            <a
              href="mailto:yudafihan@student.uns.ac.id?subject=Kolaborasi%20Magang%20Berdampak%20UNS%202027"
              className="primary-button"
            >
              WORK WITH US ↗
            </a>
            <div className="closing-footer">
              <span>MAGANG BERDAMPAK · SAINS DATA UNS 2027</span>
              <span>KELOMPOK 05</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="container footer-inner">
          <a href="#home" className="logo">
            DATA SCIENCE
          </a>
          <span>Built with curiosity &amp; purpose.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
