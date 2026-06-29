import { UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function CompanyDashboard() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', color: 'white', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      
      {/* Nav */}
      <nav style={{ padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>Anvisu</span>
        <UserButton afterSignOutUrl="/sign-in"/>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>Company Dashboard</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem' }}>Find and hire verified, pre-scored candidates.</p>
        </div>

        {/* Post a Role CTA */}
        <div style={{ background: 'rgba(59,126,247,0.08)', border: '1px solid rgba(59,126,247,0.2)', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5B96FF', marginBottom: '0.5rem' }}>Ready to hire?</p>
              <h2 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.25rem' }}>Post a role and get a shortlist</h2>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>Get a ranked list of pre-verified candidates within 24 hours</p>
            </div>
            <button style={{ background: '#3B7EF7', color: 'white', border: 'none', borderRadius: '8px', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer' }}>
              Post a Role →
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Active roles', value: '0' },
            { label: 'Candidates reviewed', value: '0' },
            { label: 'Hires made', value: '0' },
          ].map((stat) => (
            <div key={stat.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.25rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Candidate Pool Preview */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Top verified candidates</h3>
          {[
            { name: 'Riya Menon', role: 'Full Stack Engineer', score: 91, skills: 'React · Node.js' },
            { name: 'Arjun Kumar', role: 'AI/ML Engineer', score: 87, skills: 'Python · TensorFlow' },
            { name: 'Priya Shah', role: 'Product Manager', score: 94, skills: 'Strategy · Analytics' },
          ].map((candidate) => (
            <div key={candidate.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#3B7EF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.85rem', flexShrink: 0 }}>
                  {candidate.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{candidate.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{candidate.role} · {candidate.skills}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>{candidate.score}</div>
                <div style={{ fontSize: '0.65rem', fontWeight: '600', color: '#34D399' }}>✓ Verified</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', borderRadius: '6px', padding: '0.6rem 1.25rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              View all candidates →
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
