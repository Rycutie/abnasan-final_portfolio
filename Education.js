import React from 'react';

const entries = [
  {
    degree:   'Bachelor of Science in Information Technology',
    school:   'University of the Cordilleras',
    period:   '2026 – 2027',
    location: 'Baguio City, Philippines',
    note:     'Focused on software development, database management, and systems design.',
    accent:   '#5ba8d4',
  },
  {
    degree:   'Senior High School – ABM Strand',
    school:   'Guinzadan National High School',
    period:   '2023 – 2024',
    location: 'Bauko, Mountain Province',
    note:     'Computer literacy · Basic laptop and school productivity tools.',
    accent:   '#c8a84b',
  },
];

const Education = () => (
  <section id="education" className="my-12">
    <div className="flex items-center gap-4 mb-6 fade-up">
      <span className="gold-text text-xl">✦</span>
      <div>
        <p className="sec-label">Academic Background</p>
        <h2 className="sec-heading gold-shine">Education</h2>
      </div>
      <span className="gold-text text-xl">✦</span>
    </div>

    <div className="flex flex-col gap-4">
      {entries.map((e, i) => (
        <div key={i} className={`panel p-6 fade-up delay-${i + 1}`}>
          <span data-corner="tl" /><span data-corner="tr" />
          <span data-corner="bl" /><span data-corner="br" />

          <div className="flex gap-4">
            {/* Timeline column */}
            <div className="flex flex-col items-center">
              <div className="t-dot" style={{ background: e.accent, boxShadow: `0 0 7px ${e.accent}88` }} />
              <div className="t-line" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3
                    className="display font-bold text-sm tracking-wide leading-snug"
                    style={{ color: 'var(--gold-l)' }}
                  >
                    {e.degree}
                  </h3>
                  <p
                    className="display text-xs tracking-wider mt-1"
                    style={{ color: e.accent, letterSpacing: '0.1em' }}
                  >
                    {e.school}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="display text-xs tracking-wider" style={{ color: 'rgba(200,168,75,.65)' }}>
                    {e.period}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-mute)' }}>{e.location}</p>
                </div>
              </div>

              <div className="divider" style={{ margin: '0.65rem 0' }}>
                <span className="divider-symbol" style={{ fontSize: '0.65rem' }}>·</span>
              </div>

              <p className="text-base leading-relaxed" style={{ color: 'rgba(232,220,200,.8)' }}>
                {e.note}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Education;