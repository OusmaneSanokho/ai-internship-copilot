'use client'

import { useState } from 'react'

/** A random id per browser tab, used to group analyses in the database. */
export function useSessionId() {
  const [id] = useState(() => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now())))
  return id
}
