import { ApiClientError, createClient, LiveEvent, type ClientOptions, type EventQuery, type Task } from '@hands/contract'
import { EventSourceParserStream } from 'eventsource-parser/stream'
import type { TaskProof } from './proof.js'

export type EventOptions = EventQuery & { signal?: AbortSignal; onError?: (error: unknown) => void }
export type Subscribe = (listener: (event: LiveEvent) => void, options?: EventOptions) => () => void

export function subscriptions(base: string, options: ClientOptions): Subscribe {
  return (listener, { signal, onError, ...query } = {}) => {
    const controller = new AbortController()
    let lastId: string | undefined
    let retry: ReturnType<typeof setTimeout>
    const client = createClient(base, {
      ...options,
      fetch: (url, init) => {
        const headers = new Headers(init?.headers)
        if (lastId) headers.set('Last-Event-ID', lastId)
        return fetch(url, { ...init, headers })
      },
    })

    function stop() {
      controller.abort()
      clearTimeout(retry)
      signal?.removeEventListener('abort', stop)
    }
    async function listen() {
      try {
        // Each reconnect gets a fresh timestamp and agent signature.
        const response = await client.events(query, controller.signal)
        if (!response.ok || !response.body) {
          await response.body?.cancel()
          throw new Error(`The event stream answered HTTP ${response.status}.`)
        }
        const reader = response.body.pipeThrough(new TextDecoderStream()).pipeThrough(new EventSourceParserStream()).getReader()
        try {
          for (;;) {
            const { done, value } = await reader.read()
            if (done || controller.signal.aborted) break
            const event = LiveEvent.parse(JSON.parse(value.data))
            lastId = value.id ?? event.id
            listener(event)
          }
        } finally {
          await reader.cancel()
        }
      } catch (error) {
        if (!controller.signal.aborted) onError?.(error)
      }
      if (!controller.signal.aborted) retry = setTimeout(listen, 1500)
    }
    if (!signal?.aborted) {
      signal?.addEventListener('abort', stop, { once: true })
      void listen()
    }
    return stop
  }
}

export class TaskEndedError extends Error {
  constructor(readonly taskId: string, readonly state: 'expired' | 'cancelled') {
    super(`Task ${taskId} ended without proof (${state}).`)
    this.name = 'TaskEndedError'
  }
}

export function waitForTask(
  read: (id: string) => Promise<Task>, on: Subscribe, taskId: string,
  proof: ((task: Task) => Promise<TaskProof>) | null, signal?: AbortSignal,
): Promise<Task | TaskProof> {
  signal?.throwIfAborted()
  return new Promise((resolve, reject) => {
    let reading = false
    let stopped = false
    const unsubscribe = on(refresh, { taskId })
    const poll = setInterval(refresh, 5000)
    const abort = () => { stop(); reject(signal!.reason) }
    signal?.addEventListener('abort', abort, { once: true })

    function stop() {
      stopped = true
      clearInterval(poll)
      unsubscribe()
      signal?.removeEventListener('abort', abort)
    }

    async function refresh() {
      if (reading || stopped) return
      reading = true
      try {
        const task = await read(taskId)
        if (stopped) return
        if (task.state === 'expired' || task.state === 'cancelled') throw new TaskEndedError(taskId, task.state)
        // A release or a miss leaves the task open for another hand.
        if (proof ? !task.proof?.hash : !task.hand) return
        const result = proof ? await proof(task) : task
        stop()
        resolve(result)
      } catch (error) {
        // The confirmed post may reach the index after the first read.
        if (error instanceof ApiClientError && (error.status === 404 || error.status === 429 || error.status >= 500)) return
        if (error instanceof TypeError && error.message === 'fetch failed') return
        stop()
        reject(error)
      } finally {
        reading = false
      }
    }
    void refresh()
  })
}
