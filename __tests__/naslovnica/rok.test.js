import { expect, it } from 'vitest'
import { sljedeciRok } from '@/components/landing/rok'
import calendar from '@/content/termini/matura-2027.json'

it('bira prvi rok koji nije završio i nikad ne vraća prošli', () => {
  const [pocetak, kraj] = calendar.sessions.prvi.exams
  const prije = sljedeciRok(new Date('2026-12-26T12:00:00Z'))
  expect(prije.naziv).toBe('ljetni rok')
  expect(prije.godina).toBe(Number(pocetak.slice(0, 4)))
  expect(prije.dana).toBe((Date.parse(pocetak) - Date.parse('2026-12-26')) / 864e5)
  expect(sljedeciRok(new Date(`${kraj}T12:00:00Z`)).dana).toBe(0)
  expect(sljedeciRok(new Date('2027-07-01T12:00:00Z')).naziv).toBe('jesenski rok')
  expect(sljedeciRok(new Date('2028-01-01T12:00:00Z'))).toBeNull()
})
