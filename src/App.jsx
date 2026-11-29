import { lazy, Suspense, useCallback, useState } from 'react'
import Header from './components/Header'
import AuthForm from './components/AuthForm'

const SkillDashboard = lazy(() => import('./components/SkillDashboard'))

function App() {
  const [session, setSession] = useState({ token: '', message: '' })

  const onUnauthorized = useCallback((rejectedToken) => {
    setSession((current) => current.token === rejectedToken
      ? { token: '', message: 'Sesi berakhir. Silakan masuk kembali.' }
      : current)
  }, [])

  return (
    <>
      <Header title="AI SkillHub" subtitle="Kumpulan AI Skills dari Claude, OpenAI, Gemini, dan lainnya" />
      {session.token ? (
        <Suspense fallback={<p role="status" className="mx-auto max-w-5xl px-4 py-8 text-neutral-400">Memuat dashboard...</p>}>
          <SkillDashboard
            token={session.token}
            onUnauthorized={onUnauthorized}
            onLogout={() => setSession({ token: '', message: '' })}
          />
        </Suspense>
      ) : <AuthForm onLogin={(token) => setSession({ token, message: '' })} sessionMessage={session.message} />}
    </>
  )
}

export default App
