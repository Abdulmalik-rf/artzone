import { useI18n } from '../i18n.jsx'
import { useHref } from '../router.jsx'
import { usePageWaLink } from '../lib/usePageWaLink.js'
import { MAPS_URL, PHONE_HREF, WA_DISPLAY } from '../lib/wa.js'
import { CR_NUMBER, LEGAL_NAME, UNIFIED_NUMBER, VAT_NUMBER } from '../lib/business.js'
import { COMPANIES } from '../data/companies.js'
import { getService } from '../data/services.js'
import CompanyQuote from '../components/CompanyQuote.jsx'
import './Service.css'
import './Companies.css'

/* /companies/ — the B2B landing page. Reuses the service-page (sd-)
   layout; only what is new here has the co- prefix. */
export default function Companies() {
  const { t, lang } = useI18n()
  const href = useHref()
  const waHref = usePageWaLink()
  const c = COMPANIES[lang]
  const l = c.file.labels
  const num = (n) => (
    <span className="mono" dir="ltr">
      {n}
    </span>
  )

  return (
    <div className="sd co">
      {/* ---------- hero ---------- */}
      <section className="sd-hero">
        <div className="sd-dots halftone halftone--cyan" aria-hidden="true" />
        <div className="container">
          <nav className="sd-crumbs mono" aria-label={c.crumb}>
            <a href={href('/')}>{t.serviceUi.home}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.crumb}</span>
          </nav>
          <h1 className="sd-title" data-reveal>
            {c.h1}
          </h1>
          <p className="sd-lead" data-reveal style={{ transitionDelay: '60ms' }}>
            {c.summary}
          </p>
          <div className="sd-ctas" data-reveal style={{ transitionDelay: '120ms' }}>
            <a href="#company-quote" className="btn btn--ink">
              {c.ctaForm}
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
              {c.ctaWa}
            </a>
          </div>
          <dl className="co-stats" data-reveal style={{ transitionDelay: '180ms' }}>
            {c.stats.map(([value, text]) => (
              <div key={text} className="co-stat">
                <dt className="co-stat-label">{text}</dt>
                <dd className="co-stat-value mono" dir="ltr">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- what companies order ---------- */}
      <section className="sd-kit-band">
        <div className="container">
          <h2 className="sec-title sd-h2" data-reveal>
            {c.supply.title}
          </h2>
          <p className="sec-sub sd-band-sub" data-reveal>
            {c.supply.intro}
          </p>
          <ul className="sd-kit co-kit">
            {c.supply.items.map((item, i) => (
              <li key={item.slug} data-reveal style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <a href={href(`/services/${item.slug}/`)} className="sd-kit-link">
                  <span className="sd-kit-name">{getService(item.slug)[lang].name}</span>
                  <span className="sd-kit-text">{item.text}</span>
                  <span className="sd-rel-arrow mono" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- repeat supply ---------- */}
      <section className="sd-process-band">
        <div className="container">
          <h2 className="sec-title sd-h2" data-reveal>
            {c.steps.title}
          </h2>
          <ol className="sd-steps">
            {c.steps.items.map((step, i) => (
              <li key={step} className="sd-step" data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="sd-step-no mono">S{i + 1}</span>
                <span className="sd-step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- by sector ---------- */}
      <section className="sd-picker-band co-band">
        <div className="container">
          <h2 className="sec-title sd-h2" data-reveal>
            {c.sectors.title}
          </h2>
          <p className="sec-sub sd-band-sub" data-reveal>
            {c.sectors.intro}
          </p>
          <dl className="sd-picker" data-reveal>
            {c.sectors.items.map((item) => (
              <div key={item.use} className="sd-pick">
                <dt className="sd-pick-use">{item.use}</dt>
                <dd className="sd-pick-what">
                  {item.pick}
                  <a href={href(`/services/${item.slug}/`)} className="sd-pick-link">
                    {getService(item.slug)[lang].name}{' '}
                    <span aria-hidden="true" className="sd-pick-arrow">→</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CompanyQuote />

      {/* ---------- supplier details for procurement ---------- */}
      <section className="sd-picker-band co-band">
        <div className="container">
          <h2 className="sec-title sd-h2" data-reveal>
            {c.file.title}
          </h2>
          <p className="sec-sub sd-band-sub" data-reveal>
            {c.file.intro}
          </p>
          <dl className="sd-picker" data-reveal>
            {[
              [l.legal, <span key="v" lang="ar" dir="rtl">{LEGAL_NAME}</span>],
              [l.cr, num(CR_NUMBER)],
              [l.unified, num(UNIFIED_NUMBER)],
              [l.vat, num(VAT_NUMBER)],
              [
                l.address,
                <span key="v">
                  {t.contact.address}
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="sd-pick-link">
                    {t.contact.mapCta} <span aria-hidden="true" className="sd-pick-arrow">→</span>
                  </a>
                </span>,
              ],
              [l.hours, c.file.hours],
              [
                l.phone,
                <a key="v" href={PHONE_HREF} className="mono" dir="ltr">
                  {WA_DISPLAY}
                </a>,
              ],
            ].map(([label, value]) => (
              <div key={label} className="sd-pick">
                <dt className="sd-pick-use">{label}</dt>
                <dd className="sd-pick-what">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="sd-faq-band co-faq">
        <div className="container">
          <h2 className="sec-title sd-h2" data-reveal>
            {c.faqTitle}
          </h2>
          <div className="sd-faq" data-reveal>
            {c.faq.map((item, i) => (
              <details key={item.q} className="sd-q" open={i === 0}>
                <summary className="sd-q-summary">
                  <span className="sd-q-no mono">0{i + 1}</span>
                  <span className="sd-q-text">{item.q}</span>
                </summary>
                <p className="sd-q-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
