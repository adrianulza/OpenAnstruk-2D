import { describe, expect, it } from 'vitest'
import { toggleSign } from './numeric-text'

// The ± key exists because phone number pads (iOS decimal pad, several Android
// keyboards) have no minus key: without it a negative load cannot be typed.
describe('toggleSign', () => {
  it('negates a positive entry', () => {
    expect(toggleSign('5')).toBe('-5')
    expect(toggleSign('2.5')).toBe('-2.5')
  })

  it('un-negates a negative entry', () => {
    expect(toggleSign('-5')).toBe('5')
    expect(toggleSign('-0.75')).toBe('0.75')
  })

  it('starts a negative entry in an empty field', () => {
    // The field is cleared, ± is tapped, then digits are typed after the sign.
    expect(toggleSign('')).toBe('-')
    expect(toggleSign('-')).toBe('')
  })

  it('replaces an explicit plus sign', () => {
    expect(toggleSign('+3')).toBe('-3')
  })

  it('ignores surrounding whitespace', () => {
    expect(toggleSign(' 4 ')).toBe('-4')
    expect(toggleSign(' -4')).toBe('4')
  })

  it('round-trips', () => {
    for (const s of ['0', '1', '12.5', '1e3', '-', '']) expect(toggleSign(toggleSign(s))).toBe(s)
  })
})
