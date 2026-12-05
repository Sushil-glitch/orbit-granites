import { company } from '../data/company.js'

const clean = (v) => (v ?? '').toString().trim()

export function buildMessage(data = {}) {
  const rows = [
    ['Product', data.product],
    ['Name', data.name],
    ['Mobile', data.mobile],
    ['Email', data.email],
    ['Location', data.location],
    ['Quantity / requirements', data.quantity],
    ['Message', data.message],
  ]
    .filter(([, v]) => clean(v))
    .map(([k, v]) => `${k}: ${clean(v)}`)
  return ['Hello Orbit Granites, I would like a wholesale quote.', ...rows].join('\n')
}

export const whatsappUrl = (data) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(buildMessage(data))}`

export function validate(data) {
  const errors = {}
  const mobile = clean(data.mobile)
  const digits = mobile.replace(/\D/g, '')
  if (clean(data.name).length < 2) errors.name = 'Enter your name.'
  if (!/^\+?[\d\s()-]+$/.test(mobile) || digits.length < 10 || digits.length > 15)
    errors.mobile = 'Enter a mobile number with 10 to 15 digits.'
  if (clean(data.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(data.email)))
    errors.email = 'Check the email address, or leave it blank.'
  if (!clean(data.location)) errors.location = 'Enter your city or country.'
  if (!clean(data.product)) errors.product = 'Choose a granite.'
  if (!clean(data.message)) errors.message = 'Tell us what you need.'
  return errors
}
