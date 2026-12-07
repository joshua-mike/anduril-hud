export type Gauge = { percent: number; resetsAt?: string }

/** The last Fable reading, shared by every session through a file. */
export type FableReading = { percent: number; resetsAt?: string; fetchedAt: number }

/** The last graph memory action, read from a file that the graph memory scripts overwrite. */
export type MemoryAction = { text: string; when: string; at: number }

export type Telemetry = {
  contextTokens?: number
  contextWindow: number
  contextPercent?: number
  fiveHour?: Gauge
  weekly?: Gauge
  fable?: Gauge
}

declare module 'claude-code' {
  interface PluginState {
    'anduril-hud': {
      telemetry: Telemetry | null
      now: number
      fable: FableReading | null
      memory: MemoryAction | null
    }
  }
}
