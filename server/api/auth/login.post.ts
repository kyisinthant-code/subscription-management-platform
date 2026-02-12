interface LoginBody {
  email: string
  password: string
}

export default defineEventHandler(async (event) => {
  const body = (await readBody<LoginBody>(event)) ?? { email: '', password: '' }

  if (!body.email || !body.password) {
    throw createError({ statusCode: 400, statusMessage: 'Email and password are required.' })
  }

  const role = body.email.includes('admin') ? 'admin' : 'user'

  return {
    token: `token-${Date.now()}`,
    role,
    user: {
      id: 'u-1',
      name: role === 'admin' ? 'Admin User' : 'Subscription User',
      email: body.email
    }
  }
})
