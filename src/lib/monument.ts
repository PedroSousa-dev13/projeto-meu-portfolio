/**
 * Larguras de avanço (em) da Archivo a peso 900 e largura 62%, medidas no browser.
 * Permitem dimensionar os títulos monumentais em CSS puro, sem esperar por JS.
 */
const ADVANCE: Record<string, number> = {
  '0': 0.444, '1': 0.371, '2': 0.427, '3': 0.44, '4': 0.435, '5': 0.437, '6': 0.445, '7': 0.396, '8': 0.432, '9': 0.445,
  A: 0.53, B: 0.498, C: 0.513, D: 0.509, E: 0.462, F: 0.402, G: 0.543, H: 0.513, I: 0.263, J: 0.453, K: 0.51, L: 0.432,
  M: 0.705, N: 0.518, O: 0.554, P: 0.485, Q: 0.554, R: 0.509, S: 0.469, T: 0.475, U: 0.503, V: 0.49, W: 0.729, X: 0.5,
  Y: 0.481, Z: 0.475, '?': 0.424, '!': 0.266, "'": 0.213, '’': 0.204, '.': 0.222, ',': 0.222, '-': 0.24, '&': 0.566,
}

const FALLBACK = 0.5

/** Largura de uma palavra em maiúsculas, em em. */
export function advance(word: string): number {
  let total = 0
  for (const ch of word.toUpperCase()) {
    const base = ch.normalize('NFD')[0] ?? ch
    total += ADVANCE[base] ?? FALLBACK
  }
  return Number(total.toFixed(3))
}
