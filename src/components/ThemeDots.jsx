function ThemeDots({ labels, active, accent, onSelect }) {
  return (
    <div className="theme-dots">
      {labels.map((label) => {
        const isActive = label === active

        const dotStyle = {
          background: isActive ? accent : 'rgba(255,255,255,0.15)',
          boxShadow: isActive ? `0 0 10px ${accent}` : 'none',
          transform: isActive ? 'scale(1.4)' : 'scale(1)',
        }

        return (
          <button
            key={label}
            className="theme-dot"
            style={dotStyle}
            title={label}
            onClick={() => onSelect(label)}
            aria-label={`Time period: ${label}`}
          />
        )
      })}
    </div>
  )
}

export default ThemeDots