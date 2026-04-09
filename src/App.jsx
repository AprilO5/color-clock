import { useState, useEffect } from 'react'
import {
  formatDateTime,
  getThemeForHour,
  getAllThemeLabels,
  calcProgress,
  fetchDailyQuote,
  createClockTicker,
} from './clockUtils'
import ProgressRing from './components/ProgressRing'
import QuoteDisplay from './components/QuoteDisplay'
import ThemeDots from './components/ThemeDots'

function App() {
  const [now, setNow] = useState(new Date())
  const [quote, setQuote] = useState(null)
  const [use24h, setUse24h] = useState(false)

  const timeData = formatDateTime(now)
  const { hours, minutes, seconds, time12, time24, dateShort, dayOrdinal, monthShort, year } = timeData

  const theme = getThemeForHour(hours)
  const { hourPct, minutePct, secondPct } = calcProgress(timeData)
  const allLabels = getAllThemeLabels()

  useEffect(() => {
    const applyCssVars = (themeObj) => {
      const root = document.documentElement
      Object.entries(themeObj).forEach(([key, val]) => {
        if (typeof val === 'string') root.style.setProperty(`--${key}`, val)
      })
    }
    applyCssVars(theme)
  }, [theme.period])

  useEffect(() => {
    const ticker = createClockTicker((date) => {
      setNow(date)
    })
    ticker.start()
    return () => ticker.stop()
  }, [])

  useEffect(() => {
    const loadQuote = async () => {
      const fetchedQuote = await fetchDailyQuote()
      setQuote(fetchedQuote)
    }
    loadQuote()
  }, [])

  const handleDotSelect = (label) => {
    console.log(`Period selected: ${label}`)
  }

  const handleFormatToggle = () => setUse24h((prev) => !prev)
  const displayTime = use24h ? time24 : time12
  const ampm = hours >= 12 ? 'PM' : 'AM'

  return (
    <div className="clock-root">
      <div className="bg-glow" />
      <div className="top-bar">
        <span className="period-label">{theme.label}</span>
        <ThemeDots labels={allLabels} active={theme.label} accent={theme.accent} onSelect={handleDotSelect} />
      </div>
      <div className="time-block">
        <div className="time-block-inner">
          <p className="time-display">{use24h ? displayTime : displayTime.slice(0, -3)}</p>
          {!use24h && <span className="time-ampm">{ampm}</span>}
        </div>
        <button className="format-toggle" onClick={handleFormatToggle}>
          {use24h ? '12H' : '24H'}
        </button>
      </div>
      <div className="date-block">
        <span className="date-day">{dateShort}</span>
        <span className="date-sep">·</span>
        <span className="date-num">{dayOrdinal}</span>
        <span className="date-month">{monthShort}</span>
        <span className="date-year">{year}</span>
      </div>
      <div className="rings-row">
        <ProgressRing pct={hourPct} color={theme.accent} label={String(hours % 12 || 12).padStart(2, '0')} sublabel="HRS" />
        <ProgressRing pct={minutePct} color={theme.accent} label={String(minutes).padStart(2, '0')} sublabel="MIN" />
        <ProgressRing pct={secondPct} color={theme.accent} label={String(seconds).padStart(2, '0')} sublabel="SEC" />
      </div>
      <QuoteDisplay quote={quote} accentColor={theme.accent} />
    </div>
  )
}

export default App