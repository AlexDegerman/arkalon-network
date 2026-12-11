import { describe, it, expect } from 'vitest'
import { rateLimitKey } from '@/lib/ai/rateLimiter'

describe('rateLimitKey', () => {
  it('keeps IPv4 addresses as they are', () => {
    expect(rateLimitKey('203.0.113.7')).toBe('203.0.113.7')
  })

  it('groups IPv6 addresses by their /64 block', () => {
    expect(rateLimitKey('2001:db8:abcd:12:1111:2222:3333:4444')).toBe(
      rateLimitKey('2001:db8:abcd:12:9999:8888:7777:6666')
    )
    expect(rateLimitKey('2001:db8:abcd:12::1')).toBe('2001:db8:abcd:12::/64')
  })

  it('keeps different /64 blocks apart', () => {
    expect(rateLimitKey('2001:db8:abcd:12::1')).not.toBe(
      rateLimitKey('2001:db8:abcd:13::1')
    )
  })

  it('expands compressed addresses before grouping', () => {
    expect(rateLimitKey('2001:db8::1')).toBe('2001:db8:0:0::/64')
  })

  it('unwraps IPv4-mapped IPv6 addresses', () => {
    expect(rateLimitKey('::ffff:203.0.113.7')).toBe('203.0.113.7')
  })
})
