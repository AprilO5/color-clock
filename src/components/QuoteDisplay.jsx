function QuoteDisplay({ quote, accentColor }) {
  if (!quote) {
    return (
      <div className="quote-container">
        <p className="quote-loading">Loading quote…</p>
      </div>
    )
  }

  const { text, author } = quote

  return (
    <div className="quote-container">
      <span className="quote-mark" style={{ color: accentColor }}>"</span>
      <p className="quote-text">{text}</p>
      <p className="quote-author" style={{ color: accentColor }}>— {author}</p>
    </div>
  )
}

export default QuoteDisplay