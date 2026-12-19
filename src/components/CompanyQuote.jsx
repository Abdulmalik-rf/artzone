import { useState } from 'react'
import { useI18n } from '../i18n.jsx'
import { waLink } from '../lib/wa.js'
import { track } from '../lib/track.js'
import { COMPANIES } from '../data/companies.js'
import './QuoteBuilder.css'

/* Company request form (/companies/#company-quote). Same look and same
   "opens in WhatsApp" behaviour as QuoteBuilder, with the fields a B2B
   quote needs. Analytics gets the choices only, never the typed text. */
export default function CompanyQuote() {
  const { lang } = useI18n()
  const f = COMPANIES[lang].form

  /* choices are stored as indexes so they survive a language toggle */
  const [company, setCompany] = useState('')
  const [sector, setSector] = useState(-1)
  const [needs, setNeeds] = useState([])
  const [type, setType] = useState(-1)
  const [volume, setVolume] = useState('')
  const [city, setCity] = useState('')
  const [notes, setNotes] = useState('')

  const toggleNeed = (i) =>
    setNeeds((cur) => (cur.includes(i) ? cur.filter((n) => n !== i) : [...cur, i].sort((a, b) => a - b)))

  const needsText = needs.map((i) => f.needsOptions[i]).join(f.msg.sep)
  const rows = [
    [f.msg.company, company.trim()],
    [f.msg.sector, f.sectors[sector] || ''],
    [f.msg.needs, needsText],
    [f.msg.type, f.types[type] || ''],
    [f.msg.volume, volume.trim()],
    [f.msg.city, city.trim()],
    [f.msg.notes, notes.trim()],
  ]

  const onSubmit = (e) => {
    e.preventDefault()
    const lines = [f.msg.greeting, ...rows.filter(([, v]) => v).map(([label, v]) => `${label}: ${v}`)]
    // English labels in both languages, so GA4 groups them together
    const en = COMPANIES.en.form
    track('quote_submit', {
      form: 'company',
      product: needs.map((i) => en.needsOptions[i]).join(', '),
      timeline: en.types[type] || '',
      sector: en.sectors[sector] || '',
    })
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const label = (no, text, props) => (
    <label className="qb-label mono" {...props}>
      <i className="qb-label-idx">{no}</i>
      {text}
    </label>
  )

  return (
    <section id="company-quote" className="qb">
      <div className="qb-decor halftone halftone--magenta" aria-hidden="true" />
      <div className="container">
        <h2 className="sec-title" data-reveal>
          {f.title}
        </h2>
        <p className="sec-sub" data-reveal>
          {f.sub}
        </p>

        <div className="qb-grid">
          <form className="qb-form cropmarks" data-reveal onSubmit={onSubmit}>
            <div className="qb-row2">
              <div className="qb-field">
                {label('01', f.company, { htmlFor: 'cq-company' })}
                <input
                  id="cq-company"
                  className="qb-control"
                  type="text"
                  autoComplete="organization"
                  required
                  value={company}
                  placeholder={f.companyPh}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div className="qb-field">
                {label('02', f.sector, { htmlFor: 'cq-sector' })}
                <div className="qb-select-wrap">
                  <select
                    id="cq-sector"
                    className="qb-control qb-select"
                    value={sector}
                    onChange={(e) => setSector(Number(e.target.value))}
                  >
                    <option value={-1}>{f.empty}</option>
                    {f.sectors.map((s, i) => (
                      <option key={s} value={i}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="qb-field">
              <span className="qb-label mono" id="cq-needs">
                <i className="qb-label-idx">03</i>
                {f.needs}
              </span>
              <div className="qb-seg" role="group" aria-labelledby="cq-needs">
                {f.needsOptions.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={needs.includes(i)}
                    className={`qb-pill ${needs.includes(i) ? 'is-on' : ''}`}
                    onClick={() => toggleNeed(i)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="qb-field">
              <span className="qb-label mono" id="cq-type">
                <i className="qb-label-idx">04</i>
                {f.type}
              </span>
              <div className="qb-seg" role="group" aria-labelledby="cq-type">
                {f.types.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={type === i}
                    className={`qb-pill ${type === i ? 'is-on' : ''}`}
                    onClick={() => setType(type === i ? -1 : i)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="qb-row2">
              <div className="qb-field">
                {label('05', f.volume, { htmlFor: 'cq-volume' })}
                <input
                  id="cq-volume"
                  className="qb-control"
                  type="text"
                  value={volume}
                  placeholder={f.volumePh}
                  onChange={(e) => setVolume(e.target.value)}
                />
              </div>
              <div className="qb-field">
                {label('06', f.city, { htmlFor: 'cq-city' })}
                <input
                  id="cq-city"
                  className="qb-control"
                  type="text"
                  value={city}
                  placeholder={f.cityPh}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
            </div>

            <div className="qb-field">
              {label('07', f.notes, { htmlFor: 'cq-notes' })}
              <textarea
                id="cq-notes"
                className="qb-control qb-textarea"
                rows={3}
                value={notes}
                placeholder={f.notesPh}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn--wa qb-submit">
              {f.submit}
            </button>
            <p className="qb-hint">{f.hint}</p>
          </form>

          <aside className="qb-ticket-wrap" data-reveal>
            <div className="qb-ticket cropmarks">
              <div className="cmyk-bar qb-ticket-bar" aria-hidden="true">
                <i /><i /><i /><i />
              </div>
              <div className="qb-ticket-head">
                <span className="qb-ticket-heading mono">{f.preview}</span>
                <span className="qb-ticket-no mono">{f.code}</span>
              </div>
              <dl className="qb-ticket-rows">
                {rows.map(([name, value]) => (
                  <div key={name} className={`qb-ticket-row ${value ? 'is-filled' : ''}`}>
                    <dt className="qb-ticket-label mono">
                      <i className="qb-ticket-dot" aria-hidden="true" />
                      {name}
                    </dt>
                    <dd className="qb-ticket-value">{value || f.empty}</dd>
                  </div>
                ))}
              </dl>
              <div className="qb-ticket-foot">
                <span className="qb-ticket-meter" aria-hidden="true">
                  {rows.map(([name, value]) => (
                    <i key={name} className={value ? 'is-on' : ''} />
                  ))}
                </span>
                <span className="qb-barcode" aria-hidden="true" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
