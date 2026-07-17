import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

const instance = axios.create({
  baseURL: baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

instance.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const api = {
  health: () => instance.get('/health'),
  
  getConfig: () => instance.get('/config'),
  setConfig: (data) => instance.post('/config', data),
  
  chat: (data) => instance.post('/chat', data),
  chatStream: (data) => instance.post('/chat/stream', data),
  
  getChatLogs: (params) => instance.get('/chat_logs', { params }),
  
  getStats: () => instance.get('/stats'),
  
  getKnowledge: (game) => instance.get('/knowledge', { params: { game } }),
  addKnowledge: (data) => instance.post('/knowledge', data),
  updateKnowledge: (id, data) => instance.put(`/knowledge/${id}`, data),
  deleteKnowledge: (id) => instance.delete(`/knowledge/${id}`),
  
  searchKnowledge: (query, game) => instance.get('/search_knowledge', { params: { query, game } }),
  
  getGameCategories: () => instance.get('/game_categories'),
  
  testCoze: () => instance.post('/test_coze')
}

export default instance