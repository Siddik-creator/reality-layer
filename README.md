# Reality Layer

AI-powered deepfake detection platform that identifies manipulated images, videos, and fake news using advanced machine learning techniques.

![Reality Layer](frontend/public/favicon.svg)

## Features

- **Image Detection** — Analyze images to detect AI-generated or manipulated content using computer vision
- **Video Detection** — Detect deepfake videos by analyzing temporal consistency and facial manipulation patterns
- **News Verification** — Verify news articles and text content for misinformation and fake news patterns
- **Real-time Analysis** — Get instant results with detailed confidence scores and indicators
- **Privacy-focused** — Content is analyzed in-memory and not stored permanently

## Tech Stack

### Backend
- **Flask** — Python web framework
- **Flask-CORS** — Cross-origin resource sharing
- **Werkzeug** — WSGI utilities
- **Pillow** — Image processing

### Frontend
- **React 18** — UI library
- **Vite** — Build tool
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first CSS framework
- **React Router** — Client-side routing
- **Lucide React** — Icon library
- **Axios** — HTTP client

## Project Structure

```
reality-layer/
├── backend/
│   ├── app/
│   │   ├── __init__.py          # Flask app factory
│   │   ├── config.py            # Configuration
│   │   ├── routes/
│   │   │   ├── health.py        # Health check endpoint
│   │   │   └── detection.py     # Detection API routes
│   │   ├── services/
│   │   │   ├── image_detection.py
│   │   │   ├── video_detection.py
│   │   │   └── news_detection.py
│   │   └── utils/
│   ├── requirements.txt
│   └── run.py                   # Entry point
├── frontend/
│   ├── src/
│   │   ├── api.ts               # API client
│   │   ├── App.tsx              # Root component
│   │   ├── main.tsx             # Entry point
│   │   ├── style.css            # Global styles
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ResultCard.tsx
│   │   └── pages/
│   │       ├── Home.tsx
│   │       ├── ImageDetect.tsx
│   │       ├── VideoDetect.tsx
│   │       └── NewsDetect.tsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+

### Backend Setup

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Run the server
python backend/run.py
```

The backend will start at `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start at `http://localhost:5173`

### Build for Production

```bash
cd frontend
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health/` | Health check |
| POST | `/api/detect/image` | Detect deepfake image |
| POST | `/api/detect/video` | Detect deepfake video |
| POST | `/api/detect/news` | Detect fake news |
| GET | `/api/detect/status/<id>` | Check detection status |

## Detection Response Format

```json
{
  "type": "image",
  "is_fake": true,
  "confidence": 87.5,
  "authenticity_score": 12.5,
  "indicators": [
    "Unnatural skin texture detected",
    "Inconsistent lighting patterns",
    "Artifacts around facial features"
  ],
  "recommendation": "High probability of manipulation",
  "status": "completed"
}
```

## Screenshots

- **Home Page** — Hero section with feature cards and stats
- **Image Detection** — Drag-and-drop upload with preview
- **Video Detection** — Video upload with playback preview
- **News Detection** — Textarea with sample inputs and detailed analysis

## Roadmap

- [ ] Integrate real ML models (currently uses simulated detection)
- [ ] Add batch processing for multiple files
- [ ] User authentication and history
- [ ] Browser extension for instant verification
- [ ] Mobile app

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

