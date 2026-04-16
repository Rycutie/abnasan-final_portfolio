import React, { useState } from 'react';

const jobs = [
 {
  title: 'Beginner Web Development Learner',
  company: 'Self-Learning Projects',
  period: '2024 – Present',
  tag: 'Learning',
  color: '#5ba8d4',
  items: [
    'Learning HTML, CSS, and JavaScript fundamentals.',
    'Building simple React projects for practice.',
    'Practicing basic UI design and layout creation.',
    'Exploring how websites and web applications work.',
  ],
},
{
  title: 'Senior High School Graduate (ABM Strand)',
  company: 'School Experience',
  period: '2022 – 2024',
  tag: 'Education',
  color: '#c8a84b',
  items: [
    'Studied Accountancy, Business, and Management (ABM) subjects.',
    'Learned basic computer skills and productivity tools.',
    'Completed school projects using MS Word, Excel, and PowerPoint.',
    'Developed teamwork and communication skills through group activities.',
  ],
},
{
  title: 'Basic Computer & School Projects Experience',
  company: 'Academic Activities',
  period: '2021 – 2024',
  tag: 'School',
  color: '#e07050',
  items: [
    'Created simple presentations and documents for school requirements.',
    'Learned basic troubleshooting and computer usage.',
    'Used internet tools for research and assignments.',
    'Participated in group projects and reporting activities.',
  ],
},
];

const ExperienceCard = ({ job, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`panel p-6 cursor-pointer fade-up delay-${Math.min(index + 1, 4)}`}
      style={{ borderColor: open ? `${job.color}55` : 'var(--gold-dim)', transition: 'border-color .3s' }}
      onClick={() => setOpen(o => !o)}
    >
      <span data-corner="tl" /><span data-corner="tr" />
      <span data-corner="bl" /><span data-corner="br" />

      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className="badge flex-shrink-0 mt-0.5"
            style={{ borderColor:`${job.color}55`, color: job.color, background:`${job.color}12` }}
          >
            {job.tag}
          </span>
          <div>
            <h3 className="display font-bold text-sm tracking-wide" style={{ color: 'var(--gold-l)' }}>
              {job.title}
            </h3>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-mute)' }}>{job.company}</p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="display text-xs tracking-wider" style={{ color: 'rgba(200,168,75,.62)' }}>{job.period}</p>
          <p className="text-xs mt-1" style={{ color: job.color, fontFamily:'Cinzel,serif', letterSpacing:'0.08em' }}>
            {open ? '▲ Collapse' : '▼ View Details'}
          </p>
        </div>
      </div>

      {/* Expandable */}
      {open && (
        <div>
          <div className="divider" style={{ margin: '0.75rem 0' }}><span className="divider-symbol">◆</span></div>
          <ul className="flex flex-col gap-2">
            {job.items.map((it, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span style={{ color: job.color, flexShrink: 0, marginTop: 2 }}>✧</span>
                <span className="text-base leading-relaxed" style={{ color: 'rgba(232,220,200,.85)' }}>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Experience = () => (
  <section id="experience" className="my-12">
    <div className="flex items-center gap-4 mb-2 fade-up">
      <span className="gold-text text-xl">✦</span>
      <div>
        <p className="sec-label">Work History</p>
        <h2 className="sec-heading gold-shine">Experience</h2>
      </div>
      <span className="gold-text text-xl">✦</span>
    </div>

    <p className="display text-xs tracking-widest mb-5 mt-1" style={{ color: 'rgba(200,168,75,.42)', letterSpacing:'0.1em' }}>
      — Click a card to reveal details
    </p>

    <div className="flex flex-col gap-4">
      {jobs.map((job, i) => <ExperienceCard key={i} job={job} index={i} />)}
    </div>
  </section>
);

export default Experience;