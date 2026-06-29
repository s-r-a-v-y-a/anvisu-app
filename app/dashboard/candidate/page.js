import { UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function CandidateDashboard() {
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
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>Your Dashboard</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem' }}>Track your TruScore, interviews and job matches.</p>
        </div>

        {/* TruScore Card */}
        <div style={{ background: 'rgba(59,126,247,0.08)', border: '1px solid rgba(59,126,247,0.2)', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5B96FF', marginBottom: '0.5rem' }}>Your TruScore</p>
              <div style={{ fontSize: '4rem', fontWeight: '800', lineHeight: '1', color: 'white' }}>—</div>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Take your first AI interview to get scored</p>
            </div>
            <button style={{ background: '#3B7EF7', color: 'white', border: 'none', borderRadius: '8px', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer' }}>
              Take AI Interview →
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Interviews taken', value: '0' },
            { label: 'Profile views', value: '0' },
            { label: 'Job matches', value: '0' },
          ].map((stat) => (
            <div key={stat.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.25rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Next Steps */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Get started</h3>
          {[
            { step: '01', title: 'Complete your profile', desc: 'Add your skills, experience and domain', done: false },
            { step: '02', title: 'Take your AI interview', desc: 'Get your verified TruScore', done: false },
            { step: '03', title: 'Get discovered', desc: 'Companies will find you based on your score', done: false },
          ].map((item) => (
            <div key={item.step} style={{ display: 'flex', gap: '1rem', padding: '0.85rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(59,126,247,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: '700', color: '#5B96FF', flexShrink: 0 }}>{item.step}</div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '2px' }}>{item.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}