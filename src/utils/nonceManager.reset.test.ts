import { expect, test } from 'vitest'

import { createNonceManager } from './nonceManager.js'

test('reset clears cached nonce', async () => {
  const nonceManager = createNonceManager({
    source: {
      get: () => 1,
      set() {},
    },
  })

  const args = {
    address: '0x0000000000000000000000000000000000000000',
    chainId: 1,
    client: {} as never,
  } as const

  expect(await nonceManager.consume(args)).toBe(1)
  nonceManager.reset(args)
  await expect(nonceManager.get(args)).resolves.toBe(1)
})
