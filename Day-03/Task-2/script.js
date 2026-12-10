// True when the main input can hover (mouse / trackpad)
export function supportsHover(win = window) {
  return typeof win.matchMedia === 'function' &&
    win.matchMedia('(hover: hover) and (pointer: fine)').matches
}

// Touch devices can't hover, so cards open on tap (or Enter / Space).
export function setupCards(root = document, win = window) {
  if (supportsHover(win)) return 0
  const cards = root.querySelectorAll('.card')
  cards.forEach((card) => {
    const toggle = () => {
      const open = card.classList.toggle('is-open')
      card.setAttribute('aria-expanded', String(open))
    }
    card.addEventListener('click', toggle)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() }
    })
  })
  return cards.length
}

// Input check for the email field
export function validateEmail(value) {
  if (typeof value !== 'string' || !value.trim()) return { valid: false, message: 'Enter an email address.' }
  const email = value.trim()
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { valid: false, message: 'Enter a valid email, like name@example.com.' }
  }
  return { valid: true, message: 'Thanks, you are subscribed.' }
}

// Wire up the page (does nothing if the form isn't there, e.g. in tests)
const form = document.getElementById('form')
if (form) {
  setupCards()
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const input = document.getElementById('email')
    const msg = document.getElementById('msg')
    const { valid, message } = validateEmail(input.value)
    msg.textContent = message
    msg.className = valid ? 'ok' : 'error'
    if (!valid) input.focus()
  })
}
