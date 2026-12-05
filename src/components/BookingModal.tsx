import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, X } from 'lucide-react'
import { formatPrice } from '../data/config'
import { useSite } from '../state/SiteContext'
import { useModal } from '../hooks/useModal'
import { photoSrc } from '../data/photos'

const today = new Date().toISOString().slice(0, 10)

interface FormState {
  name: string
  email: string
  phone: string
  date: string
  contact: string
  consent: boolean
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  contact: 'Email',
  consent: false,
}

export function BookingModal() {
  const { bookingOpen, closeBooking, trim, paint, totalPrice } = useSite()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  useModal(bookingOpen, closeBooking)
  if (!bookingOpen) return null

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Partial<Record<keyof FormState, string>> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.consent) next.consent = 'Please confirm you understand this is a demo request.'
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }
    setSubmitted(true)
  }

  const close = () => {
    closeBooking()
    window.setTimeout(() => {
      setSubmitted(false)
      setErrors({})
    }, 300)
  }

  return (
    <div className="overlay overlay-centre" role="presentation" onClick={close}>
      <section
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="icon-btn booking-close" onClick={close} aria-label="Close booking form">
          <X size={19} strokeWidth={1.6} />
        </button>

        <div className="booking-aside">
          <div className="booking-aside-top">
            <img className="booking-photo" src={photoSrc(paint.photo)} alt="" />
            <span className="eyebrow">Test drive</span>
            <h2 id="booking-title">Meet the<br />Cyberster.</h2>
            <p>
              A two-seat electric roadster with a fully electric fabric hood. Request a demonstration test drive for the
              model and colour below.
            </p>
          </div>

          <div className="booking-build">
            <span className="booking-build-label">Your selection</span>
            <div className="booking-build-model">
              <strong>{trim.name}</strong>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="booking-build-rows">
              <div>
                <span className="booking-dot" style={{ background: paint.swatch }} />
                <span>Paint</span>
                <strong>{paint.name}</strong>
              </div>
              <div>
                <span className="booking-dot booking-dot-wheel" />
                <span>Wheels</span>
                <strong>{trim.wheels}</strong>
              </div>
            </div>
          </div>

          <div className="booking-aside-foot">
            <ShieldCheck size={15} strokeWidth={1.6} />
            <span>No data is sent by this demonstration.</span>
          </div>
        </div>

        <div className="booking-main">
          {submitted ? (
            <div className="booking-success">
              <span className="success-mark">
                <Check size={28} strokeWidth={1.6} />
              </span>
              <p className="eyebrow">Request captured</p>
              <h3>Thank you, {form.name.split(' ')[0]}.</h3>
              <p>
                The demonstration form has validated and captured this request locally. In a production environment,
                these details and your {trim.name} configuration would now be passed to an authorised MG retailer.
              </p>
              <div className="success-note">
                <span>No information has been transmitted or stored.</span>
              </div>
              <div className="booking-success-actions">
                <button type="button" className="btn btn-solid" onClick={close}>
                  Back to the site
                  <ArrowRight size={16} strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false)
                    setForm(emptyForm)
                  }}
                >
                  Make another request
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="booking-main-head">
                <p className="eyebrow">Test-drive request</p>
                <h3>Arrange your drive.</h3>
                <p>Tell us how to reach you. A retailer would confirm availability and timings.</p>
              </div>

              <form className="booking-form" onSubmit={onSubmit} noValidate>
                <div className="field-row">
                  <label className={`field${errors.name ? ' has-error' : ''}`}>
                    <span>Full name <em>*</em></span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      placeholder="Alex Morgan"
                      autoComplete="name"
                      autoFocus
                    />
                    {errors.name && <small>{errors.name}</small>}
                  </label>
                  <label className={`field${errors.email ? ' has-error' : ''}`}>
                    <span>Email <em>*</em></span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => update('email', event.target.value)}
                      placeholder="alex@example.com"
                      autoComplete="email"
                    />
                    {errors.email && <small>{errors.email}</small>}
                  </label>
                </div>

                <div className="field-row">
                  <label className="field">
                    <span>Phone <em className="field-optional">optional</em></span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(event) => update('phone', event.target.value)}
                      placeholder="+44 7700 900000"
                      autoComplete="tel"
                    />
                  </label>
                  <label className="field">
                    <span>Preferred date <em className="field-optional">optional</em></span>
                    <input
                      type="date"
                      value={form.date}
                      min={today}
                      onChange={(event) => update('date', event.target.value)}
                    />
                  </label>
                </div>

                <label className="field">
                  <span>Preferred contact</span>
                  <select value={form.contact} onChange={(event) => update('contact', event.target.value)}>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>Either</option>
                  </select>
                </label>

                <label className={`consent${errors.consent ? ' has-error' : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(event) => update('consent', event.target.checked)}
                  />
                  <span>
                    I understand this is an independent showcase demonstration and that no request will be sent to
                    MG or a retailer.
                  </span>
                </label>
                {errors.consent && <small className="consent-error">{errors.consent}</small>}

                <button type="submit" className="btn btn-solid booking-submit">
                  Submit demonstration request
                  <ArrowUpRight size={17} strokeWidth={1.7} />
                </button>
                <p className="booking-form-note">
                  Demonstration only. Your details stay in this browser tab and are discarded when it closes.
                </p>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
