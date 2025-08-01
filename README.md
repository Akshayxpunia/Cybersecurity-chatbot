# CyberGuard AI - Cybersecurity Chatbot

A smart AI-powered cybersecurity assistant that helps users stay safe from scams, fraud, and online threats. Built with React, Express.js, and Google Gemini AI.

## Features

- 🤖 **Smart AI Assistant**: Powered by Google Gemini for expert cybersecurity advice
- 🔍 **Threat Analysis**: Analyze suspicious emails, links, and messages
- 📚 **Educational Resources**: Learn about cybersecurity best practices
- 💬 **Chat Interface**: Intuitive conversation management
- 📊 **Security Dashboard**: Real-time security status monitoring
- 📱 **Mobile Ready**: Designed for integration with React Native apps

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, TypeScript
- **AI**: Google Gemini API
- **Database**: In-memory storage (development) / PostgreSQL (production)
- **Build Tool**: Vite

## Quick Start

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd cybersecurity-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env file
GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5000`

## Deployment on Render

### Step 1: Prepare for Deployment

1. Make sure all environment variables are set in Render dashboard
2. The app will automatically detect production environment

### Step 2: Render Configuration

- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment**: Node.js
- **Node Version**: 18

### Step 3: Environment Variables

Add these in Render dashboard:
- `GEMINI_API_KEY`: Your Google Gemini API key
- `NODE_ENV`: production

## API Endpoints

### Chat API
- `GET /api/conversations` - Get user conversations
- `POST /api/conversations` - Create new conversation
- `GET /api/conversations/:id/messages` - Get conversation messages
- `POST /api/conversations/:id/messages` - Send message and get AI response

### Analysis API
- `POST /api/analyze` - Analyze suspicious content

### Security API
- `GET /api/security-status` - Get security status dashboard

## Integration with React Native

This backend is designed to work seamlessly with React Native apps. The API endpoints provide:

- RESTful interface for easy integration
- JSON responses for all endpoints
- CORS enabled for mobile app requests
- Comprehensive error handling

### Example React Native Integration

```javascript
// Example API call from React Native
const sendMessage = async (conversationId, message) => {
  const response = await fetch(`${API_BASE_URL}/api/conversations/${conversationId}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      role: 'user',
      content: message
    })
  });
  return response.json();
};
```

## Free Hosting Options

✅ **Render** (Recommended)
- Free tier available
- Easy GitHub integration
- Automatic deployments
- HTTPS included

✅ **Railway**
- $5/month after free trial
- Simple deployment

✅ **Heroku**
- Free tier discontinued, but affordable plans

## Getting a Free Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com)
2. Sign in with your Google account
3. Click "Get API Key"
4. Create a new project or select existing one
5. Generate API key
6. Copy and save your key securely

**Note**: Gemini API has generous free tier limits perfect for development and small-scale usage.

## Security Features

- Input validation and sanitization
- Rate limiting ready
- Secure API key handling
- No sensitive data storage in chat history
- Educational focus on cybersecurity awareness

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@yourapp.com or create an issue in the GitHub repository.