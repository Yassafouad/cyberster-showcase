import { ArrowUpRight, X } from 'lucide-react'
import { SPEC_GROUPS, TRIMS, formatPrice } from '../data/config'
import { useSite } from '../state/SiteContext'
import { useModal } from '../hooks/useModal'

export function SpecsDrawer() {
  const { specsOpen, closeSpecs, selectTrim, trim, openBooking } = useSite()
  const trimId = trim.id
  useModal(specsOpen, closeSpecs)
  if (!specsOpen) return null

  return (
    <div className="overlay overlay-right" role="presentation" onClick={closeSpecs}>
      <section
        className="specs-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Cyberster technical specification"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="drawer-head">
          <div className="drawer-brand">
            <div>
              <p className="eyebrow eyebrow-small">Cyberster · Technical file</p>
              <h2>The roadster, in detail.</h2>
            </div>
          </div>
          <button type="button" className="icon-btn drawer-close" onClick={closeSpecs} aria-label="Close specification">
            <X size={20} strokeWidth={1.6} />
          </button>
        </header>

        <div className="spec-summary">
          <div className="spec-hero-figure">
            <span>510</span>
            <em>PS · GT</em>
          </div>
          <div className="spec-hero-figure">
            <span>3.2</span>
            <em>seconds · 0–100</em>
          </div>
          <div className="spec-hero-figure">
            <span>443</span>
            <em>km · WLTP combined</em>
          </div>
          <div className="spec-summary-copy">
            <p>
              A two-seat, all-electric roadster with electric scissor doors and a fully electric fabric hood. Built to
              deliver open-air theatre without a combustion engine.
            </p>
          </div>
        </div>

        <div className="spec-trim-switch" role="group" aria-label="Compare trim">
          {TRIMS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={trimId === option.id ? 'is-active' : ''}
              onClick={() => selectTrim(option.id)}
              aria-pressed={trimId === option.id}
            >
              <span>{option.name}</span>
              <em>{formatPrice(option.price)}</em>
            </button>
          ))}
        </div>

        <div className="specs-scroll">
          <div className="specs-grid">
            {SPEC_GROUPS.map((group) => (
              <section className="spec-group" key={group.title}>
                <div className="spec-group-head">
                  <h3>{group.title}</h3>
                  <span>{group.rows.length} figures</span>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th scope="col" className="spec-label">Metric</th>
                      <th scope="col" className={trimId === 'trophy' ? 'is-active' : ''}>Trophy</th>
                      <th scope="col" className={trimId === 'gt' ? 'is-active' : ''}>GT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map(([label, trophy, gt]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        <td className={trimId === 'trophy' ? 'is-active' : ''}>{trophy}</td>
                        <td className={trimId === 'gt' ? 'is-active' : ''}>{gt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </div>

          <div className="spec-notes">
            <div>
              <h4>Model</h4>
              <p>{trim.name} · {trim.drive} · {trim.powerKw} kW / {trim.powerPs} PS</p>
            </div>
            <div>
              <h4>Battery</h4>
              <p>77 kWh nominal, 74.4 kWh usable. 144 kW maximum DC charging; 38 minutes 10–80%.</p>
            </div>
            <div>
              <h4>Practicality</h4>
              <p>249 litres of boot space, 4,535 mm long, 1,913 mm wide and 1,329 mm high.</p>
            </div>
          </div>

          <p className="spec-footnote">
            Manufacturer WLTP and performance data for the MG Cyberster Trophy and GT. Range and consumption depend on
            driving style, weather and load. This independent showcase is not an official MG site; verify all figures with an
            authorised retailer.
          </p>
        </div>

        <footer className="drawer-foot">
          <div>
            <span>Configured model</span>
            <strong>{trim.name}</strong>
          </div>
          <button type="button" className="btn btn-solid" onClick={openBooking}>
            Book a test drive
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </button>
        </footer>
      </section>
    </div>
  )
}
