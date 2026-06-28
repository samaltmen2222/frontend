# MatchPrediction Frontend

React web interface for match predictions.

## Setup

```bash
npm install
```

## Run Development Server

```bash
npm start
```

Frontend runs on `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Features

- Football match prediction form (28 features)
- Cricket match prediction form (28 features)
- Real-time predictions via API
- Results visualization
- System health monitoring

## Directory Structure

```
Frontend/
├── public/            # Static files
├── src/
│   ├── components/   # React components
│   ├── App.js        # Main app component
│   ├── index.js      # Entry point
│   └── index.css     # Global styles
└── package.json      # Dependencies
```

## API Connection

Update API URL in components if running on different host:

```javascript
const API_URL = "http://localhost:8002";
```
