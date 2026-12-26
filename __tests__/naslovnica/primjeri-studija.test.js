import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('naslovnica ne šalje puni popis fakulteta u preglednik', () => {
  const source = readFileSync('components/landing/PredmetiPrijemni.jsx', 'utf8')
  expect(source).not.toMatch(/from ["']@\/lib\/data\/fakulteti["']/)
})
