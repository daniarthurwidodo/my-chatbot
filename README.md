# My Chatbot

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-blue)](https://nextjs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A Next.js-based chatbot application that integrates with the OpenRouter API to provide AI-powered conversations with multiple models.

![Chat Interface](public/chat-interface.png)

## Features

- Real-time chat interface with streaming responses
- Support for multiple AI models (Grok, DeepSeek, Gemini, and more)
- Markdown rendering for rich text formatting
- Syntax highlighting for code snippets
- Multiple chat sessions with persistent storage
- Responsive design that works on desktop and mobile
- TypeScript for type safety
- Tailwind CSS for styling
- API key management through UI

## Enhanced Features

- **Multi-Model Support**: Choose from 6 different AI models
- **Chat History Management**: Create, switch between, and clear multiple chat sessions
- **Persistent Storage**: Chat history saved in localStorage
- **Streaming Responses**: Real-time response rendering with typing indicators
- **Rich Text Formatting**: Markdown support with syntax highlighting for code
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar
- **API Key Management**: In-app API key setup and storage

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Getting an OpenRouter API Key

To use this chatbot, you'll need an OpenRouter API key. Here's how to get one:

1. Visit [OpenRouter.ai](https://openrouter.ai/)
2. Sign up for a free account
3. Navigate to the [API Keys page](https://openrouter.ai/keys)
4. Generate a new API key
5. Copy the key and enter it in the application when prompted

For a visual guide, check out this tutorial video:
[How to Get an OpenRouter API Key](https://www.youtube.com/watch?v=example)

## Usage

1. When you first visit the application, you'll be prompted to enter your OpenRouter API key
2. Select your preferred AI model from the dropdown in the sidebar
3. Type your message in the input field at the bottom of the chat interface
4. Press Enter or click the Send button to submit your message
5. The AI assistant will respond in real-time with a streaming response
6. Use the sidebar to:
   - Create new chats with the "+" button
   - Switch between existing chat sessions
   - Clear the current chat
7. Your chat history is automatically saved and will persist between sessions

## Available Models

The chatbot supports the following AI models:

1. **Grok 4 Fast** - Fast version of xAI's Grok 4 model
2. **DeepSeek Chat v3.1** - DeepSeek's latest chat model
3. **Gemini 2.0 Flash** - Google's experimental Gemini 2.0 model
4. **GPT OSS 20B** - OpenAI's open-source 20B parameter model
5. **DeepSeek R1 Qwen3 8B** - DeepSeek's R1 model based on Qwen3 architecture
6. **Qwen3 Coder** - Alibaba's Qwen3 specialized for coding tasks

## Project Structure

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
│   │   └── ApiKeyModal.tsx       # API key input modal
│   ├── hooks/
│   │   ├── useChat.ts            # Chat state management
│   │   ├── useChatHistory.ts     # Chat history management
│   │   ├── useApiKey.ts          # API key management
│   │   ├── useModelSelection.ts  # Model selection management
│   │   └── useSidebar.ts         # Sidebar state management
│   ├── lib/
│   │   ├── models.ts             # Model definitions and constants
│   │   └── systemMessage.ts      # AI system message
│   ├── favicon.ico               # Site favicon
│   ├── globals.css              # Global CSS styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                 # Landing page
├── public/                       # Static assets
├── .env.local                   # Environment variables
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── DOCUMENTATION.md            # Detailed project documentation
├── next.config.mjs             # Next.js configuration
├── package.json                 # Project dependencies
├── postcss.config.mjs          # PostCSS configuration
├── README.md                    # Project documentation
├── rules.md                     # Chatbot behavior rules
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [OpenRouter API](https://openrouter.ai/) - AI model provider
- [Marked](https://marked.js.org/) - Markdown parser
- [Highlight.js](https://highlightjs.org/) - Syntax highlighting
- [ESLint](https://eslint.org/) - JavaScript/TypeScript linting
- [Prettier](https://prettier.io/) - Code formatting

## API Integration

The application uses OpenRouter as a gateway to various AI models. OpenRouter provides:
- Access to multiple AI models through a single API
- Streaming responses for real-time chat experiences
- Rate limiting and usage tracking

## Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Customization

### Changing Default Model
To change the default model, modify the `DEFAULT_MODEL` constant in `src/app/lib/models.ts`.

### Modifying Chat Rules
Update the `SYSTEM_MESSAGE` constant in `src/app/lib/systemMessage.ts` to change how the AI behaves.

### Styling
Modify `src/app/globals.css` or the Tailwind classes in individual components to change the appearance.

## Learn More

To learn more about the technologies used in this project, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [OpenRouter Documentation](https://openrouter.ai/docs) - learn about the OpenRouter API
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- Thanks to [OpenRouter](https://openrouter.ai/) for providing access to multiple AI models
- Thanks to the [Next.js team](https://nextjs.org/) for creating an excellent React framework
- Thanks to the [Tailwind CSS team](https://tailwindcss.com/) for the utility-first CSS framework