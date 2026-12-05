import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { findPaint, findTrim } from '../data/config'

interface SiteContextValue {
  trim: ReturnType<typeof findTrim>
  paint: ReturnType<typeof findPaint>
  totalPrice: number
  selectTrim: (id: string) => void
  selectPaint: (id: string) => void
  specsOpen: boolean
  bookingOpen: boolean
  openSpecs: () => void
  closeSpecs: () => void
  openBooking: () => void
  closeBooking: () => void
  notice: string | null
  dismissNotice: () => void
}

const SiteContext = createContext<SiteContextValue | null>(null)

export function SiteProvider({ children }: { children: ReactNode }) {
  const [trimId, setTrimId] = useState('trophy')
  const [paintId, setPaintId] = useState('diamond-red')
  const [specsOpen, setSpecsOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const timer = useRef<number | null>(null)

  const trim = useMemo(() => findTrim(trimId), [trimId])
  const paint = useMemo(() => findPaint(paintId), [paintId])

  const dismissNotice = useCallback(() => {
    setNotice(null)
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setNotice(null), 3200)
  }, [])

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const selectTrim = useCallback(
    (id: string) => {
      const next = findTrim(id)
      setTrimId(next.id)
      showNotice(`${next.name} selected`)
    },
    [showNotice],
  )

  const selectPaint = useCallback((id: string) => setPaintId(findPaint(id).id), [])

  // Lock page scroll while a dialog is open.
  useEffect(() => {
    const locked = specsOpen || bookingOpen
    document.documentElement.classList.toggle('is-locked', locked)
  }, [specsOpen, bookingOpen])

  const value: SiteContextValue = {
    trim,
    paint,
    totalPrice: trim.price + paint.price,
    selectTrim,
    selectPaint,
    specsOpen,
    bookingOpen,
    openSpecs: useCallback(() => {
      setBookingOpen(false)
      setSpecsOpen(true)
    }, []),
    closeSpecs: useCallback(() => setSpecsOpen(false), []),
    openBooking: useCallback(() => {
      setSpecsOpen(false)
      setBookingOpen(true)
    }, []),
    closeBooking: useCallback(() => setBookingOpen(false), []),
    notice,
    dismissNotice,
  }

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const context = useContext(SiteContext)
  if (!context) throw new Error('useSite must be used inside SiteProvider')
  return context
}
