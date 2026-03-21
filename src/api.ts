import type { TrainingConfig } from './types'

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

const SYSTEM_PROMPT =
  'Du bist ein erfahrener Personal Trainer. Erstelle einen detaillierten, strukturierten Trainingsplan basierend auf den Angaben. Formatiere den Plan klar mit Trainingstagen, Übungen, Sätzen, Wiederholungen und kurzen Ausführungshinweisen. Antworte immer auf Deutsch.'

export async function generatePlan(
  config: TrainingConfig,
  onChunk: (text: string) => void,
): Promise<void> {
  const userMessage = `Erstelle einen Trainingsplan mit folgenden Vorgaben:
- Split: ${config.split}
- Trainingstage pro Woche: ${config.frequency}
- Erfahrungslevel: ${config.level}
- Trainingsfokus: ${config.focus}
- Ausrüstung: ${config.equipment}
- Sätze pro Übung: ${config.setsPerExercise}
- Übungen pro Muskelgruppe: ${config.exercisesPerMuscle}

Formatiere den Plan mit Markdown: Verwende ## für Trainingstage, ### für Muskelgruppen, und Tabellen oder Listen für Übungen mit Sätzen x Wiederholungen.`

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
      stream: true,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`API error ${response.status}: ${err}`)
  }

  const reader = response.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() || ''

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6)
        if (data === '[DONE]') return
        try {
          const parsed = JSON.parse(data)
          if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
            onChunk(parsed.delta.text)
          }
        } catch {
          // skip non-JSON lines
        }
      }
    }
  }
}
