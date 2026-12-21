# Tanmay's 3D Portfolio

An interactive 3D developer portfolio built with **React**, **TypeScript**, **Three.js**, **React Three Fiber**, and **Vite**, featuring scroll-driven animations and a 3D scene overlay.

## Project Structure

```text
portfolio-tanmay-1/
├── components/
│   ├── Experience.tsx   # Three.js / React Three Fiber 3D scene
│   └── Overlay.tsx      # HTML content overlay synced with scroll
├── App.tsx              # Root app composition
├── constants.ts         # Portfolio content & configuration
├── types.ts             # Shared TypeScript types
├── index.html
├── index.tsx
├── vite.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)

### Run Locally

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- **React 19**, **TypeScript 5.8**, **Vite 6**
- **Three.js**, **@react-three/fiber**, **@react-three/drei**
- **Lucide Icons**
