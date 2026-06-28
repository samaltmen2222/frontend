# Frontend-Backend Integration Guide

## Overview
The frontend is now efficiently connected to the backend API using a centralized API service layer with axios interceptors for error handling and request/response logging.

## Architecture

### API Service Layer (`src/services/api.js`)
- Centralized axios instance with baseURL configuration
- Request interceptor for logging
- Response interceptor for unified error handling
- All API endpoints exposed through `APIService` object

### Environment Configuration (`.env`)
```
REACT_APP_API_URL=http://localhost:8002
```

Change the URL for production deployments.

## API Service Methods

### Health Check
```javascript
APIService.checkHealth()
```
Checks if the backend API is running.

### Model Status
```javascript
APIService.getModelStatus()
```
Gets the status of all trained models (Football & Cricket).

### Football Prediction
```javascript
APIService.predictFootball(features)
```
Submits football match prediction request.

**Parameters:**
- `features` (object): All 28 football features

**Returns:**
```json
{
  "predictions": {
    "logistic_regression": {
      "predicted_class": "Home Win",
      "confidence": 0.85,
      "probabilities": {
        "Home Win": 0.85,
        "Draw": 0.10,
        "Away Win": 0.05
      }
    },
    // ... other models
  }
}
```

### Cricket Prediction
```javascript
APIService.predictCricket(features)
```
Submits cricket match prediction request.

**Parameters:**
- `features` (object): All 28 cricket features

**Returns:**
```json
{
  "predictions": {
    "logistic_regression": {
      "predicted_class": "Team A Win",
      "confidence": 0.95,
      "probabilities": {
        "Team A Win": 0.95,
        "Team B Win": 0.05
      }
    },
    // ... other models
  }
}
```

## Component Integration

### App.js
- Imports `APIService` for health checks
- Maintains `apiStatus` state for UI indication
- Passes status to child components

### FootballPredictor.js
- Uses `APIService.predictFootball(formData)`
- No longer requires `apiBaseUrl` prop
- Centralized error handling through service layer

### CricketPredictor.js
- Uses `APIService.predictCricket(formData)`
- No longer requires `apiBaseUrl` prop
- Centralized error handling through service layer

### Dashboard.js
- Uses `APIService.getModelStatus()`
- Uses `APIService.checkHealth()`
- Displays system and model status

## Error Handling

All API errors are caught and transformed into:
```javascript
{
  message: "error message",
  status: HTTP_STATUS_CODE,
  data: response_data
}
```

Components handle errors by:
1. Catching the error object
2. Displaying `error.message` to user
3. Logging full `error` object for debugging

## Development

1. Start Backend:
```bash
cd Backend
python run_api.py
```

2. Start Frontend (new terminal):
```bash
cd Frontend
npm start
```

3. Access at `http://localhost:3000`

## Production Deployment

1. Update `.env` with production API URL:
```
REACT_APP_API_URL=https://api.yourdomain.com
```

2. Build React app:
```bash
npm run build
```

3. Deploy `build/` folder to your hosting

## Troubleshooting

**API Not Connecting:**
- Verify Backend is running on correct port
- Check `.env` file has correct `REACT_APP_API_URL`
- Check browser console for CORS errors

**Predictions Failing:**
- Verify all 28 features are provided
- Check feature values are within expected ranges
- Check Backend logs for error details

**Models Not Loading:**
- Verify trained model files exist in `Backend/models/`
- Restart Backend API
- Check model files permissions

## Performance Optimization

- API requests include 30-second timeout
- Logging helps identify slow endpoints
- Response interceptor provides unified error handling
- Future: Can add request caching/debouncing as needed

## Future Enhancements

- Add request retry logic
- Implement batch prediction endpoints
- Add loading progress indicators
- Cache recent predictions
- Add analytics tracking
