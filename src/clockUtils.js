import { format, getHours, getMinutes, getSeconds } from 'date-fns'

export function formatDateTime(date) {
  const pad = (n) => String(n).padStart(2, '0')
  const getOrdinal = (n) => {
    const suffixes = ['th', 'st', 'nd', 'rd']
    const value = n % 100
    return suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]
  }
  const hours = getHours(date)
  const minutes = getMinutes(date)
  const seconds = getSeconds(date)
  const day = parseInt(format(date, 'd'), 10)
  return {
    time12: format(date, 'hh:mm:ss aa'),
    time24: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    dateShort: format(date, 'EEEE'),
    dateLong: format(date, 'MMMM yyyy'),
    dayOrdinal: `${day}${getOrdinal(day)}`,
    monthShort: format(date, 'MMM').toUpperCase(),
    year: format(date, 'yyyy'),
    isoString: date.toISOString(),
    hours,
    minutes,
    seconds,
  }
}

const TIME_THEMES = [
  { period: 'midnight', range: [0, 4], label: 'MIDNIGHT', accent: '#6C63FF', bg: '#0A0A14', card: '#12121F', text: '#E8E6FF', sub: '#6C63FF', glow: 'rgba(108,99,255,0.35)' },
  { period: 'dawn', range: [4, 7], label: 'DAWN', accent: '#FF6B6B', bg: '#1A0A10', card: '#2A1018', text: '#FFE8E8', sub: '#FF6B6B', glow: 'rgba(255,107,107,0.35)' },
  { period: 'morning', range: [7, 12], label: 'MORNING', accent: '#FFD93D', bg: '#0F0F00', card: '#1A1A00', text: '#FFFDE8', sub: '#FFD93D', glow: 'rgba(255,217,61,0.35)' },
  { period: 'afternoon', range: [12, 17], label: 'AFTERNOON', accent: '#06D6A0', bg: '#001A12', card: '#002A1E', text: '#E8FFF8', sub: '#06D6A0', glow: 'rgba(6,214,160,0.35)' },
  { period: 'evening', range: [17, 21], label: 'EVENING', accent: '#FF9A3C', bg: '#140A00', card: '#201200', text: '#FFF3E8', sub: '#FF9A3C', glow: 'rgba(255,154,60,0.35)' },
  { period: 'night', range: [21, 24], label: 'NIGHT', accent: '#A78BFA', bg: '#06000F', card: '#100020', text: '#EDE8FF', sub: '#A78BFA', glow: 'rgba(167,139,250,0.35)' },
]

export function getThemeForHour(hour) {
  const theme = TIME_THEMES.find(({ range }) => hour >= range[0] && hour < range[1])
  return theme || TIME_THEMES[0]
}

export function getAllThemeLabels() {
  return TIME_THEMES.map((theme) => theme.label)
}

export function getNightThemes() {
  return TIME_THEMES.filter(({ range }) => range[1] <= 7 || range[0] >= 21)
}

export function calcProgress({ hours, minutes, seconds }) {
  return {
    hourPct: ((hours % 12) / 12) * 100,
    minutePct: (minutes / 60) * 100,
    secondPct: (seconds / 60) * 100,
    dayPct: (hours / 24) * 100,
  }
}

const FALLBACK_QUOTES = [
  { text: 'Time is the most valuable thing a person can spend.', author: 'Theophrastus' },
  { text: 'Lost time is never found again.', author: 'Benjamin Franklin' },
  { text: 'Time flies over us, but leaves its shadow behind.', author: 'Nathaniel Hawthorne' },
  { text: 'The two most powerful warriors are patience and time.', author: 'Leo Tolstoy' },
  { text: 'Time is what we want most, but what we use worst.', author: 'William Penn' },
]

export async function fetchDailyQuote() {
  try {
    const response = await fetch('https://api.quotable.io/random?tags=time|wisdom&maxLength=120')
    if (!response.ok) throw new Error('Network response not ok')
    const data = await response.json()
    return { text: data.content, author: data.author }
  } catch (error) {
    const randomIndex = Math.floor(Math.random() * FALLBACK_QUOTES.length)
    return FALLBACK_QUOTES[randomIndex]
  }
}

export function createClockTicker(onTick) {
  let intervalId = null
  function tick() {
    onTick(new Date())
  }
  return {
    start() {
      tick()
      intervalId = setInterval(tick, 1000)
    },
    stop() {
      if (intervalId !== null) {
        clearInterval(intervalId)
        intervalId = null
      }
    },
  }
}