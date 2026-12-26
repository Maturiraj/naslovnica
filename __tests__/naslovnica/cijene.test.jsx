// @vitest-environment happy-dom
import React from 'react'
import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import Cijene from '@/components/landing/Cijene'
import { getPrice } from '@/lib/billing/plans'

afterEach(cleanup)

it('prikazuje cijene iz zajedničkog izvora i nema stare planove', () => {
  const text = render(<Cijene />).container.textContent
  expect(text).toContain(`${getPrice('starter').perMonth}€`)
  expect(text).toContain(`${getPrice('pro').perMonth}€`)
  expect(text).not.toMatch(/Za jedan predmet|3 predmeta po izboru|AI objašnjenja/)
})
