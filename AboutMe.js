import React from 'react';
import photo from '../asdasd.jpg';

const AboutMe = () => {
  return (
    <section id="about" className="my-12 fade-up">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-6">
        <span className="gold-text text-xl">✦</span>
        <div>
          <p className="sec-label">Introduction</p>
          <h2 className="sec-heading gold-shine">About Me</h2>
        </div>
        <span className="gold-text text-xl">✦</span>
      </div>

      <div className="panel p-7 sm:p-9">
        <span data-corner="tl" /><span data-corner="tr" />
        <span data-corner="bl" /><span data-corner="br" />

        <div className="flex flex-col sm:flex-row gap-8 items-start">
          {/* Avatar block */}
          <div className="flex-shrink-0 flex flex-col items-center gap-3 mx-auto sm:mx-0">
            {/* Portrait frame */}
           <div
              className="relative glow-anim"
              style={{
                width: 130, height: 130,
                border: '2px solid var(--gold)',
                borderRadius: 3,
                background: 'linear-gradient(145deg,#111926,#0a1320)',
                overflow: 'hidden',
              }}
            >
          <img
              src={photo}
              alt="Your Name"
              style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
            />
           </div>

            {/* Name tag */}
            <div className="text-center">
              <p className="display font-bold text-sm tracking-widest" style={{ color: 'var(--gold-l)' }}>
                Abnasan, Mark Rycan
              </p>
              <p className="text-xs tracking-widest mt-0.5" style={{ color: 'var(--text-mute)' }}>
                Web Learner
              </p>
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-1.5 justify-center">
              <span className="badge" style={{ borderColor:'rgba(91,168,212,.5)', color:'#5ba8d4', background:'rgba(91,168,212,.08)' }}>React</span>
              <span className="badge" style={{ borderColor:'rgba(200,168,75,.4)', color:'var(--gold)', background:'rgba(200,168,75,.07)' }}>JS</span>
            </div>
          </div>

          {/* Bio text */}
          <div className="flex-1 min-w-0">
            <div className="divider"><span className="divider-symbol">◆</span></div>

           <p className="text-lg leading-relaxed mb-4" style={{ color: 'rgba(232,220,200,0.88)' }}>
  I am a college student currently learning web development. I am building my skills in HTML, CSS, JavaScript, and React through school and personal practice.
</p>

<p className="text-base leading-relaxed" style={{ color: 'var(--text-mute)' }}>
  I enjoy creating simple web projects and improving my understanding of how websites work.
  I am still a beginner, but I am motivated to learn and grow in the field of technology.
</p>

            <div className="divider mt-5"><span className="divider-symbol">◆</span></div>

            {/* Quick stats row */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
              {[
                { label: 'Role',     value: 'Full Time Student' },
                { label: 'Focus',    value: 'React · Node · CSS'  },
                { label: 'Based In', value: 'Baguio City, PH'     },
              ].map(s => (
                <div key={s.label} className="flex gap-1.5 items-baseline">
                  <span className="display text-xs tracking-widest" style={{ color: 'rgba(200,168,75,.55)', textTransform:'uppercase' }}>
                    {s.label}:
                  </span>
                  <span className="text-base" style={{ color: 'var(--text)' }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;