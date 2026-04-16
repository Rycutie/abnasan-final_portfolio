import React, { useEffect, useRef, useState } from 'react';

const categories = [
  {
    title: 'Web Basics',
    color: '#5ba8d4',
    icon: '◈',
    skills: [
      { name: 'HTML', pct: 80 },
      { name: 'CSS', pct: 75 },
      { name: 'JavaScript Basics', pct: 65 },
      { name: 'React (Beginner)', pct: 60 },
    ],
  },
  {
    title: 'School & Learning Tools',
    color: '#e07050',
    icon: '◈',
    skills: [
      { name: 'MS Word', pct: 90 },
      { name: 'MS Excel', pct: 85 },
      { name: 'MS PowerPoint', pct: 90 },
      { name: 'Google Workspace', pct: 80 },
    ],
  },
  {
    title: 'Basic Tech Skills',
    color: '#c8a84b',
    icon: '◈',
    skills: [
      { name: 'Computer Literacy', pct: 85 },
      { name: 'Internet Research', pct: 90 },
      { name: 'Basic Troubleshooting', pct: 70 },
      { name: 'Responsive Design Basics', pct: 60 },
    ],
  },
];

const soft = [
  'Problem Solving',
  'Teamwork',
  'Willingness to Learn',
  'Time Management',
  'Communication Skills',
  'Adaptability',
  'Attention to Detail',
  'Hardworking',
];
/* Triggers bar animation once on first viewport intersection */
const SkillGroup = ({ cat, delay }) => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`panel p-6 fade-up delay-${delay}`} style={{ borderColor: `${cat.color}38` }}>
      <span data-corner="tl" /><span data-corner="tr" />
      <span data-corner="bl" /><span data-corner="br" />

      <div className="flex items-center gap-2 mb-4">
        <span style={{ color: cat.color, fontSize: '1rem' }}>{cat.icon}</span>
        <span className="display font-bold text-sm tracking-widest" style={{ color: cat.color }}>
          {cat.title}
        </span>
      </div>

      <div className="divider" style={{ margin: '0 0 1rem' }}>
        <span className="divider-symbol" style={{ fontSize:'0.6rem' }}>·</span>
      </div>

      {cat.skills.map(s => (
        <div key={s.name} className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-base" style={{ color: 'rgba(232,220,200,.88)' }}>{s.name}</span>
            <span className="display text-xs" style={{ color: cat.color, letterSpacing:'0.05em' }}>
              {s.pct} %
            </span>
          </div>
          <div className="skill-track">
            <div
              className="skill-fill"
              style={{
                width: animate ? `${s.pct}%` : '0%',
                background: `linear-gradient(90deg, ${cat.color}88, ${cat.color})`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const Skills = () => (
  <section id="skills" className="my-12">
    <div className="flex items-center gap-4 mb-6 fade-up">
      <span className="gold-text text-xl">✦</span>
      <div>
        <p className="sec-label">Technical Proficiency</p>
        <h2 className="sec-heading gold-shine">Skills</h2>
      </div>
      <span className="gold-text text-xl">✦</span>
    </div>

    {/* Three skill columns */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {categories.map((cat, i) => (
        <SkillGroup key={cat.title} cat={cat} delay={i + 1} />
      ))}
    </div>

    {/* Soft skills */}
    <div className="panel p-6 mt-5 fade-up delay-4">
      <span data-corner="tl" /><span data-corner="tr" />
      <span data-corner="bl" /><span data-corner="br" />

      <p className="display font-bold text-xs tracking-widest mb-4" style={{ color: 'var(--gold)', letterSpacing: '0.18em' }}>
        ◈ Soft Skills
      </p>
      <div className="flex flex-wrap gap-2">
        {soft.map(s => (
          <span
            key={s}
            className="text-sm px-3 py-1"
            style={{
              background: 'rgba(200,168,75,.07)',
              border: '1px solid rgba(200,168,75,.25)',
              borderRadius: 2,
              color: 'rgba(232,220,200,.82)',
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;