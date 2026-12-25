import { useEffect, useRef, useState } from 'react'
import { streamChat } from '../api/chat'
import type { Source } from '../api/types'

export interface Exchange {
  id: string
  question: string
  answer: string
  /** null tant que la recherche dans les documents n'est pas finie. */
  sources: Source[] | null
  status: 'streaming' | 'done' | 'stopped' | 'error'
  error?: string
}

export function useChat() {
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const controller = useRef<AbortController | null>(null)
  const streaming = exchanges.at(-1)?.status === 'streaming'

  useEffect(() => () => controller.current?.abort(), [])

  async function ask(question: string): Promise<void> {
    if (streaming) return
    const id = crypto.randomUUID()
    const abort = new AbortController()
    controller.current = abort

    const update = (change: (exchange: Exchange) => Partial<Exchange>) =>
      setExchanges((current) =>
        current.map((exchange) =>
          exchange.id === id ? { ...exchange, ...change(exchange) } : exchange,
        ),
      )

    setExchanges((current) => [
      ...current,
      { id, question, answer: '', sources: null, status: 'streaming' },
    ])

    try {
      let finished = false
      for await (const event of streamChat(question, abort.signal)) {
        if ('sources' in event) update(() => ({ sources: event.sources }))
        else if ('token' in event) update(({ answer }) => ({ answer: answer + event.token }))
        else if ('error' in event) {
          console.error('Erreur du back :', event.error)
          throw new Error("Le serveur n'a pas pu répondre. Vérifiez qu'Ollama est lancé.")
        } else finished = true
      }
      if (!finished) throw new Error('La réponse a été interrompue avant la fin.')
      update(() => ({ status: 'done' }))
    } catch (error) {
      if (abort.signal.aborted) update(() => ({ status: 'stopped' }))
      else {
        update(() => ({
          status: 'error',
          error: error instanceof Error ? error.message : 'La réponse a échoué.',
        }))
      }
    }
  }

  function clear() {
    controller.current?.abort()
    setExchanges([])
  }

  return { exchanges, streaming, ask, clear, stop: () => controller.current?.abort() }
}
