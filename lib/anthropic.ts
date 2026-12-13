import Anthropic from '@anthropic-ai/sdk'

// One place to change the model used by every route.
export const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5'
export const MODEL_LABEL = process.env.NEXT_PUBLIC_MODEL_LABEL || 'Claude'

let anthropic: Anthropic | null = null
export function getAnthropic(): Anthropic {
  if (!anthropic) anthropic = new Anthropic()
  return anthropic
}
