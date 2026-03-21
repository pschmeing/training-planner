import { useEffect, useRef } from 'react'

interface PlanViewProps {
  content: string
  loading: boolean
  onReset: () => void
}

function parseMarkdown(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h3 class="text-accent font-semibold text-base mt-5 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<div class="mt-8 mb-3"><h2 class="text-xl font-bold text-white flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-accent inline-block"></span>$1</h2></div>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold text-white mb-4">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^\|(.+)\|$/gm, (match) => {
      const cells = match.split('|').filter(Boolean).map(c => c.trim())
      if (cells.every(c => /^[-:]+$/.test(c))) return ''
      const tag = cells.length > 0 ? 'td' : 'td'
      return '<tr>' + cells.map(c => `<${tag} class="px-3 py-2 border-b border-surface-light text-sm">${c}</${tag}>`).join('') + '</tr>'
    })
    .replace(/^- (.+)$/gm, '<li class="flex items-start gap-2 text-sm text-gray-300 mb-1"><span class="text-accent mt-1.5 text-[8px]">●</span><span>$1</span></li>')
    .replace(/\n{2,}/g, '<div class="h-3"></div>')
    .replace(/\n/g, '')
}

export function PlanView({ content, loading, onReset }: PlanViewProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (loading) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [content, loading])

  return (
    <div className="min-h-dvh flex flex-col bg-bg">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-bg/80 backdrop-blur-lg border-b border-surface px-6 py-4">
        <h1 className="text-lg font-bold text-white">Dein Trainingsplan</h1>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-4">
        <div
          className="text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
        />

        {loading && (
          <div className="flex items-center gap-2 mt-4 text-accent">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:300ms]" />
            </div>
            <span className="text-sm">Plan wird erstellt...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Reset button */}
      {!loading && content && (
        <div className="sticky bottom-0 p-6 bg-gradient-to-t from-bg via-bg to-transparent pt-12">
          <button
            onClick={onReset}
            className="w-full py-4 rounded-xl bg-accent text-bg font-bold text-base active:scale-[0.98] transition-transform"
          >
            Neuen Plan erstellen
          </button>
        </div>
      )}
    </div>
  )
}
