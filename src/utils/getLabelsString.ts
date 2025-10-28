import type { StoredAccount } from '@/types'

export function getLabelsString(labels: StoredAccount['labels']): string {
  return labels.map((l) => l.text).join('; ')
}
