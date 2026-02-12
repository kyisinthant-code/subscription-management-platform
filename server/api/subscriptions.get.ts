import { listSubscriptions } from '~/server/data/subscriptions'

export default defineEventHandler(async () => {
  return await listSubscriptions()
})
