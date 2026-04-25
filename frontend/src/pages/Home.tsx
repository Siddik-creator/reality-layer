import { Link } from 'react-router-dom'
import { Shield, Image, Video, Newspaper, ArrowRight, CheckCircle } from 'lucide-react'

const features = [
  {
    icon: Image,
    title: 'Image Detection',
    description: 'Analyze images to detect AI-generated or manipulated content using advanced computer vision.',
    path: '/detect/image',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Video,
    title: 'Video Detection',
    description: 'Detect deepfake videos by analyzing temporal consistency and facial manipulation patterns.',
    path: '/detect/video',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: Newspaper,
    title: 'News Verification',
    description: 'Verify news articles and text content for misinformation and fake news patterns.',
    path: '/detect/news',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
]

const stats = [
  { label: 'Images Analyzed', value: '50K+' },
  { label: 'Videos Scanned', value: '12K+' },
  { label: 'News Verified', value: '85K+' },
  { label: 'Accuracy Rate', value: '97%' },
]

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-gray-950 to-gray-950" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
            <Shield className="w-4 h-4" />
            <span>AI-Powered Detection</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Uncover the
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">
              Truth
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed">
            Reality Layer uses advanced artificial intelligence to detect deepfakes,
            manipulated media, and fake news with high accuracy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/detect/image" className="btn-primary flex items-center gap-2">
              Start Detection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/detect/news" className="btn-secondary">
              Verify News
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Detection Capabilities
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our multi-modal AI system can detect manipulated content across images, videos, and text.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Link
                key={feature.path}
                to={feature.path}
                className="card group hover:border-gray-600 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {feature.description}
                </p>
                <div className="flex items-center text-primary-400 text-sm font-medium">
                  <span>Try now</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Simple three-step process to verify any content.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Content',
                description: 'Upload an image, video, or paste news text you want to verify.',
              },
              {
                step: '02',
                title: 'AI Analysis',
                description: 'Our models analyze the content for manipulation indicators and patterns.',
              },
              {
                step: '03',
                title: 'Get Results',
                description: 'Receive a detailed report with confidence scores and detected indicators.',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-gray-800/50 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-12 right-0 w-full h-px bg-gradient-to-r from-gray-800 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Section */}
      <section className="py-24 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-2xl p-8 sm:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                  Why Trust Reality Layer?
                </h2>
                <div className="space-y-4">
                  {[
                    'Advanced deep learning models trained on millions of samples',
                    'Real-time analysis with sub-second response times',
                    'Privacy-focused: content is not stored after analysis',
                    'Continuously updated to detect latest deepfake techniques',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-3xl" />
                <div className="relative glass rounded-2xl p-6 border border-primary-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Detection Accuracy</span>
                    <span className="text-sm font-bold text-primary-400">97.3%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-6">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: '97.3%' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-white">99.1%</div>
                      <div className="text-xs text-gray-500 mt-1">Image Detection</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-white">94.8%</div>
                      <div className="text-xs text-gray-500 mt-1">Video Detection</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

