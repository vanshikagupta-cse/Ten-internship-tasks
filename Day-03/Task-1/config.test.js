import { describe, it, expect } from 'vitest'
import { validateEnv } from '@/config.js' // '@' works here because tests use vite.config.js too

describe('validateEnv', () => {
  it('accepts valid input', () => {
    expect(validateEnv({ VITE_API_URL: 'https://a.com', VITE_LOG_LEVEL: 'debug' }))
      .toEqual({ apiUrl: 'https://a.com', logLevel: 'debug' })
  })
  it('uses the default log level', () => {
    expect(validateEnv({ VITE_API_URL: 'https://a.com' }).logLevel).toBe('info')
  })
  it('rejects a missing API URL', () => {
    expect(() => validateEnv({})).toThrow('VITE_API_URL is required')
  })
  it('rejects an invalid API URL', () => {
    expect(() => validateEnv({ VITE_API_URL: 'nope' })).toThrow('not a valid URL')
  })
  it('rejects a bad log level', () => {
    expect(() => validateEnv({ VITE_API_URL: 'https://a.com', VITE_LOG_LEVEL: 'loud' })).toThrow('VITE_LOG_LEVEL')
  })
  it('rejects a missing environment', () => {
    expect(() => validateEnv(null)).toThrow('Environment is missing')
  })
})
