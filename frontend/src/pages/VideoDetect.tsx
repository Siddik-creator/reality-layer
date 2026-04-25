import { useState, useCallback } from 'react'
import { Video, Upload, X, Loader2, AlertCircle } from 'lucide-react'
import { detectVideo, type DetectionResult } from '../api'
import ResultCard from '../components/ResultCard'

export default function VideoDetect() {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith('video/')) {
      setError('Please upload a video file (MP4, AVI, MOV, MKV, FLV, WMV)')
      return
    }
    setFile(selectedFile)
    setPreviewUrl(URL.createObjectURL(selectedFile))
    setResult(null)
    setError(null)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const clearFile = () => {
    setFile(null)
    setPreviewUrl(null)
    setResult(null)
    setError(null)
  }

  const handleSubmit = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await detectVideo(file)
      setResult(data)
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to analyze video. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-400/10 mb-6">
          <Video className="w-8 h-8 text-purple-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Video Deepfake Detection
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Upload a video to detect deepfakes by analyzing temporal consistency, facial manipulation, and audio-visual synchronization.
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-primary-500 bg-primary-500/5'
            : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="video/*"
          onChange={handleChange}
          className="hidden"
          id="video-upload"
        />

        {!previewUrl ? (
          <label htmlFor="video-upload" className="cursor-pointer block">
            <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <p className="text-white font-medium mb-2">
              Drop your video here, or click to browse
            </p>
            <p className="text-sm text-gray-500">
              Supports MP4, AVI, MOV, MKV, FLV, WMV
            </p>
          </label>
        ) : (
          <div className="relative">
            <button
              onClick={clearFile}
              className="absolute -top-4 -right-4 p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <video
              src={previewUrl}
              controls
              className="max-h-80 mx-auto rounded-xl"
            />
            <p className="mt-4 text-sm text-gray-400">{file?.name}</p>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 flex items-center gap-3 p-4 bg-red-950/30 border border-red-500/30 rounded-xl text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Submit */}
      {file && !result && (
        <div className="mt-6 text-center">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Video...
              </>
            ) : (
              <>
                <Video className="w-4 h-4" />
                Analyze Video
              </>
            )}
          </button>
        </div>
      )}

      {/* Result */}
      {result && <ResultCard result={result} />}
    </div>
  )
}

