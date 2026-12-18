import './Projects.css';

const projects = [
  {
    id: '01',
    title: 'SwarmOS',
    description:
      'Real-time 3D orbital simulation where autonomous satellite swarms exchange peer-to-peer telemetry, reach consensus, and avoid collisions.',
    tech: ['TypeScript', 'Next.js', 'Three.js', 'AI Swarm'],
    github: 'https://github.com/Srishti-Gupta74/SwarmOS.git',
    live: 'https://swarm-os-green.vercel.app/',
    video: 'https://youtu.be/NXE_kSIRdZk?si=8xXzPJfGqZb-DHXR',
  },
  {
    id: '02',
    title: 'AetherOS',
    description:
      'Interactive 3D WebGL command console with procedural crystal fields, orbital causality rings, synthesized Web Audio, and glassmorphic controls.',
    tech: ['Three.js', 'React Three Fiber', 'React', 'WebGL'],
    github: 'https://github.com/Srishti-Gupta74/AetherOS',
    live: 'https://aether-os-orpin-iota.vercel.app/',
  },
  {
    id: '03',
    title: 'SupplyShield AI',
    description:
      'Probabilistic supply chain risk triage using LightGBM and Adaptive Conformal Inference to compute calibrated bounds and 0–100 reliability scores.',
    tech: ['Python', 'LightGBM', 'MAPIE', 'Streamlit'],
    github: 'https://github.com/Srishti-Gupta74/SupplyChain-AI',
  },
  {
    id: '04',
    title: 'CyberSiksha',
    description:
      'Gamified cyber-safety platform for kids and elders pairing interactive scam simulations with Supabase Realtime family sync and Gemini AI guidance.',
    tech: ['Next.js', 'React', 'Supabase', 'Gemini AI'],
    github: 'https://github.com/Srishti-Gupta74/CyberSiksha',
    live: 'https://cyber-siksha-theta.vercel.app/',
    video: 'https://youtu.be/osFoCaGa9Wc',
  },
  {
    id: '05',
    title: 'DeskGuard',
    description:
      'Smart campus library seat manager eliminating seat hoarding through QR check-ins, live occupancy tracking, and automated seat recovery.',
    tech: ['TypeScript', 'React', 'CSS'],
    github: 'https://github.com/Srishti-Gupta74/deskguard',
    live: 'https://deskguard-lovat.vercel.app/',
    video: 'https://youtu.be/HmawrT7Bu8g?si=mJZCg-p-RpNxfjU6',
  },
  {
    id: '06',
    title: 'Spooky',
    description:
      'Real-time desktop phishing guardian combining Tesseract OCR filtering, Gemini Vision screen analysis, voice Q&A, and Firebase threat logging.',
    tech: ['Python', 'Gemini AI'],
    github: 'https://github.com/Srishti-Gupta74/Spooky',
    live: 'https://spooky-blue.vercel.app/',
    video: 'https://youtu.be/uWbJxuC943M',
    devpost: 'https://share.google/l6LNxiuy9AvKGZQrF',
  },
  {
    id: '07',
    title: 'InterviewSim',
    description:
      'Adaptive 5-phase mock interview simulator powered by Gemini AI with resume parsing, live answer scoring, and downloadable PDF scorecards.',
    tech: ['React', 'JavaScript', 'Gemini AI'],
    github: 'https://github.com/Srishti-Gupta74/InterviewSim',
    live: 'https://interview-sim-eta.vercel.app/',
    video: 'https://youtu.be/bBofdpzKsHk',
  },
  {
    id: '08',
    title: 'ForgeShield',
    description:
      'Document forgery detector fusing pixel-level Error Level Analysis (ELA), Gemini Vision inspection, and SHA-256 verification reports.',
    tech: ['Python', 'Flask', 'Gemini AI'],
    github: 'https://github.com/Srishti-Gupta74/ForgeShield',
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects__content container">
        {/* Header */}
        <div className="projects__header reveal">
          <span className="projects__label" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.22em', color: '#b0b0a8', marginBottom: '0.6rem', display: 'block' }}>BUILT CRAFT & SYSTEMS</span>
          <h2 className="projects__heading">Projects</h2>
        </div>

        {/* Project List */}
        <div className="projects__list">
          {projects.map((project) => (
            <div
              className="projects__card reveal"
              key={project.id}
            >
              {/* Giant Watermark Number */}
              <span className="projects__watermark">{project.id}</span>

              {/* Card Top */}
              <div className="projects__card-top">
                <span className="projects__label">PROJECT / {project.id}</span>
                <h3 className="projects__title">{project.title}</h3>
              </div>

              <p className="projects__description">{project.description}</p>

              {/* Divider */}
              <div className="projects__divider"></div>

              {/* Card Bottom */}
              <div className="projects__card-bottom">
                <div className="projects__tech">
                  {project.tech.map((t) => (
                    <span className="projects__tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="projects__links">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      Visit Site <span>↗</span>
                    </a>
                  )}
                  {project.video && (
                    <a
                      href={project.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      Watch Demo <span>↗</span>
                    </a>
                  )}
                  {project.devpost && (
                    <a
                      href={project.devpost}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      Devpost <span>↗</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      GitHub <span>↗</span>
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

export default Projects;
