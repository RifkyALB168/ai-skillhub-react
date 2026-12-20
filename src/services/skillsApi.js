import { apiRequest } from './apiRequest'

export function createSkillsApi(token, onUnauthorized) {
  async function request(path, options = {}) {
    try {
      return await apiRequest(path, {
        ...options,
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch (error) {
      if (error.status === 401) onUnauthorized(token)
      throw error
    }
  }

  return {
    suggestPriority: (input) => request('/api/ai/suggest-priority', { method: 'POST', body: JSON.stringify(input) }),
    findAll: () => request('/api/skills'),
    create: (skill) => request('/api/skills', { method: 'POST', body: JSON.stringify(skill) }),
    update: (id, skill) => request(`/api/skills/${id}`, { method: 'PATCH', body: JSON.stringify(skill) }),
    remove: (id) => request(`/api/skills/${id}`, { method: 'DELETE' }),
  }
}
