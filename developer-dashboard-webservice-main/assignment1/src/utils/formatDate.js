export function formatDate(dateValue, locale = 'en') {
  if (!dateValue) {
    return 'Unknown date'
  }

  const date = new Date(dateValue)

  if (isNaN(date.getTime())) {
    return 'Unknown date'
  }

  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}