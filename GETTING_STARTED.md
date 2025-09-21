# Getting Started with My Chatbot

## Prerequisites

Before you begin, make sure you have the following installed:
- Node.js (version 18 or higher)
- npm (comes with Node.js) or yarn

## Initial Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd my-chatbot
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   
   Create a `.env.local` file in the root directory with your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```
   
   You can get your API key from [OpenRouter](https://openrouter.ai/keys).

## Running the Application

### Development Mode
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Production Build
```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint to check for code issues
- `npm run test:api` - Tests the API endpoint (requires server to be running)
- `npm run health` - Checks the health endpoint (Unix-like systems with jq)

## Project Structure

```
my-chatbot/
├── src/
│   ├── app/                   # Next.js app directory
│   │   ├── api/               # API routes
│   │   ├── chat/              # Chat page
│   │   ├── components/        # Reusable components
│   │   └── ...                # Other pages
│   └── ...                    # Other source files
├── .env.local                # Environment variables (not in repo)
├── package.json              # Project dependencies and scripts
└── ...                       # Configuration files
```

## Key Features

1. **Real-time Chat**: Streaming responses from the AI
2. **Rich Text**: Markdown rendering with syntax highlighting
3. **Chat History**: Multiple sessions with localStorage persistence
4. **Responsive Design**: Works on desktop and mobile devices
5. **Type Safety**: Full TypeScript implementation

## Customization

### Changing the AI Model

To use a different model:
1. Edit `src/app/api/chat/route.ts`
2. Change the `model` parameter in the OpenAI client configuration
3. Update the `.env.local` file if needed

### Styling

Modify the Tailwind CSS classes in the components or update the global styles in `src/app/globals.css`.

## Troubleshooting

### API Key Issues
- Ensure `OPENROUTER_API_KEY` is correctly set in `.env.local`
- Verify the API key has access to the selected model
- Restart the development server after updating environment variables

### Dependency Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Port Conflicts
- The app runs on port 3000 by default
- Change the port with `npm run dev -- -p 3001`

## Deployment

### Vercel (Recommended)
1. Push your code to a GitHub repository
2. Create a new project on [Vercel](https://vercel.com/)
3. Import your repository
4. Add your `OPENROUTER_API_KEY` as an environment variable in the project settings
5. Deploy!

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Docker containers

## Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenRouter Documentation](https://openrouter.ai/docs)
- [DeepSeek Documentation](https://deepseek.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

Enjoy building with your new chatbot!