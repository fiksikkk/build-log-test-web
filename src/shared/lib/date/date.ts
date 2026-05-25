import { format, parseISO } from 'date-fns'

const displayDateFormat = 'dd.MM.yyyy'

export function extractCalendarDate(isoDateTime: string) {
  return isoDateTime.slice(0, 10)
}

export function formatWorkDateForDisplay(value: string) {
  const dateValue = value.length > 10 ? extractCalendarDate(value) : value

  return format(parseISO(dateValue), displayDateFormat)
}

export function buildWorkDateApiValue(value: string) {
  return `${value}T00:00:00.000Z`
}
