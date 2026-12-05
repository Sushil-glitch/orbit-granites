import test from 'node:test'
import assert from 'node:assert/strict'
import { buildMessage, validate, whatsappUrl } from '../src/lib/enquiry.js'

const good = { name: 'A & B', mobile: '+91 98765 43210', location: 'Kochi', product: 'Kuppam Green', message: 'Need slabs #1' }

test('URL targets the company number and round-trips the text', () => {
  const url = new URL(whatsappUrl(good))
  assert.equal(url.origin + url.pathname, 'https://wa.me/919790255537')
  assert.equal(url.searchParams.get('text'), buildMessage(good))
})
test('empty fields are omitted', () => {
  assert.doesNotMatch(buildMessage(good), /Email|Quantity/)
})
test('valid data passes, bad data is reported', () => {
  assert.deepEqual(validate(good), {})
  assert.deepEqual(Object.keys(validate({ mobile: '123', email: 'x@' })).sort(),
    ['email', 'location', 'message', 'mobile', 'name', 'product'])
})
