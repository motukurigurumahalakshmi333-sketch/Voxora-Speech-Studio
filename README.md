# Voxora — Text-to-Speech Studio

A text-to-speech web app with a redesigned interface and a Node.js backend powered by Google Cloud Text-to-Speech.

## Features
- Convert up to 500 characters into speech.
- English, Hindi, Gujarati, Marathi, and Spanish.
- Load available voices for the selected language.
- Play generated audio and download it as MP3.

## Requirements
- Node.js and npm
- Google Cloud project with Cloud Text-to-Speech API enabled
- Google Cloud Application Default Credentials (ADC) or a securely attached service identity

## Run locally
1. In Terminal, open the `server` folder:
   ```bash
   cd server
   npm install
   ```
2. Configure local Google Cloud ADC using your approved Google Cloud account:
   ```bash
   gcloud auth application-default login
   ```
3. Start the backend:
   ```bash
   npm start
   ```
4. Open a second Terminal window, go to the project's `client` folder, and start the frontend:
   ```bash
   cd client
   python3 -m http.server 5175
   ```
5. Visit http://localhost:5175

Backend URL: http://localhost:5002. Change `client/config.js` when deploying to another backend URL.

## API
- `GET /api/health`
- `GET /api/voices?language=English`
- `POST /api/tts` with JSON `{ "text": "Hello", "language": "English", "voiceName": "" }`

## Security
Never commit credential files, service-account keys, access tokens, or `.env` secrets. For production, use a securely attached runtime service identity or Workload Identity Federation.
