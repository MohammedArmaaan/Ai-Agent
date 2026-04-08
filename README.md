# Lumina Chat - AI Chatbot

A modern, attractive, and fully functional AI chatbot web application built with React, Express, and Gemini AI.

## Features
- 🚀 **Real-time AI Responses**: Powered by Google Gemini 3 Flash.
- 🎨 **Modern UI**: Sleek, responsive interface with smooth animations.
- 🌙 **Dark Mode**: Seamless transition between light and dark themes.
- 📝 **Markdown Support**: Beautifully rendered code blocks and formatting.
- 📂 **Chat History**: Persistent sessions saved to local storage.
- 📱 **Responsive**: Works perfectly on mobile and desktop.
- 🛠️ **Full-Stack**: Express backend serving a Vite-powered React frontend.

## Tech Stack
- **Frontend**: React 19, Tailwind CSS 4, Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **AI**: Google Gemini API (@google/genai).

## Setup Guide

### 1. Prerequisites
- Node.js (v18+)
- NPM or Yarn

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory (or use the one provided in AI Studio):
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Running the App
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### 5. Building for Production
```bash
npm run build
npm start
```

## Project Structure
- `src/`: Frontend React code.
  - `components/`: Reusable UI components.
  - `services/`: AI API integration.
  - `lib/`: Utility functions.
- `server.ts`: Express backend entry point.
- `metadata.json`: App metadata for AI Studio.
