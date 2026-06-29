import { UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', color: 'white', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Anvisu</h1>
        <UserButton afterSignOutUrl="/sign-in"/>
      </div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Welcome to Anvisu 👋</h2>
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>Your dashboard is being built. Check back soon!</p>
    </div>
  )
}