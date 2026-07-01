# LittleLearn 🎓

A full-stack kids learning app teaching basic **letters (A–Z)** and **numbers (0–9)** with phonics, emoji, fun facts, and an interactive quiz.

## Architecture

```text
littlelearn/
├── backend/    # Node.js + Express REST API (port 3001)
├── web/        # Next.js 14 App Router + Tailwind CSS (port 3000)
└── mobile/     # React Native Expo app
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend API | Node.js, Express.js, CORS |
| Web App | Next.js 14+ App Router, TypeScript, Tailwind CSS |
| Mobile App | React Native, Expo, expo-router, TypeScript |

## Features

- 📚 **Learn Letters** — A–Z with phonetics, example words, emoji & fun facts
- 🔢 **Learn Numbers** — 0–9 with counting items & fun facts
- 🧠 **Interactive Quiz** — Emoji identification & letter/number matching
- 📱 **Cross-platform** — Web + iOS/Android all hitting the same API

## Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

API runs at http://localhost:3001

### 2. Start the Web App

```bash
cd web
npm install
npm run dev
```

Web runs at http://localhost:3000

### 3. Start the Mobile App

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go.

### 4. (Optional) Running on a Physical Device

When using a real phone, `localhost` refers to the device itself — not your Mac. Create a `mobile/.env` file pointing to your Mac's local network IP:

```bash
# mobile/.env
EXPO_PUBLIC_API_URL=http://192.168.x.x:3001
```

Find your Mac's IP in **System Settings → Wi-Fi → Details**. Then restart Expo.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/letters` | All 26 letters |
| GET | `/api/letters/:id` | Single letter (for example `/api/letters/A`) |
| GET | `/api/numbers` | All 10 numbers (0–9) |
| GET | `/api/numbers/:id` | Single number (for example `/api/numbers/5`) |
| GET | `/api/quiz` | Random quiz question |
| GET | `/api/quiz?type=letter` | Letter-specific quiz |
| GET | `/api/quiz?type=number` | Number-specific quiz |
