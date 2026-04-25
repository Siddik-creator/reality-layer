import { AlertTriangle, CheckCircle, BarChart3, FileText, Video, Image, Newspaper } from 'lucide-react'
import type { DetectionResult } from '../api'

interface ResultCardProps {
  result: DetectionResult
}

export default function ResultCard({ result }: ResultCardProps) {
  const isFake = result.is_fake
  const confidence = result.confidence
  const authenticity = result.authenticity_score

  return (
    <div className="animate-slide-up mt-8">
      {/* Main Verdict */}
      <div className={`rounded-2xl p-8 border ${isFake ? 'bg-red-950/30 border-red-500/30' : 'bg-green-950/30 border-green-500/30'} mb-6`}>
        <div className="flex items-center gap-4 mb-4">
          {isFake ? (
            <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-red-400" />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-green-400" />
            </div>
          )}
          <div>
            <div className={`text-2xl font-bold ${isFake ? 'text-red-400' : 'text-green-400'}`}>
              {isFake ? 'Manipulated Content Detected' : 'Likely Authentic'}
            </div>
            <div className="text-gray-400 text-sm mt-1">{result.recommendation}</div>
          </div>
        </div>

        {/* Scores */}
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-900/60 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Fake Confidence</span>
              <span className={`text-sm font-bold ${confidence > 60 ? 'text-red-400' : 'text-gray-300'}`}>{confidence}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2.5">
              <div
                className={`h-2.5 rounded-full transition-all duration-1000 ${confidence > 60 ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>
          <div className="bg-gray-900/60 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Authenticity Score</span>
              <span className="text-sm font-bold text-primary-400">{authenticity}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2.5">
              <div
                className="bg-primary-500 h-2.5 rounded-full transition-all duration-1000"
                style={{ width: `${authenticity}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-4">
          {result.type === 'image' && <Image className="w-5 h-5 text-blue-400" />}
          {result.type === 'video' && <Video className="w-5 h-5 text-purple-400" />}
          {result.type === 'news' && <Newspaper className="w-5 h-5 text-green-400" />}
          <h3 className="text-lg font-semibold text-white">Detected Indicators</h3>
        </div>
        <div className="space-y-3">
          {result.indicators.map((indicator, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${isFake ? 'bg-red-400' : 'bg-green-400'}`} />
              <span className="text-gray-300 text-sm">{indicator}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Type-Specific Analysis */}
      {result.type === 'image' && result.analysis_details && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-primary-400" />
            <h3 className="text-lg font-semibold text-white">Analysis Details</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {Object.entries(result.analysis_details).map(([key, value]) => (
              <div key={key} className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                  {key.replace(/_/g, ' ')}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-700 rounded-full h-1.5">
                    <div
                      className="bg-primary-500 h-1.5 rounded-full"
                      style={{ width: `${Math.min(value * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-300 w-12 text-right">
                    {Math.round(value * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.type === 'video' && (
        <div className="space-y-4">
          {result.frame_analysis && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Video className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Frame Analysis</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{result.frame_analysis.total_frames}</div>
                  <div className="text-xs text-gray-500 mt-1">Total Frames</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-400">{result.frame_analysis.suspicious_frames}</div>
                  <div className="text-xs text-gray-500 mt-1">Suspicious</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary-400">{result.frame_analysis.suspicious_percentage}%</div>
                  <div className="text-xs text-gray-500 mt-1">Suspicious %</div>
                </div>
              </div>
            </div>
          )}
          {result.temporal_analysis && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-primary-400" />
                <h3 className="text-lg font-semibold text-white">Temporal Analysis</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(result.temporal_analysis).map(([key, value]) => (
                  <div key={key} className="bg-gray-800/50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      {key.replace(/_/g, ' ')}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-primary-500 h-1.5 rounded-full"
                          style={{ width: `${Math.min(value * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-300 w-12 text-right">
                        {Math.round(value * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {result.type === 'news' && (
        <div className="space-y-4">
          {result.text_analysis && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Text Analysis</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{result.text_analysis.word_count}</div>
                  <div className="text-xs text-gray-500 mt-1">Words</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary-400">{Math.round(result.text_analysis.emotional_language_score * 100)}%</div>
                  <div className="text-xs text-gray-500 mt-1">Emotion</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">{Math.round(result.text_analysis.factual_score * 100)}%</div>
                  <div className="text-xs text-gray-500 mt-1">Factual</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-400">{result.text_analysis.credibility_score}%</div>
                  <div className="text-xs text-gray-500 mt-1">Credibility</div>
                </div>
              </div>
            </div>
          )}
          {result.source_analysis && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-primary-400" />
                <h3 className="text-lg font-semibold text-white">Source Analysis</h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Detected Tone</div>
                  <div className="text-sm font-semibold text-white">{result.source_analysis.detected_tone}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Claim Verification</div>
                  <div className="text-sm font-semibold text-white">{result.source_analysis.claim_verification}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Source Type</div>
                  <div className="text-sm font-semibold text-white">{result.source_analysis.source_type}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

