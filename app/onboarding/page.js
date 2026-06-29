'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Onboarding() {
  const [selected, setSelected] = useState(null)
  const router = useRouter()

  const handleContinue = () => {
    if (!selected) return
    if (selected === 'candidate') {
      router.push('/dashboard/candidate')
    } else {
      router.push('/dashboard/company')
    }
  }

  return (
    <div style={{
      background: '#0A0A0F', minHeight: '100vh', color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Plus Jakarta Sans, sans-serif'
    }}>
      <div style={{ maxWidth: '560px', width: '100%', padding: '2rem' }}>
        
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            Welcome to Anvisu 👋
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem' }}>
            Tell us who you are so we can set up your experience.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          
          {/* Candidate Card */}
          <div
            onClick={() => setSelected('candidate')}
            style={{
              border: selected === 'candidate' ? '1.5px solid #3B7EF7' : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px', padding: '1.5rem', cursor: 'pointer',
              background: selected === 'candidate' ? 'rgba(59,126,247,0.08)' : 'rgba(255,255,255,0.03)',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🎯</div>
            <div style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              I am a Candidate
            </div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)' }}>
              I want to take AI interviews, get my TruScore, and get hired faster.
            </div>
          </div>

          {/* Company Card */}
          <div
            onClick={() => setSelected('company')}
            style={{
              border: selected === 'company' ? '1.5px solid #3B7EF7' : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px', padding: '1.5rem', cursor: 'pointer',
              background: selected === 'company' ? 'rgba(59,126,247,0.08)' : 'rgba(255,255,255,0.03)',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏢</div>
            <div style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              I am a Company
            </div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)' }}>
              I want to hire verified, pre-scored candidates faster and smarter.
            </div>
          </div>

        </div>

        <button
          onClick={handleContinue}
          disabled={!selected}
          style={{
            width: '100%', padding: '0.85rem',
            background: selected ? '#3B7EF7' : 'rgba(255,255,255,0.08)',
            color: selected ? 'white' : 'rgba(255,255,255,0.3)',
            border: 'none', borderRadius: '8px',
            fontSize: '0.95rem', fontWeight: '600',
            cursor: selected ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s'
          }}
        >
          Continue →
        </button>

      </div>
    </div>
  )
}