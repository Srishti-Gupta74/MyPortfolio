import './Achievements.css';

const achievements = [
  {
    id: '01',
    tag: 'ACADEMIC',
    title: 'Dean’s List for Academic Excellence — 9.89 GPA',
    organization: 'Manipal University Jaipur · Dept. of CSE',
    date: 'July 2026',
    description: 'Department of CSE, Manipal University Jaipur · Highest First-Year GPA (9.8948)',
    highlights: [
      'Honoured by Dean FoSTA for ranking #1 in the first-year B.Tech CSE cohort alongside national hackathon finishes.',
    ],
    certificate: '/deans-list-cert.jpg',
    linkedin:
      'https://www.linkedin.com/posts/activity-7448338774008446976-XD-C?utm_source=share&utm_medium=member_desktop&rcm=ACoAAF6B1lgBLs0M8HXew_JCb16LQOxhfGh-FcE',
  },
  {
    id: '02',
    tag: 'RESEARCH & AI',
    title: 'Rank 2 (Runner-Up) — AI for Public Good Hackathon',
    organization: 'Indo-Swiss Research Grant · WikiClub Tech & Manipal University Jaipur',
    date: 'June 2026',
    description: 'Indo-Swiss Research Grant · WikiClub Tech & Manipal University Jaipur',
    highlights: [
      'Built SupplyShield AI using Adaptive Conformal Inference (Gibbs & Candès ACI) for calibrated supply chain risk triage.',
      'Delivered distribution-free confidence bounds and a 0–100 Forecast Reliability Score for critical demand shocks.',
    ],
    certificate: '/ai-for-public-good-cert.jpg',
  },
  {
    id: '03',
    tag: 'HACKATHON',
    title: 'Top 15 Finalist — MLH Hacktoberfest Hack Day Jaipur × MUJ',
    organization: 'Major League Hacking (MLH) × DEV · Presenting Partner: DigitalOcean',
    date: 'October 2026',
    description: 'Major League Hacking (MLH) × DEV · Hosted at Manipal University Jaipur',
    highlights: [
      'Selected in the Top 15 finalist teams (Hacktoberfesters); co-built Cortex (github.com/x1-xh/cortex), a Rust terminal AI coding agent.',
    ],
    certificate: '/hacktoberfest-muj-cert.jpg',
  },
  {
    id: '04',
    tag: 'HACKATHON',
    title: 'Top 13 Finalist — OFFGRID 24-Hour Hackathon (TechIdeate)',
    organization: 'IEEE Student Branch · Manipal University Jaipur',
    date: '2026',
    description: 'IEEE Student Branch · Manipal University Jaipur (TechIdeate)',
    highlights: [
      'Shortlisted among the Top 13 teams advancing to the 24-hour hackathon finale.',
    ],
    certificate: '/offgrid-cert.jpg',
  },
  {
    id: '05',
    tag: 'IDEATHON',
    title: 'Top 100 — ThinkForBharat 1.0 National Open Innovation Ideathon',
    organization: 'Code Capital & Coffee',
    date: 'July 2026',
    description: 'Code Capital & Coffee · National Open Innovation Ideathon',
    highlights: [
      'Selected in the Top 100 nationwide out of 2,000+ registrations.',
    ],
    certificate: '/think-for-bharat-cert.pdf',
  },
  {
    id: '06',
    tag: 'HACKATHON',
    title: 'Rank 42 — Confluence 2.0 International Innovation Hackathon',
    organization: 'SRMIST (The Helper)',
    date: 'June 2026',
    description: 'SRMIST · 2,500+ Participants & 500+ Teams · 81-Hour Sprint',
    highlights: [
      'Advanced to Round 3/5 and placed Rank 42 out of 500+ teams with CyberSiksha, a gamified Next.js + Supabase + Gemini AI platform.',
    ],
    certificate: '/confluence-cert.jpg',
    linkedin: 'https://lnkd.in/p/dTc2tQJj',
    video: 'https://youtu.be/osFoCaGa9Wc',
  },
  {
    id: '07',
    tag: 'CYBERSECURITY',
    title: 'Finalist — National Secure AI Software & Systems Hackathon',
    organization: 'IIT Madras × BITS Goa (ISEA Phase-III) · Blue Team Challenge',
    date: 'July 2026',
    description: 'IIT Madras × BITS Goa (ISEA Phase-III) · 300+ Competing Teams',
    highlights: [
      'Blue Team Finalist for ForgeShield, combining Gemini Vision OCR, image forensics, and SHA-256 verification.',
    ],
    certificate: '/iit-madras-cert.jpg',
    linkedin:
      'https://www.linkedin.com/posts/activity-7467806899111927808-Uv8v?utm_source=share&utm_medium=member_desktop&rcm=ACoAAF6B1lgBLs0M8HXew_JCb16LQOxhfGh-FcE',
  },
];

const Achievements = () => {
  return (
    <section className="achievements" id="achievements">
      <div className="achievements__content container">
        {/* Editorial Header */}
        <div className="achievements__header reveal">
          <span className="achievements__label">MILESTONES & HONORS</span>
          <h2 className="achievements__heading">Achievements</h2>
        </div>

        {/* Horizontal Timeline Rows */}
        <div className="achievements__list">
          {achievements.map((item) => (
            <div className="achievements__row reveal" key={item.id}>
              {/* 1. Left Index */}
              <div className="achievements__row-number">{item.id}</div>

              {/* 2. Main Editorial Content */}
              <div className="achievements__row-main">
                <div className="achievements__meta-row">
                  <span className="achievements__badge">{item.tag || 'HONOR'}</span>
                  <span className="achievements__row-date">{item.date}</span>
                </div>

                <h3 className="achievements__row-title">{item.title}</h3>

                {item.description && (
                  <p className="achievements__row-desc">{item.description}</p>
                )}

                {item.highlights && (
                  <ul className="achievements__row-highlights">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="achievements__row-highlight-item">
                        <span className="achievements__dot">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Action Links */}
                <div className="achievements__row-links">
                  {item.certificate && (
                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievements__link-btn"
                    >
                      VIEW CERTIFICATE <span>↗</span>
                    </a>
                  )}
                  {item.devpost && (
                    <a
                      href={item.devpost}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievements__link-btn"
                    >
                      DEVPOST SUBMISSION <span>↗</span>
                    </a>
                  )}
                  {item.video && (
                    <a
                      href={item.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievements__link-btn"
                    >
                      WATCH DEMO <span>↗</span>
                    </a>
                  )}
                  {item.linkedin && (
                    <a
                      href={item.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievements__link-btn"
                    >
                      LINKEDIN STORY <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
