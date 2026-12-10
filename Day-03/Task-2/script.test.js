// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import { supportsHover, setupCards, validateEmail } from './script.js'

const fakeWin = (matches) => ({ matchMedia: () => ({ matches }) })

describe('supportsHover', () => {
  it('true for mouse', () => expect(supportsHover(fakeWin(true))).toBe(true))
  it('false for touch', () => expect(supportsHover(fakeWin(false))).toBe(false))
  it('false without matchMedia', () => expect(supportsHover({})).toBe(false))
})

describe('setupCards', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="card" aria-expanded="false"></div><div class="card"></div>'
  })
  it('does nothing on hover devices', () => {
    expect(setupCards(document, fakeWin(true))).toBe(0)
  })
  it('opens and closes a card on tap', () => {
    expect(setupCards(document, fakeWin(false))).toBe(2)
    const card = document.querySelector('.card')
    card.click()
    expect(card.classList.contains('is-open')).toBe(true)
    expect(card.getAttribute('aria-expanded')).toBe('true')
    card.click()
    expect(card.classList.contains('is-open')).toBe(false)
  })
  it('opens with the Enter key', () => {
    setupCards(document, fakeWin(false))
    const card = document.querySelector('.card')
    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    expect(card.classList.contains('is-open')).toBe(true)
  })
})

describe('validateEmail', () => {
  it('accepts a valid email', () => expect(validateEmail(' a@b.com ').valid).toBe(true))
  it.each(['', '  ', 'plain', 'a@b', 'a b@c.com', null, 42])('rejects %j', (v) => {
    expect(validateEmail(v).valid).toBe(false)
  })
})
