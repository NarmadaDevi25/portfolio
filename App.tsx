import { useEffect, useRef, useState } from 'react';
import './App.css';

interface Project {
  id: string;
  title: string;
  category: 'Data & ML' | 'Analytics & BI' | 'Web Apps';
  summary: string;
  problem: string;
  impact: string[];
  stack: string[];
  repoUrl: string;
}

const GITHUB_PROFILE_URL = 'https://github.com/NarmadaDevi25';
const CONTACT_PHONE = '+919248794364';
const CONTACT_EMAIL = 'pulinarmada29@gmail.com';

const ROLES = [
  'Data Science & ML Engineer',
  'Automated Python ETL Architect',
  'Power BI & Data Analytics Developer',
  'React & TypeScript Frontend Builder',
];

const PROJECTS: Project[] = [
  {
    id: 'deep-learning',
    title: 'Deep Learning & Computer Vision Project',
    category: 'Data & ML',
    summary:
      'Convolutional Neural Network (CNN) and deep learning models for automated visual classification and pattern recognition.',
    problem:
      'Manual visual inspection and unstructured image data slowed down classification accuracy and scalability.',
    impact: [
      'Trained and evaluated CNN architectures on structured image datasets',
      'Streamlined model inference and preprocessing workflows in Python',
    ],
    stack: ['Python', 'Deep Learning', 'CNN', 'Computer Vision'],
    repoUrl: 'https://github.com/NarmadaDevi25/Deep-learning-project',
  },
  {
    id: 'etl-pipeline',
    title: 'Automated Python ETL Data Pipeline',
    category: 'Data & ML',
    summary:
      'End-to-end ingestion, validation, and feature-engineering workflow built with Pandas and scikit-learn.',
    problem:
      'Raw multi-source datasets suffered from inconsistent schemas, missing values, and slow manual cleaning.',
    impact: [
      'Standardized 10,000+ raw records with 95% data reliability',
      'Improved pipeline execution speed by 25%',
    ],
    stack: ['Python', 'Pandas', 'scikit-learn', 'SQL'],
    repoUrl: 'https://github.com/NarmadaDevi25/DATA-PIPELINE-DEVELOPMENT',
  },
  {
    id: 'end-to-end-ds',
    title: 'End-to-End Data Science Workflow',
    category: 'Data & ML',
    summary:
      'Complete data science lifecycle covering exploratory analysis, feature engineering, predictive modeling, and evaluation.',
    problem:
      'Turning raw, noisy datasets into reproducible predictive insights requires a structured modular pipeline.',
    impact: [
      'Built modular data cleaning, modeling, and validation stages',
      'Documented reproducible experiments and performance metrics',
    ],
    stack: ['Python', 'Pandas', 'scikit-learn', 'Jupyter'],
    repoUrl: 'https://github.com/NarmadaDevi25/End-to-End-Data-Science-Project',
  },
  {
    id: 'tata-retail',
    title: 'Online Retail Power BI Dashboard',
    category: 'Analytics & BI',
    summary:
      'Interactive Power BI executive dashboard analyzing global e-commerce transactions, revenue trends, and regional demand.',
    problem:
      'Decision-makers needed real-time visibility into seasonal revenue spikes and high-value customer segments.',
    impact: [
      'Synthesized 10,000+ global transactions into interactive KPI views',
      'Identified top-performing regional markets and product categories',
    ],
    stack: ['Power BI', 'SQL', 'Excel', 'Data Visualization'],
    repoUrl: 'https://github.com/NarmadaDevi25/Online-Retail-PowerBI-Dashboard',
  },
  {
    id: 'email-tracker',
    title: 'Smart Email Workspace Hub',
    category: 'Web Apps',
    summary:
      'Frontend productivity web app built with React and Vite to categorize incoming messages and manage interview pipelines.',
    problem:
      'Tracking internship and job application updates across cluttered inboxes caused missed follow-ups.',
    impact: [
      'Built instant client-side filtering by application stage and priority',
      'Streamlined status updates with a responsive React + TypeScript UI',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'CSS3'],
    repoUrl: 'https://github.com/NarmadaDevi25/smart-email-workspace-hub',
  },
];

const SKILL_GROUPS = [
  {
    label: 'Data Science, AI & ML',
    items: [
      'Data Science',
      'Machine Learning',
      'Deep Learning',
      'Python',
      'SQL',
      'Computer Vision',
      'Big Data',
    ],
  },
  {
    label: 'Analytics & Cloud Coursework',
    items: [
      'Power BI',
      'Tableau',
      'Excel',
      'Cloud Computing (NPTEL)',
      'Quantum Computing (Qubitech)',
    ],
  },
  {
    label: 'Web & Frontend Development',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Vite',
      'Git & GitHub',
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: 'AWS Certification — Machine Learning & AI',
    meta: 'Amazon Web Services',
  },
  {
    title: 'HTML5 Certification',
    meta: 'Infosys Springboard',
  },
  {
    title: 'Cloud Computing Coursework',
    meta: 'NPTEL',
  },
  {
    title: 'Quantum Computing Coursework',
    meta: 'Qubitech (Andhra Pradesh)',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon (SIH)',
    organization: 'National Hackathon Participation',
    detail:
      'Collaborated on structured problem-solving, rapid prototyping, and team project execution.',
  },
  {
    title: 'Tata Imagination Challenge',
    organization: 'Analytical & Innovation Competition',
    detail:
      'Developed structured ideas and analytical solutions addressing real-world challenges.',
  },
  {
    title: 'Pulse Quest',
    organization: 'IIT Hyderabad',
    detail:
      'Competed in analytical and technical problem-solving challenges at IIT Hyderabad.',
  },
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollPct, setScrollPct] = useState<number>(0);

  // Typewriter Role State
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [displayedRole, setDisplayedRole] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Top Reading/Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter Effect
  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < currentFullRole.length) {
        setDisplayedRole(currentFullRole.slice(0, displayedRole.length + 1));
      } else if (
        !isDeleting &&
        displayedRole.length === currentFullRole.length
      ) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(currentFullRole.slice(0, displayedRole.length - 1));
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Scroll Reveal Observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeCategory === 'All' || project.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(q) ||
      project.summary.toLowerCase().includes(q) ||
      project.stack.some((tech) => tech.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="bg-glow" />
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      {/* Sticky Glass Navigation */}
      <header className="navbar">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            Puli Narmada Devi
          </a>
          <nav className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#credentials">Certificates &amp; Achievements</a>
            <a href="#contact">Contact</a>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </nav>
        </div>
      </header>

      <main id="top" ref={mainRef} className="container">
        {/* Clean Personal Portfolio Hero */}
        <section className="hero">
          <span className="badge">
            <span className="live-pulse" />
            Available for Internships &amp; Projects
          </span>
          <h1>
            Hi, I&apos;m{' '}
            <span className="gradient-text">Puli Narmada Devi</span>
          </h1>
          <div className="role-ticker">
            <span>{displayedRole}</span>
            <span className="cursor-blink" />
          </div>
          <p>
            B.Tech CSE (Data Science) student passionate about building
            automated Python ETL pipelines, machine learning and computer vision
            models, Power BI analytics dashboards, and clean React + TypeScript
            web applications.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitHub ↗
            </a>
          </div>
        </section>

        {/* Key Impact Metrics */}
        <section
          className="stats-grid reveal"
          aria-label="Portfolio Highlights"
        >
          <div className="stat-card">
            <div className="stat-value">10,000+</div>
            <div className="stat-label">
              Data Points Processed in ETL &amp; BI
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-value">95%</div>
            <div className="stat-label">
              Automated Pipeline Data Reliability
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Public GitHub Repositories</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">25%</div>
            <div className="stat-label">Faster ETL Pipeline Processing</div>
          </div>
        </section>

        {/* Filterable Projects */}
        <section id="projects" className="reveal">
          <div className="section-header">
            <div>
              <h2>Featured Projects</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Click any repository link to open the project directly on
                GitHub.
              </p>
            </div>
            <div className="controls">
              <input
                type="text"
                className="search-input"
                placeholder="Search Python, React, Power BI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {['All', 'Data & ML', 'Analytics & BI', 'Web Apps'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${
                    activeCategory === cat ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="card"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div>
                  <div className="card-top">
                    <h3>{project.title}</h3>
                    <span className="tag-pill">{project.category}</span>
                  </div>
                  <p>{project.summary}</p>
                  <div className="tech-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Case Study →
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Repository ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills & Experience */}
        <section id="skills" className="two-col reveal">
          <div className="panel">
            <h2>Technical Skills</h2>
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="skill-group">
                <h4>{group.label}</h4>
                <div className="tech-list">
                  {group.items.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Experience &amp; Education</h2>
            <div className="timeline-item">
              <span>Jul 2025 – Aug 2025</span>
              <h4>Architect &amp; Automator of Data Flow</h4>
              <p>
                Built automated Python ETL pipelines and standardized
                high-volume datasets.
              </p>
            </div>
            <div className="timeline-item">
              <span>Jun 2025 – Jul 2025</span>
              <h4>Data Architect – End-to-End Data Science</h4>
              <p>
                Designed analytical workflows, predictive models, and BI
                reporting dashboards.
              </p>
            </div>
            <div className="timeline-item">
              <span>B.Tech CSE (Data Science)</span>
              <h4>Avanthi Institute of Engineering and Technology</h4>
              <p>
                Narsipatnam • Coursework in Big Data, Computer Vision, Cloud
                Computing, and Quantum Computing.
              </p>
            </div>
          </div>
        </section>

        {/* Certificates & Achievements */}
        <section id="credentials" className="two-col reveal">
          <div className="panel">
            <h2>Certifications &amp; Coursework</h2>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="timeline-item">
                <span>{cert.meta}</span>
                <h4>{cert.title}</h4>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Achievements &amp; Competitions</h2>
            {ACHIEVEMENTS.map((item) => (
              <div key={item.title} className="timeline-item">
                <span>{item.organization}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact-box reveal">
          <div>
            <h2>Let&apos;s Connect</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Available for Data Science, Analytics, and Frontend Engineering
              internships.
            </p>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.92rem',
                marginTop: '0.35rem',
              }}
            >
              Phone: {CONTACT_PHONE} • Email: {CONTACT_EMAIL}
            </p>
          </div>
          <div className="hero-actions">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="card-top">
              <h3>{selectedProject.title}</h3>
              <button
                type="button"
                className="theme-btn"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              <strong>Problem:</strong> {selectedProject.problem}
            </p>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>Key Outcomes:</strong>
              <ul>
                {selectedProject.impact.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="tech-list">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: '0.5rem',
              }}
            >
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Open Repository ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
