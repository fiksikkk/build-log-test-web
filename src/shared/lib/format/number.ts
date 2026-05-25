export function normalizeVolume(value: string) {
  return value.replace(',', '.').trim()
}
