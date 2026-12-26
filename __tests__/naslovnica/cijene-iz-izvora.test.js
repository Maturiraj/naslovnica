import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

// Cijene planova žive samo u lib/billing/plans.js (modul pretplate).
it.each([
  'components/landing/Cijene.jsx',
  'components/landing/CTA.jsx',
  'components/landing/Compare.jsx',
  'components/landing/Funkcije.jsx',
  'components/landing/RoditeljiUrgency.jsx',
  'lib/data/compare.js',
])('%s nema ručno upisane cijene plana', file => {
  const source = readFileSync(file, 'utf8')
  expect(source).not.toMatch(/\b(?:6|9|19),99|119,88|\d ?€ ?\/ ?mj/)
})
