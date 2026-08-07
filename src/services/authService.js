import api from './api'

export const authService = {
  async register(data) {
    const res = await api.post('/auth/register', data)
    const { token, user } = res.data.data
    localStorage.setItem('tcr_token', token)
    localStorage.setItem('tcr_user', JSON.stringify(user))
    return { token, user }
  },

  async login(email, password) {
    const res = await api.post('/auth/login', { email, password })
    const { token, user } = res.data.data
    localStorage.setItem('tcr_token', token)
    localStorage.setItem('tcr_user', JSON.stringify(user))
    return { token, user }
  },

  async oauthLogin(oauthData) {
    const res = await api.post('/auth/oauth', oauthData)
    const { token, user } = res.data.data
    localStorage.setItem('tcr_token', token)
    localStorage.setItem('tcr_user', JSON.stringify(user))
    return { token, user }
  },

  async getMe() {
    const res = await api.get('/auth/me')
    return res.data.data
  },

  logout() {
    localStorage.removeItem('tcr_token')
    localStorage.removeItem('tcr_user')
  },

  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('tcr_user'))
    } catch {
      return null
    }
  },

  isAuthenticated() {
    return !!localStorage.getItem('tcr_token')
  },
}
