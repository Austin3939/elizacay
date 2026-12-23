import { useEffect, useState } from 'react'
import { getMarkets, isConfigured } from '../lib/shopify'
import Seo from '../components/Seo'

const dateValue = value => value ? new Date(`${value.slice(0, 10)}T12:00:00`) : null

function formatDate(start, end) {
  const first = dateValue(start)
  const last = dateValue(end)
  if (!first || Number.isNaN(first.getTime())) return ''
  const format = date => new Intl.DateTimeFormat('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  }).format(date)
  return last && !Number.isNaN(last.getTime()) && last > first
    ? `${format(first)} – ${format(last)}`
    : format(first)
}

export default function Markets() {
  const [markets, setMarkets] = useState([])
  const [loading, setLoading] = useState(isConfigured)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!isConfigured) return
    getMarkets()
      .then(entries => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        setMarkets(entries
          .filter(entry => {
            const end = dateValue(entry.end_date || entry.start_date)
            return end && !Number.isNaN(end.getTime()) && end >= today
          })
          .sort((a, b) => a.start_date.localeCompare(b.start_date)))
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Seo title="Markets" description="Find eliza cay at upcoming markets and events." path="/markets" />
      <div className="page-header-olive">
        <div className="container">
          <span className="tag tag-light">In Person</span>
          <h1>Markets</h1>
          <p>Come say hello, see the work in person, and find something lovely to take home.</p>
        </div>
      </div>
      <section className="container markets-section" aria-live="polite">
        {loading ? <p>Loading upcoming markets…</p>
          : error ? <p>Market dates are unavailable right now. Please check back soon.</p>
          : markets.length === 0 ? <p>No upcoming markets are listed right now. Check back soon for new dates.</p>
          : <div className="markets-list">
              {markets.map(market => (
                <article className="market-card" key={market.id}>
                  <p className="market-date">{formatDate(market.start_date, market.end_date)}</p>
                  <h2>{market.title}</h2>
                  {market.venue && <p className="market-venue">{market.venue}</p>}
                  {market.location && <p>{market.location}</p>}
                  {market.hours && <p>{market.hours}</p>}
                  {market.details && <p className="market-details">{market.details}</p>}
                  {market.link?.startsWith('https://') && (
                    <a href={market.link} target="_blank" rel="noopener noreferrer">Event details ↗</a>
                  )}
                </article>
              ))}
            </div>}
      </section>
    </>
  )
}
