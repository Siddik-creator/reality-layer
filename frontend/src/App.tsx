import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ImageDetect from './pages/ImageDetect'
import VideoDetect from './pages/VideoDetect'
import NewsDetect from './pages/NewsDetect'

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect/image" element={<ImageDetect />} />
          <Route path="/detect/video" element={<VideoDetect />} />
          <Route path="/detect/news" element={<NewsDetect />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

