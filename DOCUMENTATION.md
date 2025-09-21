# My Chatbot - Comprehensive Documentation

## Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Components](#components)
4. [API Integration](#api-integration)
5. [Features](#features)
6. [Installation](#installation)
7. [Configuration](#configuration)
8. [Deployment](#deployment)
9. [Customization](#customization)
10. [Troubleshooting](#troubleshooting)

## Overview

This project is a Next.js-based chatbot application that integrates with the OpenRouter API and DeepSeek's free model to provide AI-powered conversations. It features a modern UI with real-time streaming responses, markdown rendering, and syntax highlighting for code snippets.

## Architecture

The application follows a client-server architecture:

- **Frontend**: Next.js with React and TypeScript
- **Backend**: Next.js API routes for secure API key handling
- **AI Service**: OpenRouter API with DeepSeek's free model
- **Styling**: Tailwind CSS for responsive design
- **Data Persistence**: localStorage for chat history

### Project Structure
```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API route for chat completions
│   ├── chat/
│   │   └── page.tsx              # Dedicated chat page
│   ├── components/
│   │   ├── ChatInterface.tsx     # Main chat component
│   │   ├── Navigation.tsx        # Site navigation
│   │   └── Footer.tsx            # Site footer
│   ├── fonts/                    # Custom fonts
│   ├── favicon.ico               # Site favicon
│   ├── globals.css              # Global CSS styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                 # Landing page
├── public/                       # Static assets
├── .env.local                   # Environment variables
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── next.config.mjs              # Next.js configuration
├── package.json                 # Project dependencies
├── postcss.config.mjs          # PostCSS configuration
├── README.md                    # Project documentation
├── rules.md                     # Chatbot behavior rules
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## Components

### ChatInterface (`src/app/components/ChatInterface.tsx`)
The main chat component that handles:
- Message rendering with markdown and syntax highlighting
- User input and submission
- Real-time streaming responses
- Chat history management with localStorage
- Multiple chat sessions

### Navigation (`src/app/components/Navigation.tsx`)
Simple navigation bar with links to:
- Home page
- Chat page

### Footer (`src/app/components/Footer.tsx`)
Site footer with:
- Copyright information
- Links to project dependencies

### API Route (`src/app/api/chat/route.ts`)
Secure backend endpoint that:
- Handles OpenRouter API requests
- Manages authentication with API key
- Streams responses back to the client

## API Integration

### OpenRouter API
The application uses OpenRouter as a gateway to various AI models. OpenRouter provides:
- Access to multiple AI models through a single API
- Streaming responses for real-time chat experiences
- Rate limiting and usage tracking

### DeepSeek Model
The application uses DeepSeek's free model (`deepseek/deepseek-r1:free`) which provides:
- Free access to DeepSeek's R1 model
- Good performance for general-purpose tasks
- No rate limits for basic usage

### Authentication
The OpenRouter API key is stored securely in environment variables and never exposed to the client-side code.

## Features

### Real-time Chat
- Streaming responses for immediate feedback
- Typing indicators during response generation
- Smooth scrolling to latest messages

### Rich Text Formatting
- Markdown rendering for formatted text
- Syntax highlighting for code snippets
- Support for headers, lists, links, and more

### Chat History
- Multiple chat sessions
- Persistent storage using localStorage
- Ability to create, switch, and clear chats

### Responsive Design
- Works on desktop and mobile devices
- Adapts layout based on screen size
- Touch-friendly interface elements

### Type Safety
- Full TypeScript implementation
- Strict typing for all components and API interactions

## Installation

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn
- OpenRouter API key

### Steps
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd my-chatbot
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env.local` file in the root directory:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Environment Variables
Create a `.env.local` file in the root directory with the following variables:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### Customization Options
The application can be customized by modifying:
- `rules.md` - Chatbot behavior rules
- `src/app/components/ChatInterface.tsx` - Chat UI components
- `src/app/api/chat/route.ts` - API integration
- `src/app/globals.css` - Global styles
- `tailwind.config.ts` - Tailwind CSS configuration

## Deployment

### Vercel (Recommended)
1. Push your code to a GitHub repository
2. Sign up for a Vercel account
3. Create a new project and import your repository
4. Add the `OPENROUTER_API_KEY` environment variable in the project settings
5. Deploy the project

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Docker containers

## Customization

### Changing the AI Model
To use a different model, modify the `model` parameter in `src/app/api/chat/route.ts`:

```typescript
const completion = await openai.chat.completions.create({
  model: "your-desired-model", // Change this line
  messages: allMessages,
  stream: true,
});
```

### Modifying Chat Rules
Update the `SYSTEM_MESSAGE` constant in `src/app/api/chat/route.ts` to change how the AI behaves.

### Styling
Modify `src/app/globals.css` or the Tailwind classes in individual components to change the appearance.

### Adding Features
To add new features:
1. Extend the `ChatInterface` component
2. Modify the API route if needed
3. Update the UI components as necessary

## Troubleshooting

### Common Issues

#### API Key Errors
- Ensure `OPENROUTER_API_KEY` is correctly set in `.env.local`
- Verify the API key has access to the selected model
- Check that environment variables are properly loaded

#### Streaming Issues
- Check browser compatibility with ReadableStream
- Verify network connectivity to OpenRouter API
- Confirm the model supports streaming

#### Styling Problems
- Ensure Tailwind CSS is properly configured
- Check for conflicting CSS rules
- Verify responsive breakpoints

#### Performance Issues
- Check network latency to OpenRouter API
- Optimize large message rendering
- Consider pagination for long chat histories

### Debugging Tips
1. Check browser console for JavaScript errors
2. Monitor Network tab for API request/response issues
3. Verify environment variables are loaded correctly
4. Test API endpoint independently with tools like Postman

### Getting Help
If you encounter issues not covered in this documentation:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review the [OpenRouter API documentation](https://openrouter.ai/docs)
3. Examine browser console and network logs
4. Search for similar issues in community forums