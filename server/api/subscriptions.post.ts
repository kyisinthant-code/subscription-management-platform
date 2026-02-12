import { addSubscription } from '~/server/data/subscriptions'

interface SubscriptionBody {
  company: string
  plan: string
  status: string
  amount: number
  seats: number
}

export default defineEventHandler(async (event) => {
  const body = (await readBody<SubscriptionBody>(event)) ?? {
    company: '',
    plan: '',
    status: '',
    amount: 0,
    seats: 0
  }

  if (!body.company || !body.plan || !body.status || !body.amount || !body.seats) {
    throw createError({ statusCode: 400, statusMessage: 'All fields are required.' })
  }

  const owner = body.status === 'Active' ? 'Account Ops' : 'Lifecycle Team'

  return await addSubscription({
    company: body.company,
    plan: body.plan,
    status: body.status,
    amount: body.amount,
    seats: body.seats,
    owner
  })
})
