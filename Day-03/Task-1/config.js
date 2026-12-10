const LOG_LEVELS = ['debug', 'info', 'warn', 'error']

// Input check: throws a clear error when the environment is wrong.
export function validateEnv(env) {
  if (!env || typeof env !== 'object') throw new Error('Environment is missing')

  const { VITE_API_URL, VITE_LOG_LEVEL } = env
  if (!VITE_API_URL) throw new Error('VITE_API_URL is required')
  try {
    new URL(VITE_API_URL)
  } catch {
    throw new Error(`VITE_API_URL is not a valid URL: ${VITE_API_URL}`)
  }
  if (VITE_LOG_LEVEL && !LOG_LEVELS.includes(VITE_LOG_LEVEL)) {
    throw new Error(`VITE_LOG_LEVEL must be one of: ${LOG_LEVELS.join(', ')}`)
  }
  return { apiUrl: VITE_API_URL, logLevel: VITE_LOG_LEVEL || 'info' }
}
