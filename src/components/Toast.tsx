import { X } from 'lucide-react'
import { useSite } from '../state/SiteContext'

export function Toast() {
  const { notice, dismissNotice } = useSite()
  if (!notice) return null
  return (
    <div className="toast" role="status" aria-live="polite">
      <span>{notice}</span>
      <button type="button" onClick={dismissNotice} aria-label="Dismiss message">
        <X size={14} />
      </button>
    </div>
  )
}
