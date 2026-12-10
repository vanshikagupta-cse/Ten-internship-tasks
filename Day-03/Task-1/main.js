import { validateEnv } from '@/config.js'

const out = document.getElementById('out')
try {
  const cfg = validateEnv(import.meta.env)
  out.textContent = `Mode: ${import.meta.env.MODE} | API: ${cfg.apiUrl} | Log level: ${cfg.logLevel}`
} catch (err) {
  out.textContent = `Configuration error: ${err.message}`
}
