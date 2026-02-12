import { promises as fs } from 'node:fs'
import { resolve } from 'node:path'

export interface SubscriptionItem {
  id: string
  company: string
  plan: string
  status: string
  amount: number
  seats: number
  owner: string
}

const seed: SubscriptionItem[] = [
  {
    id: 'sub-101',
    company: 'Northwind',
    plan: 'Enterprise',
    status: 'Active',
    amount: 4800,
    seats: 120,
    owner: 'Erin Watts'
  },
  {
    id: 'sub-102',
    company: 'Nimbus Labs',
    plan: 'Scale',
    status: 'Trial',
    amount: 1500,
    seats: 45,
    owner: 'Hiro Tan'
  },
  {
    id: 'sub-103',
    company: 'Atlas Flow',
    plan: 'Growth',
    status: 'Active',
    amount: 980,
    seats: 18,
    owner: 'Sam Rios'
  },
  {
    id: 'sub-104',
    company: 'Helios',
    plan: 'Scale',
    status: 'Paused',
    amount: 2200,
    seats: 60,
    owner: 'Aya Mori'
  }
]

const dataPath = resolve(
  process.cwd(),
  process.env.SUBSCRIPTIONS_DATA_PATH ?? 'server/data/subscriptions.json'
)

let data: SubscriptionItem[] = []
let initialized = false

const init = async () => {
  if (initialized) return
  try {
    const raw = await fs.readFile(dataPath, 'utf-8')
    data = JSON.parse(raw) as SubscriptionItem[]
  } catch {
    data = [...seed]
    await fs.writeFile(dataPath, JSON.stringify(data, null, 2))
  }
  initialized = true
}

const persist = async () => {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2))
}

export const listSubscriptions = async () => {
  await init()
  return data
}

export const addSubscription = async (payload: Omit<SubscriptionItem, 'id'>) => {
  await init()
  const id = `sub-${Math.floor(Math.random() * 900 + 100)}`
  data.unshift({ id, ...payload })
  void persist()
  return data[0]
}
