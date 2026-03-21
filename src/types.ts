export interface TrainingConfig {
  split: string
  frequency: number
  level: string
  focus: string
  equipment: string
  setsPerExercise: string
  exercisesPerMuscle: string
}

export const STEPS = [
  {
    key: 'split' as const,
    title: 'Training Split',
    options: ['Full Body', 'Upper/Lower', 'Push/Pull/Legs', 'Bro Split 4-day', '5-day PPL+Arms'],
  },
  {
    key: 'frequency' as const,
    title: 'Trainingsfrequenz',
    subtitle: 'Wie viele Tage pro Woche?',
    options: ['2', '3', '4', '5', '6'],
  },
  {
    key: 'level' as const,
    title: 'Erfahrungslevel',
    options: ['Anfänger', 'Fortgeschritten', 'Profi'],
  },
  {
    key: 'focus' as const,
    title: 'Trainingsfokus',
    options: ['Kraft', 'Hypertrophie', 'Ausdauer', 'Mixed'],
  },
  {
    key: 'equipment' as const,
    title: 'Ausrüstung',
    options: ['Fitnessstudio', 'Hanteln zuhause', 'Körpergewicht'],
  },
  {
    key: 'setsPerExercise' as const,
    title: 'Sätze pro Übung',
    options: ['2-3', '3-4', '4-5'],
  },
  {
    key: 'exercisesPerMuscle' as const,
    title: 'Übungen pro Muskelgruppe',
    options: ['2-3', '3-4', '4-5'],
  },
] as const

export type StepKey = (typeof STEPS)[number]['key']
