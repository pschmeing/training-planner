import { useState } from 'react'
import { STEPS, type TrainingConfig, type StepKey } from '../types'

interface WizardProps {
  onComplete: (config: TrainingConfig) => void
}

const defaults: TrainingConfig = {
  split: '',
  frequency: 0,
  level: '',
  focus: '',
  equipment: '',
  setsPerExercise: '',
  exercisesPerMuscle: '',
}

export function Wizard({ onComplete }: WizardProps) {
  const [step, setStep] = useState(0)
  const [config, setConfig] = useState<TrainingConfig>(defaults)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const current = STEPS[step]
  const progress = ((step + 1) / STEPS.length) * 100

  function select(value: string) {
    const key = current.key as StepKey
    const updated = {
      ...config,
      [key]: key === 'frequency' ? parseInt(value) : value,
    }
    setConfig(updated)

    if (step < STEPS.length - 1) {
      setDirection('forward')
      setStep(step + 1)
    } else {
      onComplete(updated)
    }
  }

  function back() {
    if (step > 0) {
      setDirection('back')
      setStep(step - 1)
    }
  }

  const currentValue = String(config[current.key as keyof TrainingConfig] || '')

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Progress bar */}
      <div className="h-1 bg-surface w-full">
        <div
          className="h-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header */}
      <div className="px-6 pt-6 pb-2 flex items-center gap-3">
        {step > 0 && (
          <button
            onClick={back}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-gray-300 hover:bg-surface-light active:scale-95 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}
        <span className="text-sm text-gray-500 ml-auto">
          {step + 1} / {STEPS.length}
        </span>
      </div>

      {/* Step content */}
      <div
        key={step}
        className={`flex-1 flex flex-col px-6 pt-4 pb-8 ${
          direction === 'forward' ? 'animate-slide-in' : 'animate-slide-in-back'
        }`}
      >
        <h1 className="text-2xl font-bold text-white mb-1">{current.title}</h1>
        {'subtitle' in current && current.subtitle && (
          <p className="text-gray-400 text-sm mb-6">{current.subtitle}</p>
        )}
        {!('subtitle' in current) && <div className="mb-6" />}

        <div className="flex flex-col gap-3">
          {current.options.map((option) => (
            <button
              key={option}
              onClick={() => select(option)}
              className={`w-full text-left px-5 py-4 rounded-xl text-base font-medium transition-all active:scale-[0.98] ${
                currentValue === option
                  ? 'bg-accent/20 text-accent border border-accent/50'
                  : 'bg-surface text-gray-200 border border-transparent hover:bg-surface-light hover:border-gray-600'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
