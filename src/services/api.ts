import axios from 'axios'

// API Gateway base URL
const API_GATEWAY_URL = (import.meta as any).env.VITE_API_GATEWAY_URL || 'http://localhost:8000/api'

// Create axios instance for API Gateway
export const apiGateway = axios.create({
  baseURL: API_GATEWAY_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
})

// Request interceptor for logging
apiGateway.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data)
    return config
  },
  (error) => {
    console.error('API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiGateway.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`, response.data)
    return response
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data, error.message)
    
    // Handle specific error cases
    if (error.response?.status === 503 && error.response?.data?.queued) {
      console.log('Request was queued due to service unavailability')
    }
    
    return Promise.reject(error)
  }
)

// Health check and monitoring
export const healthApi = {
  checkGateway: () => apiGateway.get('/health'),
  checkServices: () => apiGateway.get('/services/health'),
  // Queue endpoints (Redis-based)
  getQueueStatus: () => apiGateway.get('/queue/status'),
  getDetailedQueueStatus: () => apiGateway.get('/queue/status'), // Alias for compatibility
  getQueuedRequests: (limit?: number) => apiGateway.get('/queue/requests', { params: { limit } }),
  processQueuedRequests: () => apiGateway.post('/queue/process'),
  retrySpecificRequest: (messageId: string, queueType: string = 'main') => 
    apiGateway.post('/queue/retry', { message_id: messageId, queue_type: queueType }),
  purgeQueue: (queueType: string = 'main') => 
    apiGateway.post('/queue/purge', { queue_type: queueType }),
  getQueueMetrics: () => apiGateway.get('/queue/metrics'),
  resetQueueMetrics: () => apiGateway.post('/queue/metrics/reset'),
  getQueueHealth: () => apiGateway.get('/queue/health')
}

// API functions for Courses & Classes
export const coursesApi = {
  getAll: () => apiGateway.get('/courses'),
  create: (data: any) => apiGateway.post('/courses', data),
  update: (id: number, data: any) => apiGateway.put(`/courses/${id}`, data),
  delete: (id: number) => apiGateway.delete(`/courses/${id}`)
}

export const classesApi = {
  getAll: () => apiGateway.get('/classes'),
  create: (data: any) => apiGateway.post('/classes', data),
  update: (id: number, data: any) => apiGateway.put(`/classes/${id}`, data),
  delete: (id: number) => apiGateway.delete(`/classes/${id}`),
  getByCourse: (courseId: number) => apiGateway.get(`/classes?course_id=${courseId}`),
  getTrainees: (classId: number) => apiGateway.get(`/classes/${classId}/trainees`),
  assignTrainee: (classId: number, traineeId: number) => apiGateway.post(`/classes/${classId}/trainees`, { trainee_id: traineeId }),
  removeTrainee: (classId: number, traineeId: number) => apiGateway.delete(`/classes/${classId}/trainees/${traineeId}`),
  getAvailableTrainees: (classId: number) => apiGateway.get(`/classes/${classId}/available-trainees`)
}

// API functions for Trainees
export const traineesApiService = {
  getAll: () => apiGateway.get('/trainees'),
  getById: (id: number) => apiGateway.get(`/trainees/${id}`),
  create: (data: any) => apiGateway.post('/trainees', data),
  update: (id: number, data: any) => apiGateway.put(`/trainees/${id}`, data),
  delete: (id: number) => apiGateway.delete(`/trainees/${id}`),
  enrollInClass: (traineeId: number, classId: number) => 
    apiGateway.post(`/trainees/${traineeId}/enroll`, { class_id: classId }),
  removeFromClass: (traineeId: number, classId: number) => 
    apiGateway.delete(`/trainees/${traineeId}/unenroll/${classId}`),
  getClasses: (traineeId: number) => apiGateway.get(`/trainees/${traineeId}/classes`),
  getResults: (traineeId: number) => apiGateway.get(`/trainees/${traineeId}/results`),
}

export const resultsApi = {
  getAll: () => apiGateway.get('/results'),
  create: (data: any) => apiGateway.post('/results', data),
  update: (id: number, data: any) => apiGateway.put(`/results/${id}`, data),
  delete: (id: number) => apiGateway.delete(`/results/${id}`),
  getByTrainee: (traineeId: number) => apiGateway.get(`/results/trainee/${traineeId}`),
  getByExam: (examId: number) => apiGateway.get(`/results/exam/${examId}`),
  bulkCreate: (data: any) => apiGateway.post('/results/bulk', data)
}

// API functions for Exams
export const examsApiService = {
  getAll: () => apiGateway.get('/exams'),
  create: (data: any) => apiGateway.post('/exams', data),
  update: (id: number, data: any) => apiGateway.put(`/exams/${id}`, data),
  delete: (id: number) => apiGateway.delete(`/exams/${id}`),
  getById: (id: number) => apiGateway.get(`/exams/${id}`),
  getEnrolledTrainees: (examId: number) => apiGateway.get(`/exams/${examId}/trainees`),
  getAvailableTrainees: (examId: number) => apiGateway.get(`/exams/${examId}/available-trainees`),
  addTraineeToExam: (examId: number, traineeId: number) => 
    apiGateway.post(`/exams/${examId}/trainees`, { trainee_id: traineeId }),
  removeTraineeFromExam: (examId: number, traineeId: number) => 
    apiGateway.delete(`/exams/${examId}/trainees`, { data: { trainee_id: traineeId } }),
  updateResult: (examId: number, traineeId: number, result: string) => 
    apiGateway.put(`/exams/${examId}/trainees/${traineeId}/result`, { result }),
  addResult: (data: any) => apiGateway.post('/results', data),
  getResults: (examId: number) => apiGateway.get(`/exams/${examId}/results`),
  getResultsByExamId: (examId: number) => apiGateway.get(`/exams/${examId}/results`),
  bulkAddTrainees: (examId: number, traineeIds: number[]) => 
    apiGateway.post(`/exams/${examId}/trainees/bulk`, { trainee_ids: traineeIds })
}
