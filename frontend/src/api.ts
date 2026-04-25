import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface DetectionResult {
  type: string
  is_fake: boolean
  confidence: number
  authenticity_score: number
  indicators: string[]
  recommendation: string
  status: string
  analysis_details?: Record<string, number>
  frame_analysis?: {
    total_frames: number
    suspicious_frames: number
    suspicious_percentage: number
  }
  temporal_analysis?: Record<string, number>
  text_analysis?: {
    word_count: number
    emotional_language_score: number
    factual_score: number
    credibility_score: number
  }
  source_analysis?: {
    detected_tone: string
    claim_verification: string
    source_type: string
  }
}

export const detectImage = async (file: File): Promise<DetectionResult> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post('/detect/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export const detectVideo = async (file: File): Promise<DetectionResult> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post('/detect/video', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export const detectNews = async (text: string): Promise<DetectionResult> => {
  const response = await api.post('/detect/news', { text })
  return response.data
}

export default api

