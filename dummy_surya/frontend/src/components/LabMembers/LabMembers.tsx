const members = [
  {
    name: 'Dr. Surya Ramachandran',
    role: 'Principal Investigator',
    focus: 'Atherosclerosis and vascular inflammation',
    initials: 'SR',
    gradient: 'linear-gradient(135deg, #20B8A6 0%, #4D8DFF 100%)',
  },
  {
    name: 'Aditi Sharma',
    role: 'Research Associate',
    focus: 'Molecular mechanisms of metabolic disease',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #7DD3CF 0%, #20B8A6 100%)',
  },
  {
    name: 'Rohan Iyer',
    role: 'PhD Scholar',
    focus: 'Omics and biomarker discovery',
    initials: 'RI',
    gradient: 'linear-gradient(135deg, #4D8DFF 0%, #7C3AED 100%)',
  },
  {
    name: 'Megha Nair',
    role: 'Junior Scientist',
    focus: 'Cellular heterogeneity and disease modeling',
    initials: 'MN',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #14B8A6 100%)',
  },
];

export default function LabMembers() {
  return (
    <section
      id="lab-members"
      aria-label="Lab members"
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.2)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
          <p className="section-label" style={{ marginBottom: 12 }}>Lab Members</p>
          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.2rem, 4vw, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#F7F5F0',
              margin: 0,
            }}
          >
            Research team
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'clamp(1.25rem, 2vw, 1.75rem)',
          }}
        >
          {members.map((member) => (
            <div
              key={member.name}
              style={{
                background: 'rgba(11,30,51,0.75)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 16,
                padding: 20,
                boxShadow: '0 20px 40px rgba(2, 6, 23, 0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: '50%',
                    background: member.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#F7F5F0',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    letterSpacing: '0.06em',
                  }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      color: '#F7F5F0',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.05rem',
                      lineHeight: 1.3,
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    style={{
                      margin: '6px 0 0',
                      color: '#20B8A6',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.68rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {member.role}
                  </p>
                </div>
              </div>

              <p
                style={{
                  margin: 0,
                  color: 'rgba(203,213,225,0.8)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.92rem',
                  lineHeight: 1.7,
                }}
              >
                {member.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
