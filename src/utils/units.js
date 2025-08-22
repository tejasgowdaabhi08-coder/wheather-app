export const toDisplayTemp = (t, units) => `${Math.round(t)}°${units === 'metric' ? 'C' : 'F'}`
export const cToF = (c) => (c * 9) / 5 + 32
export const fToC = (f) => ((f - 32) * 5) / 9
export const normalizeToC = (temp, units) => (units === 'metric' ? temp : fToC(temp))
