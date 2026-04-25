import { useState } from 'react'
import { Newspaper, Loader2, AlertCircle, Type, Send } from 'lucide-react'
import { detectNews, type DetectionResult } from '../api'
import ResultCard from '../components/ResultCard'

export default function NewsDetect() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze')
      return
    }
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await detectNews(text)
      setResult(data)
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to analyze text. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setText('')
    setResult(null)
    setError(null)
  }

  const sampleTexts = [
    "Breaking: Scientists discover miraculous cure for all diseases overnight! Big Pharma is hiding this from you!!!",
    "The Federal Reserve announced a 0.25% interest rate hike today following their scheduled meeting. Inflation data shows a gradual decline to 3.2%.",
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-400/10 mb-6">
          <Newspaper className="w-8 h-8 text-green-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Fake News Detection
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Paste a news article, social media post, or any text to analyze it for misinformation patterns, emotional manipulation, and credibility issues.
        </p>
      </div>

      {/* Text Input */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-gray-300">
            <Type className="w-5 h-5 text-primary-400" />
            <span className="font-medium">Enter Text to Analyze</span>
          </div>
          <div className="text-sm text-gray-500">
            {text.split(/\s+/).filter(Boolean).length} words
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setError(null)
          }}
          placeholder="Paste news article, social media post, or any text here..."
          rows={8}
          className="input resize-none mb-4"
        />

        {/* Sample texts */}
        {!text && (
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">Try a sample:</p>
            <div className="flex flex-wrap gap-2">
              {sampleTexts.map((sample, i) => (
                <button
                  key={i}
                  onClick={() => setText(sample)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                >
                  Sample {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading || !text.trim()}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Analyze Text
              </>
            )}
          </button>
          <button
            onClick={handleClear}
            disabled={!text && !result}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 flex items-center gap-3 p-4 bg-red-950/30 border border-red-500/30 rounded-xl text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Result */}
      {result && <ResultCard result={result} />}
    </div>
  )
}

