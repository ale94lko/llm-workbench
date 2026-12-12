// Copyright (c) 2026 llm-workbench contributors
// SPDX-License-Identifier: MIT

import { describe, expect, it } from 'vitest'
import { formatDateTime } from '../app/lib/formatDate'

describe('formatDateTime', () => {
  it('formats with fixed locale', () => {
    // Derive expectations from the local calendar so the assertion is
    // timezone-independent: the function renders local time, and CI (UTC)
    // and dev machines (any offset) must both pass.
    const date = new Date('2026-08-26T02:22:07.000Z')
    const month = date.toLocaleString('en-US', { month: 'short' })
    const day = date.getDate()
    const hour = String(date.getHours()).padStart(2, '0')
    const minute = String(date.getMinutes()).padStart(2, '0')
    const formatted = formatDateTime(date.toISOString())
    expect(formatted).toBe(`${month} ${day}, ${hour}:${minute}`)
  })

  it('returns input when date is invalid', () => {
    expect(formatDateTime('not-a-date')).toBe('not-a-date')
  })
})
