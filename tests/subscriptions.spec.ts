import { beforeEach, describe, expect, it, vi } from 'vitest'
import { promises as fs } from 'node:fs'
import { resolve } from 'node:path'

const tempPath = resolve(process.cwd(), 'server/data/subscriptions.test.json')

const resetModule = async () => {
  vi.resetModules()
  process.env.SUBSCRIPTIONS_DATA_PATH = 'server/data/subscriptions.test.json'
  return await import('~/server/data/subscriptions')
}

beforeEach(async () => {
  await fs.writeFile(
    tempPath,
    JSON.stringify(
      [
        {
          id: 'seed-1',
          company: 'TestCo',
          plan: 'Growth',
          status: 'Active',
          amount: 500,
          seats: 5,
          owner: 'Owner'
        }
      ],
      null,
      2
    )
  )
})

describe('subscriptions persistence', () => {
  it('reads from persisted file', async () => {
    const { listSubscriptions } = await resetModule()
    const list = await listSubscriptions()
    expect(list.length).toBe(1)
    expect(list[0].company).toBe('TestCo')
  })

  it('adds and persists a subscription', async () => {
    const { addSubscription, listSubscriptions } = await resetModule()
    await addSubscription({
      company: 'Beta Inc',
      plan: 'Scale',
      status: 'Trial',
      amount: 1200,
      seats: 12,
      owner: 'Owner'
    })

    const list = await listSubscriptions()
    expect(list[0].company).toBe('Beta Inc')

    const raw = await fs.readFile(tempPath, 'utf-8')
    const stored = JSON.parse(raw)
    expect(stored[0].company).toBe('Beta Inc')
  })
})
