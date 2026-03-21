import { useState, useCallback } from 'react'
import { Wizard } from './components/Wizard'
import { PlanView } from './components/PlanView'
import { generatePlan } from './api'
import type { TrainingConfig } from './types'

type Screen = 'wizard' | 'plan'

export default function App() {
  const [screen, setScreen] = useState<Screen>('wizard')
  const [planContent, setPlanContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleComplete = useCallback(async (config: TrainingConfig) => {
    setScreen('plan')
    setPlanContent('')
    setLoading(true)
    setError(null)

    try {
      await generatePlan(config, (chunk) => {
        setPlanContent((prev) => prev + chunk)
      })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ein Fehler ist aufgetreten')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleReset = useCallback(() => {
    setScreen('wizard')
    setPlanContent('')
    setError(null)
  }, [])

  if (screen === 'plan') {
    return (
      <>
        {error && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-red-900/90 text-white text-sm px-6 py-3 text-center">
            {error}
            <button onClick={handleReset} className="ml-3 underline">
              Zurück
            </button>
          </div>
        )}
        <PlanView content={planContent} loading={loading} onReset={handleReset} />
      </>
    )
  }

  return <Wizard onComplete={handleComplete} />
}
