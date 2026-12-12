
import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BookOpen, ExternalLink, Menu, X } from 'lucide-react';
import { futureEntries, links, type EvidenceItem } from './data/portfolio';

type ModalItem = { title: string; image?: string; document?: string; description?: string } | null;

const certificates: EvidenceItem[] = [
  {
    id: 'waw-award',
    title: 'Distinguished Idea Award',
    category: 'Award · Written Word',
    issuer: '2026 WAW Global Sustainability Competition',
    date: '22 September 2026',
    description: 'Recognised for outstanding performance and achievement in the Written Word category.',
    document: '/assets/waw-distinguished-idea-award.pdf',
  },
  {
    id: 'internshala',
    title: 'Certificate of Selection — AI Research',
    category: 'Internship selection',
    issuer: 'InAmigos Foundation · through Internshala',
    date: '27 August 2026',
    description: 'Selected for an AI Research internship at InAmigos Foundation through Internshala. This records selection, not internship completion.',
    image: '/assets/internshala-selection.jpeg',
  },
  {
    id: 'inamigos-offer',
    title: 'Researcher — Internship Offer',
    category: 'Internship offer',
    issuer: 'InAmigos Foundation',
    date: '1 September 2026',
    description: 'An offer for a two-week Researcher internship. The letter describes flexible working hours and generally remote work, with possible local fieldwork if required. It is presented as an offer, not as a completed internship.',
    document: '/assets/inamigos-researcher-offer.pdf',
  },
];

const debateAward: EvidenceItem = {
  id: 'trailblazers',
  title: 'Trailblazers Dreamtime Debate Competition',
  category: 'Competition winner',
  issuer: 'Certificate of Achievement',
  date: '30 November 2023',
  description: 'Won the Trailblazers Dreamtime Debate Competition, held on 30 November 2023.',
  image: '/assets/trailblazers-debate-award.png',
};

function App() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalItem>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [researchFilter, setResearchFilter] = useState<'all' | 'research' | 'creative'>('all');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 70);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      const ids = ['home', 'work', 'liminal', 'research', 'credentials', 'speaking', 'music', 'interests', 'about'];
      let current = 'home';

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.42) {
          current = id;
        }
      }

      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(
      '.section-intro, .liminal-feature, .timeline-row, .speaking-feature, .music-panel, .music-note, .interest-card, .appointment-evidence, .about-main'
    );
    targets.forEach((target) => target.setAttribute('data-reveal', ''));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modal]);

  const nav = [
    ['work', 'Selected work'],
    ['liminal', 'Founded & built'],
    ['research', 'Research & writing'],
    ['credentials', 'Credentials'],
    ['speaking', 'Speaking & debate'],
    ['music', 'Music & expression'],
    ['interests', 'Beyond the page'],
    ['about', 'About'],
  ];

  const jump = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openEvidence = (item: EvidenceItem) => {
    setModal({
      title: item.title,
      image: item.image,
      document: item.document,
      description: item.description,
    });
  };

  return (
    <>
      <div className="reading-progress" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jump('home');
          }}
        >
          BT<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([id, label]) => (
            <button
              key={id}
              className={active === id ? 'active' : ''}
              onClick={() => jump(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-menu">
          {nav.map(([id, label]) => (
            <button key={id} onClick={() => jump(id)}>
              {label}
              <ArrowUpRight size={16} />
            </button>
          ))}
        </nav>
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero-topline">
            <span>Bhavya Thakor</span>
            <span>Curiosity, in practice · 2026</span>
          </div>
          <div className="hero-layout">
            <div className="portrait-wrap">
  <img
    className="hero-portrait"
    src="/assets/bhavya-portrait.jpg.jpeg"
    alt="Bhavya Thakor"
  />
</div>
            <div className="hero-copy">
        

           
              <p className="eyebrow">Student · Public Speaker · Leader · Singer · Builder</p>
              <h1>
                Ideas in
                <br />
                <em>motion.</em>
              </h1>
              <p className="hero-intro">
                I’m Bhavya Thakor — a student, public speaker, leader, singer and builder. I’m drawn to questions that matter, ideas worth sharing and projects that turn curiosity into something real.
              </p>
              <div className="hero-identity" aria-label="Areas of interest">
                <span>Public speaking</span><span>Leadership</span><span>Research & ideas</span><span>Music & building</span>
              </div>
              <button className="text-link" onClick={() => jump('work')}>
                Explore selected work <ArrowDownRight size={18} />
              </button>
              <div className="hero-shortcuts" aria-label="Explore portfolio sections">
                <button onClick={() => jump('work')}><span>01</span> Projects <ArrowUpRight size={14} /></button>
                <button onClick={() => jump('liminal')}><span>02</span> Websites <ArrowUpRight size={14} /></button>
                <button onClick={() => jump('research')}><span>03</span> Writing <ArrowUpRight size={14} /></button>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>01 — Selected work</span>
            <span className="scroll-cue">
              Scroll to explore <span className="scroll-line" />
            </span>
          </div>
        </section>

        <div className="identity-marquee" aria-label="Student, public speaker, leader, singer and builder">
          <div className="identity-marquee-track">
            <span>STUDENT</span><i>✳</i><span>PUBLIC SPEAKER</span><i>✳</i><span>LEADER</span><i>✳</i><span>SINGER</span><i>✳</i><span>BUILDER</span><i>✳</i>
            <span>STUDENT</span><i>✳</i><span>PUBLIC SPEAKER</span><i>✳</i><span>LEADER</span><i>✳</i><span>SINGER</span><i>✳</i><span>BUILDER</span><i>✳</i>
          </div>
        </div>

        <section className="portfolio-index" aria-label="Portfolio overview">
          <div className="index-heading">
            <span className="index-kicker">THE PORTFOLIO, AT A GLANCE</span>
            <p>A living index of ideas, projects and the things that move me.</p>
          </div>
          <div className="index-grid">
            <button className="index-tile index-tile-work" onClick={() => jump('work')}>
              <span className="index-tile-number">01 / BUILD</span>
              <strong>Ideas made tangible</strong>
              <span className="index-tile-foot">Projects & digital ventures <ArrowUpRight size={16} /></span>
            </button>
            <button className="index-tile index-tile-research" onClick={() => jump('research')}>
              <span className="index-tile-number">02 / THINK</span>
              <strong>Questions worth asking</strong>
              <span className="index-tile-foot">Research & writing <ArrowUpRight size={16} /></span>
            </button>
            <button className="index-tile index-tile-voice" onClick={() => jump('speaking')}>
              <span className="index-tile-number">03 / SPEAK</span>
              <strong>Ideas with a voice</strong>
              <span className="index-tile-foot">Speaking & debate <ArrowUpRight size={16} /></span>
            </button>
            <button className="index-tile index-tile-life" onClick={() => jump('music')}>
              <span className="index-tile-number">04 / EXPLORE</span>
              <strong>Beyond the work</strong>
              <span className="index-tile-foot">Music & interests <ArrowUpRight size={16} /></span>
            </button>
          </div>
        </section>

        <section className="section work-section" id="work">
          <SectionIntro
            number="01"
            kicker="A closer look"
            title="Selected work"
            note="From planetary exploration to multilingual emergency information — two projects shaped by curiosity and collaboration."
          />

          <div className="project-grid">
            <article className={`project-card ${expandedProject === 'paradigm' ? 'expanded' : ''}`}>
              <button
                className="project-trigger"
                onClick={() => setExpandedProject(expandedProject === 'paradigm' ? null : 'paradigm')}
                aria-expanded={expandedProject === 'paradigm'}
              >
                <div className="project-image">
                  <img
                    src="/assets/paradigm-shift-cover.png"
                    alt="Earth, Moon and Mars in a cinematic space landscape"
                  />
                  <span className="project-brand-stamp nasa-stamp"><b>NASA</b><small>SPACE APPS</small></span>
                  <span className="image-index">01 / SPACE</span>
                </div>

                <div className="project-heading">
                  <div>
                    <p className="eyebrow">NASA Space Apps Challenge · 2026</p>
                    <h3>Paradigm Shift</h3>
                  </div>
                  <span className="round-arrow">
                    <ArrowUpRight />
                  </span>
                </div>

                <p className="project-summary">
                  Exploring Earth analogues that can help inform future human exploration of the Moon and Mars.
                </p>
                <p className="founders">
                  Collaborative project
                </p>
              </button>

              {expandedProject === 'paradigm' && (
                <div className="project-detail">
                  <div>
                    <span className="detail-label">The project</span>
                    <p>
                      Paradigm Shift explores how locations on Earth can be compared with potential lunar and Martian base environments. It brings planetary reference data into an accessible exploration experience, helping visitors investigate terrain, temperature and environmental similarities.
                    </p>
                    <div className="case-study-grid">
                      <div className="case-study-block"><span className="detail-label">The question</span><p>What can Earth’s environments teach us when assessing places for future human exploration beyond our planet?</p></div>
                      <div className="case-study-block"><span className="detail-label">The approach</span><p>Combine planetary datasets and Earth-observation references in an interactive map-led experience, so comparisons can be explored rather than presented as a single unexplained score.</p></div>
                      <div className="case-study-block"><span className="detail-label">Evidence & honesty</span><p>Uses NASA POWER, MOLA, LOLA, GIBS and Trek references. The 1,800-cell scan is a synthetic demonstration, not a real-world discovery or a live scientific survey.</p></div>
                    </div>
                    <p className="founders">A collaborative project developed by its project team. The portfolio recognises Bhavya’s participation without claiming sole authorship.</p>
                    <a
                      className="text-link"
                      href={links.paradigmShift}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project <ExternalLink size={16} />
                    </a>

                    <div className="project-evidence">
                      <span className="detail-label">Project recognition</span>
                      <button
                        className="evidence-thumb"
                        onClick={() =>
                          setModal({
                            title: 'NASA Space Apps Challenge — Galactic Problem Solver',
                            image: '/assets/nasa-galactic-problem-solver.jpeg',
                            description: 'The 2026 NASA Space Apps Challenge certificate recognises Bhavya Thakor for outstanding participation and efforts to address challenges faced on Earth and in space. Dated November 14–15, 2026.',
                          })
                        }
                      >
                        <img
                          src="/assets/nasa-galactic-problem-solver.jpeg"
                          alt="NASA Space Apps Challenge Galactic Problem Solver certificate"
                        />
                        <span>
                          View certificate <ArrowUpRight size={15} />
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="project-expanded-visual">
                    <img
                      src="/assets/paradigm-shift-cover.png"
                      alt="Earth, Moon and Mars project visual"
                    />
                    <span>Earth analogues · lunar & Martian exploration</span>
                  </div>
                </div>
              )}
            </article>

            <article className={`project-card ${expandedProject === 'bridge' ? 'expanded' : ''}`}>
              <button
                className="project-trigger"
                onClick={() => setExpandedProject(expandedProject === 'bridge' ? null : 'bridge')}
                aria-expanded={expandedProject === 'bridge'}
              >
                <div className="bridge-art">
                  <img className="bridge-art-image" src="/assets/banguj-bridge-cover.svg" alt="Illustrated multilingual disaster information network across South Asia" />
                  <span className="project-brand-stamp bridge-stamp"><b>અ · অ</b><small>VERITAS AI</small></span>
                  <span className="bridge-art-label">LANGUAGE · ACCESS · RESPONSE</span>
                </div>

                <div className="project-heading">
                  <div>
                    <p className="eyebrow">AI · multilingual disaster intelligence</p>
                    <h3>
                      BANGUJ Bridge <span className="alias">/ Veritas AI</span>
                    </h3>
                  </div>
                  <span className="round-arrow">
                    <ArrowUpRight />
                  </span>
                </div>

                <p className="project-summary">
                  An AI-powered multilingual disaster-intelligence project designed around language access and information exchange.
                </p>
                <p className="founders">
                  Collaborative project
                </p>
              </button>

              {expandedProject === 'bridge' && (
                <div className="project-detail">
                  <div className="project-detail-copy">
                    <span className="detail-label">The project</span>
                    <p>
                      BANGUJ Bridge is a multilingual disaster-information platform developed during the Veritas AI International High School Hackathon. Its central idea is simple: critical information is only useful when people can understand and act on it.
                    </p>
                    <div className="case-study-grid">
                      <div className="case-study-block"><span className="detail-label">The challenge</span><p>Disaster notices can be difficult to use when information is fragmented or written in a language a community does not understand.</p></div>
                      <div className="case-study-block"><span className="detail-label">What was built</span><p>Regional earthquake information, location filters, English/Bengali/Gujarati interfaces, and notice-language detection and comparison.</p></div>
                      <div className="case-study-block"><span className="detail-label">Recognition</span><p>Veritas AI Distinction Award and a $750 scholarship, following an international hackathon with submissions from more than 75 countries.</p></div>
                    </div>
                    <p className="founders">A collaborative project developed by its project team. Contributions are represented as team work, not sole authorship.</p>
                    <a
                      className="text-link"
                      href={links.bangUjBridge}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project <ExternalLink size={16} />
                    </a>
                    <div className="project-evidence">
                      <span className="detail-label">Project recognition</span>
                      <a
                        className="text-link"
                        href="/assets/veritas-ai-award.jpg.pdf"
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Veritas AI award certificate <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  <div className="project-expanded-visual bridge-expanded">
                    <div className="bridge-mini">
                      <span>બાંગુજ</span>
                      <small>One bridge. Many voices.</small>
                    </div>
                  </div>
                </div>
              )}
            </article>
            <article className={`project-card ${expandedProject === 'bhavtu' ? 'expanded' : ''}`}>
              <button
                className="project-trigger"
                onClick={() => setExpandedProject(expandedProject === 'bhavtu' ? null : 'bhavtu')}
                aria-expanded={expandedProject === 'bhavtu'}
              >
                <div className="project-image wfeo-art">
                  <span className="wfeo-art-overline">COMMUNITY RESILIENCE / DIGITAL PROJECT</span>
                  <span className="wfeo-art-mark">Bhav<span>Tu</span></span>
                  <span className="wfeo-art-caption">FLOOD RESILIENCE · ESSENTIAL SERVICES</span>
                  <span className="image-index">03 / RESILIENCE</span>
                </div>
                <div className="project-heading">
                  <div>
                    <p className="eyebrow">Flood resilience · Community access</p>
                    <h3>BhavTu</h3>
                  </div>
                  <span className="round-arrow"><ArrowUpRight /></span>
                </div>
                <p className="project-summary">
                  A digital project exploring flood resilience and access to essential services.
                </p>
                <p className="founders">Project · Competition submission not yet recorded</p>
              </button>

              {expandedProject === 'bhavtu' && (
                <div className="project-detail">
                  <div>
                    <span className="detail-label">The project</span>
                    <p>
                      BhavTu focuses on flood resilience and the challenge of accessing essential services. It is presented here as an independent project, with no competition participation, award or certificate claimed.
                    </p>
                    <div className="case-study-grid">
                      <div className="case-study-block">
                        <span className="detail-label">Focus</span>
                        <p>Flood resilience and essential-service access.</p>
                      </div>
                      <div className="case-study-block">
                        <span className="detail-label">Project status</span>
                        <p>Project added to the portfolio. Competition details and recognition can be added if submitted or awarded later.</p>
                      </div>
                    </div>
                    <a className="text-link" href="https://wfeo.vercel.app/" target="_blank" rel="noreferrer">
                      Visit BhavTu <ExternalLink size={16} />
                    </a>
                  </div>
                  <div className="project-expanded-visual wfeo-expanded-visual">
                    <div className="wfeo-expanded-mark">Bhav<span>Tu</span></div>
                    <span>Flood resilience · Essential-service access</span>
                  </div>
                </div>
              )}
            </article>
          </div>



          <p className="section-footnote">
            Project descriptions are concise portfolio summaries; the linked project pages contain the project interfaces and further detail.
          </p>
        </section>


        <section className="section liminal-section" id="liminal">
          <SectionIntro
            number="02"
            kicker="An independent creation"
            title="Founded & built"
            note="Independent and collaborative websites founded, shaped and built through hands-on work."
          />

          <div className="venture-grid">
          <article className="liminal-feature">
            <div className="liminal-art" aria-hidden="true">
              <span className="liminal-art-kicker">AN INDEPENDENT WEBSITE</span>
              <span className="liminal-wordmark">liminal<span>.</span></span>
              <span className="liminal-art-foot">A new digital venture</span>
            </div>
            <div className="liminal-copy">
              <p className="eyebrow">Founder · Builder</p>
              <h3>Liminal</h3>
              <p className="liminal-byline">Founded and built by Bhavya Thakor</p>
              <p>
                An independent website created and founded by Bhavya. Explore the live project to experience it directly.
              </p>
              <a
                className="text-link"
                href="https://liminal-wine.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Visit Liminal <ExternalLink size={16} />
              </a>
            </div>
          </article>
          <article className="liminal-feature boardscope-feature">
            <div className="boardscope-art" aria-hidden="true">
              <span className="liminal-art-kicker">A COLLABORATIVE DIGITAL PROJECT</span>
              <span className="boardscope-wordmark">Board<span>Scope</span><i>.</i></span>
              <span className="liminal-art-foot">Ideas into working products</span>
            </div>
            <div className="liminal-copy">
              <p className="eyebrow">Co-founder · Collaborative builder</p>
              <h3>BoardScope</h3>
              <p className="liminal-byline">Co-founded and built collaboratively</p>
              <p>
                A collaborative website project co-founded by Bhavya Thakor. Built through shared ideas, product decisions and hands-on development.
              </p>
              <a className="text-link" href="https://boardscope.vercel.app/" target="_blank" rel="noreferrer">
                Visit BoardScope <ExternalLink size={16} />
              </a>
            </div>
          </article>
          </div>
        </section>

        <section className="section research-section" id="research">
          <SectionIntro
            number="03"
            kicker="The research desk"
            title="Questions worth exploring."
            note="A growing collection of research, writing and longer-form creative work — presented with context, not just links."
          />
          <div className="research-manifesto">
            <span className="research-manifesto-label">A note on the work</span>
            <p>Research begins with a question. Writing gives that question room to become an argument, a story or a perspective worth sharing.</p>
            <div className="research-topics"><span>Society & safety</span><span>Technology</span><span>Human experience</span><span>Creative writing</span></div>
          </div>
          <div className="research-filter" role="group" aria-label="Filter writing and research">
            <span>Explore by format</span>
            <button className={researchFilter === 'all' ? 'active' : ''} onClick={() => setResearchFilter('all')} aria-pressed={researchFilter === 'all'}>All work</button>
            <button className={researchFilter === 'research' ? 'active' : ''} onClick={() => setResearchFilter('research')} aria-pressed={researchFilter === 'research'}>Research</button>
            <button className={researchFilter === 'creative' ? 'active' : ''} onClick={() => setResearchFilter('creative')} aria-pressed={researchFilter === 'creative'}>Creative writing</button>
          </div>

          <div className={`publication-feature research-item ${researchFilter === 'research' ? 'is-filtered-out' : ''}`}>
            <button
              className="book-cover-button"
              onClick={() =>
                setModal({
                  title: 'Drifted — From Lost to Self-Directed',
                  image: '/assets/drifted-cover.jpg',
                  description: 'The original book cover supplied for Bhavya Thakor’s Wattpad work.',
                })
              }
              aria-label="View original Drifted book cover"
            >
              <img
                src="/assets/drifted-cover.jpg"
                alt="Original Drifted — From Lost to Self-Directed book cover by Bhavya Thakor"
              />
              <span className="cover-open">
                View cover <ArrowUpRight size={15} />
              </span>
            </button>

            <div className="publication-copy">
              <p className="eyebrow">Creative writing · Book · Wattpad</p>
              <h3>
                Drifted <em>— From Lost to Self-Directed</em>
              </h3>
              <p className="byline">Written by Bhavya Thakor</p>
              <p>
                A creative writing project by Bhavya Thakor. The book is presented with its original title, cover and reading link; no synopsis or plot details are invented here.
              </p>
              <a className="text-link" href={links.drifted} target="_blank" rel="noreferrer">
                Read on Wattpad <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className={`article-feature research-item ${researchFilter === 'creative' ? 'is-filtered-out' : ''}`}>
            <div className="article-visual">
              <img className="article-wallpaper" src="/assets/women-safety-research-cover.svg" alt="Editorial illustration of a woman facing a city skyline, representing public safety and lived experience" />
              <span className="article-number">ESSAY / 01</span>
              <span className="article-quote">
                “Protected on paper.
                <br />
                <em>Vulnerable in practice.</em>”
              </span>
              <span className="article-visual-foot">India’s women’s safety crisis</span>
            </div>

            <div className="article-copy">
              <p className="eyebrow">Research & commentary · Article</p>
              <h3>Protected on Paper, Vulnerable in Practice: India’s Women’s Safety Crisis</h3>
              <p className="byline">By Bhavya Thakor · BhavyaAI</p>
              <p>
                An article examining the gap between legal protections for women and everyday experiences of safety in India. The original publication includes its own source material and disclosure.
              </p>
              <a
                className="text-link"
                href={links.womenSafetyArticle}
                target="_blank"
                rel="noreferrer"
              >
                Read original article <ExternalLink size={16} />
              </a>
              <p className="small-note">
                The original article’s AI-use disclosure remains part of the source publication.
              </p>
            </div>
          </div>
        </section>

        <section className="section credentials-section" id="credentials">
          <SectionIntro
            number="04"
            kicker="Milestones & evidence"
            title="Certificates & credentials"
            note="A documented record of recognition, opportunities and work worth keeping."
          />

          <div className="timeline">
            {certificates.map((item, i) => (
              <EvidenceRow
                key={item.id}
                item={item}
                index={i}
                onOpen={() => openEvidence(item)}
              />
            ))}
          </div>
        </section>

        <section className="section speaking-section" id="speaking">
          <SectionIntro
            number="05"
            kicker="Dialogue & expression"
            title="Public speaking & debate"
            note="Making a case, finding the words and learning to hold a room."
          />

          <div className="speaking-feature">
            <div className="speaking-image">
              <img
                src="/assets/trailblazers-debate-award.png"
                alt="Photograph of Bhavya Thakor’s Trailblazers Dreamtime Debate Competition certificate"
              />
              <span>01 / COMPETITION WIN</span>
            </div>

            <div className="speaking-copy">
              <p className="eyebrow">Competition · 30 November 2023</p>
              <h3>Trailblazers Dreamtime Debate Competition</h3>
              <p className="award-line">Winner · Certificate of Achievement</p>
              <p>
                Won the Trailblazers Dreamtime Debate Competition held on 30 November 2023. The photograph of the original physical certificate is preserved as supplied.
              </p>
              <button className="text-link" onClick={() => openEvidence(debateAward)}>
                View certificate <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div className="future-strip">
            <span className="future-icon">+</span>
            <div>
              <strong>More speaking & debate records</strong>
              <p>Additional certificates and event details can be added through the portfolio content file when ready.</p>
            </div>
            <span className="quiet-tag">Not yet published</span>
          </div>
        </section>

        <section className="section music-section" id="music">
          <SectionIntro
            number="06"
            kicker="A life beyond the to-do list"
            title="Music, melody & expression"
            note="A little space for the songs, sounds and creative moments she loves."
          />

          <div className="music-panel">
            <div className="music-art" aria-hidden="true">
              <span className="music-art-kicker">A PERSONAL PLAYLIST, IN SPIRIT</span>
              <div className="music-orbit orbit-a" />
              <div className="music-orbit orbit-b" />
              <div className="music-note-symbol">♪</div>
              <div className="music-string string-one" />
              <div className="music-string string-two" />
              <div className="music-string string-three" />
              <span className="music-art-caption">Find a little rhythm in every day</span>
            </div>
            <div className="music-copy">
              <p className="eyebrow">The creative side</p>
              <h3>Some feelings are better sung.</h3>
              <p>
                Music is one of the things Bhavya genuinely loves. Whether she is singing a favourite song or spending time with her guitar, it is a way to unwind, express herself and enjoy the moment.
              </p>
              <div className="music-notes">
                <div className="music-note">
                  <span className="music-note-icon">♪</span>
                  <div>
                    <strong>Singing</strong>
                    <p>For the melodies, lyrics and songs that stay with her.</p>
                  </div>
                </div>
                <div className="music-note">
                  <span className="music-note-icon">♫</span>
                  <div>
                    <strong>Guitar</strong>
                    <p>For the joy of playing, practising and finding a rhythm of her own.</p>
                  </div>
                </div>
              </div>
              <p className="music-signoff">A different kind of creativity. Just as meaningful.</p>
            </div>
          </div>
        </section>

        <section className="section interests-section" id="interests">
          <SectionIntro
            number="07"
            kicker="Beyond the page"
            title="Achievements & interests"
            note="A glimpse of the interests, skills and involvement that shape how I learn and contribute."
          />

          <div className="interest-grid">
            <InterestCard
              number="01"
              title="Creative pursuits"
              items={['Guitar', 'Singing', 'Writing']}
              detail="Creative practices and forms of expression."
            />
            <InterestCard
              number="02"
              title="Research & learning"
              items={['Research', 'Expanding knowledge', 'Finding opportunities']}
              detail="A curiosity for new ideas, knowledge and ways to grow."
            />
            <InterestCard
              number="03"
              title="Skills"
              items={['Communication', 'Writing', 'Research', 'Leadership']}
              detail="Skills the portfolio owner has identified as part of her strengths."
            />
            <InterestCard
              number="04"
              title="Leadership & involvement"
              items={['Model United Nations', 'Turning Point Community', 'Debate event organising']}
              detail="Bhavya has been appointed National Ambassador at Turning Point Community. Further activity details can be added as evidence is supplied."
            />
          </div>

          <div className="appointment-evidence">
            <div>
              <p className="eyebrow">Formal appointment · 3 November 2026</p>
              <h3>National Ambassador — Turning Point Community</h3>
              <p>
                Appointed as a National Ambassador of Turning Point Community, with responsibilities described in the original appointment letter.
              </p>
              <button
                className="text-link"
                onClick={() =>
                  setModal({
                    title: 'Turning Point Community — National Ambassador appointment',
                    document: '/assets/turning-point-appointment.pdf',
                    description: 'Letter of appointment dated 3 November 2026, appointing Bhavya Thakor as National Ambassador.',
                  })
                }
              >
                View appointment letter <ArrowUpRight size={15} />
              </button>
            </div>
            <div className="appointment-mark">
              TPC<span>National Ambassador</span>
            </div>
          </div>

          <div className="future-strip">
            <span className="future-icon">+</span>
            <div>
              <strong>Additional achievements & activities</strong>
              <p>
                Reserved for more appointments, MUN details, organising work and other evidence. Empty entries stay hidden until completed.
              </p>
            </div>
            <span className="quiet-tag">Expandable</span>
          </div>

          {futureEntries.length > 0 && (
            <div className="future-list">
              {futureEntries.map((item) => (
                <div key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.category}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="about-section" id="about">
          <div className="about-side">
            <span className="eyebrow">A little about me</span>
            <span className="about-number">08</span>
          </div>

          <div className="about-main">
            <h2>
              Still becoming.
              <br />
              <em>Always curious.</em>
            </h2>
            <div className="about-columns">
              <p>
                I’m Bhavya Thakor, a student at Bright Day School, Vadodara. I’m interested in learning, exploring ideas and finding opportunities that help me grow.
              </p>
              <p>
                I believe in working towards a future I’m excited about while remembering to enjoy the experiences, people and small moments along the way.
              </p>
            </div>
            <div className="about-signoff">
              Bhavya Thakor <span>—</span> <em>in progress, by design.</em>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jump('home');
          }}
        >
          BT<span>.</span>
        </a>
        <p>Made with curiosity and care.</p>
        <a className="footer-contact" href="mailto:tales.bhavya@gmail.com">
          <span>Contact</span>
          tales.bhavya@gmail.com
        </a>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jump('home');
          }}
        >
          Back to top ↑
        </a>
        <small>© {new Date().getFullYear()} Bhavya Thakor</small>
      </footer>

      {modal && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="modal-panel" role="dialog" aria-modal="true" aria-label={modal.title}>
            <div className="modal-top">
              <span>{modal.title}</span>
              <button onClick={() => setModal(null)} aria-label="Close">
                <X />
              </button>
            </div>
            {modal.image && <img className="modal-image" src={modal.image} alt={modal.title} />}
            {modal.description && <p className="modal-description">{modal.description}</p>}
            {modal.document && (
              <a className="text-link" href={modal.document} target="_blank" rel="noreferrer">
                Open original document <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function SectionIntro({
  number,
  kicker,
  title,
  note,
}: {
  number: string;
  kicker: string;
  title: string;
  note: string;
}) {
  return (
    <div className="section-intro">
      <div className="section-meta">
        <span>{number}</span>
        <span>{kicker}</span>
      </div>
      <div className="section-heading">
        <h2>{title}</h2>
        <p>{note}</p>
      </div>
    </div>
  );
}

function EvidenceRow({
  item,
  index,
  onOpen,
}: {
  item: EvidenceItem;
  index: number;
  onOpen: () => void;
}) {
  return (
    <article className="timeline-row">
      <div className="timeline-date">{item.date}</div>
      <span className="timeline-dot" />
      <div className="timeline-content">
        <div className="timeline-text">
          <p className="eyebrow">{item.category} · {item.issuer}</p>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <button className="text-link" onClick={onOpen}>
            View original evidence <ArrowUpRight size={15} />
          </button>
        </div>
        <button
          className={`timeline-preview ${item.image ? '' : 'document-preview'}`}
          onClick={onOpen}
          aria-label={`View ${item.title}`}
        >
          {item.image ? (
            <img src={item.image} alt={item.title} />
          ) : (
            <div className="document-art">
              <BookOpen />
              <span>Original document</span>
              <small>PDF · opens in new tab</small>
            </div>
          )}
          <span className="preview-index">0{index + 1}</span>
        </button>
      </div>
    </article>
  );
}

function InterestCard({
  number,
  title,
  items,
  detail,
}: {
  number: string;
  title: string;
  items: string[];
  detail: string;
}) {
  return (
    <article className="interest-card">
      <span className="interest-number">{number}</span>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>{detail}</p>
    </article>
  );
}

export default App;
