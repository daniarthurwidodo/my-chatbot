# My Chatbot - Project Context

## Project Overview

This is a Next.js 14 application that implements a full-featured chatbot interface with AI capabilities. The application integrates with the OpenRouter API to access DeepSeek's free model (`deepseek/deepseek-r1:free`) for generating conversational responses.

### Core Technologies
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Service**: OpenRouter API with DeepSeek model
- **Markdown Processing**: Marked.js
- **Syntax Highlighting**: Highlight.js

### Key Features Implemented
1. Real-time chat interface with streaming responses
2. Markdown rendering for rich text formatting
3. Syntax highlighting for code snippets
4. Multiple chat sessions with localStorage persistence
5. Responsive design for desktop and mobile
6. Landing page with navigation
7. Dedicated chat interface page
8. Component-based architecture
9. Secure API key handling through server-side routes
10. Type-safe implementation with TypeScript

## Project Structure

```
my-chatbot/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts        # Main chat API endpoint
│   │   │   └── health/route.ts       # Health check endpoint
│   │   ├── chat/
│   │   │   └── page.tsx             # Dedicated chat page
│   │   ├── components/
│   │   │   ├── ChatInterface.tsx    # Main chat component
│   │   │   ├── Navigation.tsx         # Site navigation
│   │   │   └── Footer.tsx           # Site footer
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx               # Root layout with navigation/footer
│   │   └── page.tsx                 # Landing page
│   ├── public/                       # Static assets
├── .env.local                      # Environment variables (API keys)
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md                       # Project documentation
├── DOCUMENTATION.md                # Detailed technical documentation
├── SUMMARY.md                     # Project summary and next steps
├── rules.md                        # Chatbot behavior rules
├── tailwind.config.ts
└── tsconfig.json
```

## Development Workflow

### Starting the Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Starting the Production Server
```bash
npm run start
```

### Linting
```bash
npm run lint
```

## API Integration Details

### OpenRouter API Endpoint
- **Base URL**: https://openrouter.ai/api/v1/chat/completions
- **Model**: deepseek/deepseek-r1:free
- **Authentication**: Bearer token in Authorization header

### Environment Variables
Create a `.env.local` file in the root directory:
```
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

## Component Architecture

### Main Components
1. **ChatInterface** (`src/app/components/ChatInterface.tsx`)
   - Handles all chat functionality
   - Manages message state and user interactions
   - Implements streaming responses
   - Provides chat history management

2. **Navigation** (`src/app/components/Navigation.tsx`)
   - Site-wide navigation between pages

3. **Footer** (`src/app/components/Footer.tsx`)
   - Informational footer with links

### Pages
1. **Landing Page** (`src/app/page.tsx`)
   - Introduction to the chatbot
   - Call-to-action to start chatting

2. **Chat Page** (`src/app/chat/page.tsx`)
   - Dedicated page for the chat interface

### API Routes
1. **Chat Endpoint** (`src/app/api/chat/route.ts`)
   - Handles chat completion requests
   - Securely manages API key authentication
   - Streams responses from OpenRouter API

2. **Health Check** (`src/app/api/health/route.ts`)
   - Simple health check endpoint

## Styling and UI

### Tailwind CSS
- Utility-first CSS framework for rapid UI development
- Responsive design with mobile-first approach
- Dark mode support through Tailwind's built-in features

### UI Components
- Message bubbles with distinct user/assistant styling
- Typing indicators during response generation
- Loading states and error handling
- Interactive elements with hover/focus states

## Data Management

### State Management
- React hooks for local component state
- localStorage for persistent chat history
- Context API for global state (if needed)

### Chat History
- Multiple chat sessions
- Automatic saving to localStorage
- Session switching and management
- Clear chat functionality

## Security Considerations

### API Key Protection
- API keys stored in environment variables
- Server-side API routes prevent client-side exposure
- Never exposed to browser/client

### Content Security
- Input sanitization
- XSS prevention through proper rendering
- Rate limiting through OpenRouter

## Deployment

### Recommended Platform
- **Vercel**: First-party support for Next.js deployments

### Environment Variables for Deployment
```
OPENROUTER_API_KEY=your_production_api_key_here
```

### Build Process
1. Install dependencies: `npm install`
2. Build application: `npm run build`
3. Start production server: `npm run start`

## Future Enhancements

Refer to `SUMMARY.md` for a comprehensive list of potential enhancements including:
- Advanced UI/UX improvements
- Extended functionality (file uploads, voice input)
- Performance optimizations
- Enterprise features
- Additional technology integrations

## Testing

### Manual Testing
1. Start development server: `npm run dev`
2. Navigate to http://localhost:3000
3. Test landing page functionality
4. Navigate to chat page
5. Send messages and verify responses
6. Test chat history management
7. Verify responsive design on different screen sizes

### Automated Testing
Consider implementing:
- Unit tests for components
- Integration tests for API routes
- End-to-end tests for user flows