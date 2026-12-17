import './SkillsMarquee.css';

const skills = [
  'Full-Stack Development',
  'Software Engineering',
  'Generative AI Development',
  'Prompt Engineering',
  'Generative AI Tools',
  'AI Image Generation',
  'Artificial Intelligence',
  'React',
  'Next.js',
  'Three.js',
  'Python',
  'Java',
  'C Programming',
  'JavaScript',
  'HTML5',
  'CSS3',
  'MySQL',
  'RDBMS',
  'REST APIs',
  'Firebase',
  'Supabase',
  'Git',
  'GitHub',
  'Linux',
  'Data Structures & Algorithms',
  'Open Source',
];

const SkillsMarquee = () => {
  return (
    <section className="marquee" id="marquee">
      <div className="marquee__track">
        <div className="marquee__content">
          {/* Render skills twice for seamless looping */}
          {[...skills, ...skills].map((skill, index) => (
            <span className="marquee__item" key={index}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsMarquee;
