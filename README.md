# Chatingo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-blue?style=for-the-badge&logo=vercel)](https://chatingo-coral.vercel.app/)

Chatingo is a simple AI chat application built with Next.js that integrates with Google's Gemini AI. This project was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- Chat interface with Google's Gemini AI
- Two chat modes:
  - Regular chat (non-streaming) - sends the message and receives a complete response
  - Streaming chat - receives the AI response in real-time as it's being generated
- Built with Next.js App Router
- Uses Geist font for modern typography

## Getting Started

### Prerequisites

- Node.js
- A Google Gemini API key

### Environment Setup

Create a `.env.local` file in the root directory with your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Technical Architecture

- **Frontend**: Built with Next.js and React
- **Backend API**: Implements two API routes:
  - `/api/chat` - Handles regular chat requests
  - `/api/chat-stream` - Implements Server-Sent Events (SSE) for streaming responses
- **AI Integration**: Uses the `@google/generative-ai` package to interact with the Gemini 2.0 Flash model

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Google Generative AI SDK](https://ai.google.dev/docs) - documentation for Google's AI models
- [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) - for understanding the streaming implementation

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
