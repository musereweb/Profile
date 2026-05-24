import React, { FC } from 'react';

const SkillsPage: FC = () => {
  const skills = [
    { name: 'TypeScript', level: 'Advanced' },
    { name: 'React', level: 'Advanced' },
    { name: 'Next.js', level: 'Advanced' },
    { name: 'Node.js', level: 'Intermediate' },
    { name: 'Accessibility', level: 'Intermediate' },
    { name: 'Design Systems', level: 'Intermediate' },
  ];

  return (
    <section>
      
      <div className="card">
        <div className="kicker">Skills</div>
        <h2 className="card-title">What I work with</h2>
        <p className="muted">Tools, frameworks, and disciplines I use to ship product.</p>
      </div>

      <div style={{marginTop:20}} className="grid grid-2">
        {skills.map((s, i) => (
          <div key={i} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <strong>{s.name}</strong>
              <div className="muted" style={{marginTop:6}}>{s.level}</div>
            </div>
            <div style={{minWidth:120,height:10,background:'rgba(255,255,255,0.03)',borderRadius:999,overflow:'hidden'}}>
              <div style={{
                height:'100%',
                width: s.level === 'Advanced' ? '92%' : s.level === 'Intermediate' ? '64%' : '36%',
                background: 'linear-gradient(90deg,var(--accent),var(--accent-2))'
              }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsPage;
