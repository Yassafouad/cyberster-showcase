import { useEffect, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { PAINTS, TRIMS, formatPrice } from './data/config'
import { PHOTOS } from './data/photos'
import { useSite } from './state/SiteContext'
import { Photo } from './components/Photo'
import { SiteHeader } from './components/SiteHeader'
import { SpecsDrawer } from './components/SpecsDrawer'
import { BookingModal } from './components/BookingModal'
import { Toast } from './components/Toast'

/** Fade sections in as they enter the viewport (skipped for reduced motion via CSS). */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

function Hero() {
  const { openBooking, openSpecs } = useSite()
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-media">
        <Photo id="hero-red" priority sizes="(min-width: 601px) 70vw, 100vw" position="78% 58%" />
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">The all-electric roadster</p>
        <h1 id="hero-title">Cyberster</h1>
        <p className="hero-lede">Two seats. Scissor doors. An electric soft top. Up to 510 PS.</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-light" onClick={openBooking}>
            Book a test drive
            <ArrowUpRight size={17} strokeWidth={1.6} />
          </button>
          <button type="button" className="btn btn-ghost" onClick={openSpecs}>
            View specifications
          </button>
        </div>
      </div>
      <dl className="hero-stats container">
        <div>
          <dt>Power, GT</dt>
          <dd>510<span>PS</span></dd>
        </div>
        <div>
          <dt>0–100 km/h, GT</dt>
          <dd>3.2<span>s</span></dd>
        </div>
        <div>
          <dt>WLTP range, Trophy</dt>
          <dd>507<span>km</span></dd>
        </div>
      </dl>
      <a className="scroll-cue" href="#design" aria-label="Scroll to design">
        <ChevronDown size={20} strokeWidth={1.4} />
      </a>
    </section>
  )
}

function Intro() {
  return (
    <section className="intro section-light" aria-label="Introduction">
      <div className="container intro-grid" data-reveal>
        <p className="eyebrow eyebrow-dark">An open-top icon, electrified</p>
        <p className="intro-statement">
          A long bonnet, a low windscreen and a cut-off Kamm tail. The Cyberster brings the classic two-seat roadster
          proportion into the electric age — and keeps the roof open.
        </p>
      </div>
      <figure className="intro-figure" data-reveal>
        <Photo id="profile-grey" sizes="100vw" position="50% 88%" />
      </figure>
    </section>
  )
}

function Design() {
  return (
    <section className="design" id="design" aria-labelledby="design-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Design</p>
          <h2 id="design-title">Made for an entrance.</h2>
        </header>
      </div>

      <div className="split container" data-reveal>
        <figure className="split-media">
          <Photo id="doors" sizes="(min-width: 900px) 60vw, 100vw" position="50% 55%" />
        </figure>
        <div className="split-copy">
          <h3>Electric scissor doors</h3>
          <p>
            Both doors rise upward on electric hinges, a detail usually reserved for supercars. Closed, the cut lines
            disappear into the sculpted flanks.
          </p>
          <h3>Fully electric fabric hood</h3>
          <p>
            A multi-layer fabric soft top folds away behind the seats at the press of a button, in black or red
            depending on body colour.
          </p>
        </div>
      </div>

      <div className="split split-reverse container" data-reveal>
        <figure className="split-media">
          <Photo id="rear-silver" sizes="(min-width: 900px) 60vw, 100vw" position="50% 60%" />
        </figure>
        <div className="split-copy">
          <h3>Arrow tail lights</h3>
          <p>
            A full-width LED signature runs across the Kamm tail, with arrow-shaped lamps at each corner and a diffuser
            below.
          </p>
          <h3>Adaptive LED headlights</h3>
          <p>Slim LED headlights with automatic high-beam control sit above a low, sculpted intake.</p>
        </div>
      </div>
    </section>
  )
}

function Performance() {
  const { trim, selectTrim } = useSite()
  const stats = [
    { label: 'Power', value: trim.powerPs, unit: 'PS', note: `${trim.powerKw} kW` },
    { label: 'Torque', value: trim.torqueNm, unit: 'Nm', note: trim.motors },
    { label: '0–100 km/h', value: trim.zeroTo100.toFixed(1), unit: 's', note: trim.drive },
    { label: 'WLTP range', value: trim.rangeKm, unit: 'km', note: 'Combined cycle' },
  ]
  return (
    <section className="performance" id="performance" aria-labelledby="performance-title">
      <div className="performance-media">
        <Photo id="show-grey" sizes="100vw" position="50% 100%" />
      </div>
      <div className="performance-shade" />
      <div className="container performance-inner" data-reveal>
        <header className="section-head">
          <p className="eyebrow">Performance</p>
          <h2 id="performance-title">Instant, silent, relentless.</h2>
        </header>

        <div className="segmented" role="group" aria-label="Choose model">
          {TRIMS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={trim.id === option.id}
              className={trim.id === option.id ? 'is-active' : ''}
              onClick={() => selectTrim(option.id)}
            >
              {option.badge}
            </button>
          ))}
        </div>

        <dl className="stat-grid" aria-live="polite">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                {stat.value}
                <span>{stat.unit}</span>
              </dd>
              <p>{stat.note}</p>
            </div>
          ))}
        </dl>
        <p className="fine-print">
          Manufacturer figures. Range depends on driving style, weather, load and equipment.
        </p>
      </div>
    </section>
  )
}

function Colours() {
  const { paint, selectPaint } = useSite()
  return (
    <section className="colours section-light" id="colours" aria-labelledby="colours-title">
      <div className="container">
        <header className="section-head section-head-row" data-reveal>
          <div>
            <p className="eyebrow eyebrow-dark">Colours</p>
            <h2 id="colours-title">Choose your colour.</h2>
          </div>
          <p className="section-sub">Every image below is a photograph of a real Cyberster, not a rendering.</p>
        </header>

        <div className="colour-stage" data-reveal>
          {PAINTS.map((option) => (
            <figure
              key={option.id}
              className={`colour-photo${option.id === paint.id ? ' is-active' : ''}`}
              aria-hidden={option.id !== paint.id}
            >
              <Photo id={option.photo} sizes="(min-width: 1200px) 1200px, 100vw" />
            </figure>
          ))}
        </div>

        <div className="colour-bar" data-reveal>
          <div className="colour-info">
            <h3>{paint.name}</h3>
            <p>
              {paint.finish} · {paint.price ? `+${formatPrice(paint.price)}` : 'No cost option'}
            </p>
            <p className="colour-desc">{paint.description}</p>
          </div>
          <div className="swatches" role="radiogroup" aria-label="Paint colour">
            {PAINTS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={option.id === paint.id}
                aria-label={option.name}
                className={`swatch${option.id === paint.id ? ' is-active' : ''}`}
                style={{ '--swatch': option.swatch } as CSSProperties}
                onClick={() => selectPaint(option.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Interior() {
  return (
    <section className="interior" id="interior" aria-labelledby="interior-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Interior</p>
          <h2 id="interior-title">A cockpit built around the driver.</h2>
          <p className="section-sub section-sub-dark">
            Wraparound digital displays, a flat-bottomed wheel and two deeply bolstered sports seats.
          </p>
        </header>
        <div className="mosaic" data-reveal>
          <figure className="mosaic-a">
            <Photo id="cockpit" sizes="(min-width: 900px) 66vw, 100vw" position="40% 50%" />
          </figure>
          <figure className="mosaic-b">
            <Photo id="steering" sizes="(min-width: 900px) 33vw, 100vw" />
          </figure>
          <figure className="mosaic-c">
            <Photo id="seats" sizes="(min-width: 900px) 33vw, 100vw" />
          </figure>
        </div>
      </div>
    </section>
  )
}

function Models() {
  const { trim, selectTrim, openBooking, openSpecs } = useSite()
  return (
    <section className="models section-light" id="models" aria-labelledby="models-title">
      <div className="container">
        <header className="section-head section-head-row" data-reveal>
          <div>
            <p className="eyebrow eyebrow-dark">Models</p>
            <h2 id="models-title">Two ways to drive it.</h2>
          </div>
          <button type="button" className="text-link" onClick={openSpecs}>
            Compare full specifications
            <ArrowRight size={16} strokeWidth={1.6} />
          </button>
        </header>

        <div className="model-grid" data-reveal>
          {TRIMS.map((option) => (
            <article key={option.id} className={`model-card${trim.id === option.id ? ' is-active' : ''}`}>
              <figure>
                <Photo
                  id={option.id === 'gt' ? 'paint-grey' : 'rear-red'}
                  sizes="(min-width: 900px) 50vw, 100vw"
                />
              </figure>
              <div className="model-body">
                <h3>{option.name}</h3>
                <p className="model-price">From {formatPrice(option.price)}</p>
                <p>{option.description}</p>
                <ul>
                  <li><strong>{option.powerPs} PS</strong> {option.drive.toLowerCase()}</li>
                  <li><strong>{option.zeroTo100.toFixed(1)} s</strong> 0–100 km/h</li>
                  <li><strong>{option.rangeKm} km</strong> WLTP range</li>
                  <li><strong>{option.wheels}</strong></li>
                </ul>
                <div className="model-actions">
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => {
                      if (trim.id !== option.id) selectTrim(option.id)
                      openBooking()
                    }}
                  >
                    Book a {option.badge} test drive
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="fine-print fine-print-dark">
          Indicative UK on-the-road prices. Prices, specification and availability vary by market and retailer.
        </p>
      </div>
    </section>
  )
}

function Closing() {
  const { openBooking } = useSite()
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-media">
        <Photo id="closing-grey" sizes="100vw" position="50% 60%" />
      </div>
      <div className="closing-shade" />
      <div className="container closing-inner" data-reveal>
        <h2 id="closing-title">Feel it for yourself.</h2>
        <p>Arrange a test drive and experience the Cyberster with the roof down.</p>
        <button type="button" className="btn btn-light" onClick={openBooking}>
          Book a test drive
          <ArrowUpRight size={17} strokeWidth={1.6} />
        </button>
      </div>
    </section>
  )
}

function Footer() {
  const photos = Object.values(PHOTOS)
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <span className="wordmark">CYBERSTER</span>
          <p>
            An independent showcase of the MG Cyberster. Not affiliated with, or endorsed by, MG Motor. Figures are
            published manufacturer data; verify them with an authorised retailer.
          </p>
        </div>
        <details className="credits">
          <summary>Photo credits &amp; licences</summary>
          <p>
            All photographs come from Wikimedia Commons and are used under their Creative Commons licences. They have
            been resized and cropped for this page; those adaptations are shared under the same licence.
          </p>
          <ul>
            {photos.map((photo) => (
              <li key={photo.id}>
                <a href={photo.page} target="_blank" rel="noreferrer">
                  {photo.title}
                </a>{' '}
                by {photo.author},{' '}
                <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                  {photo.license}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#design">
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <Design />
        <Performance />
        <Colours />
        <Interior />
        <Models />
        <Closing />
      </main>
      <Footer />
      <SpecsDrawer />
      <BookingModal />
      <Toast />
    </>
  )
}
