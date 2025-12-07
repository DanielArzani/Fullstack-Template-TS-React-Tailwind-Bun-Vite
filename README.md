# Fullstack Template – TS, React, Tailwind, Bun, Vite

A modern fullstack template built with a Bun-powered monorepo, featuring a React/Vite client and a TypeScript Express backend.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Development](#development)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [Styling-Tailwind--shadcnui](#styling-tailwind--shadcnui)
- [Formatting--git-hooks](#formatting--git-hooks)
- [Environment-variables](#environment-variables)

---

## Features

- Bun-powered monorepo with shared workspace dependencies
- React + Vite frontend with fast HMR
- Express backend using TypeScript
- Proxy configuration for API access during development
- Tailwind CSS for utility-first styling
- shadcn/ui for accessible component primitives
- Prettier for consistent formatting
- Husky + lint-staged for automated pre-commit formatting
- Environment variable support with `dotenv`

---

## Tech Stack

- **Bun** – Runtime and workspace manager
- **React + Vite** – Frontend tooling
- **TypeScript** – Shared typing across client and server
- **Express** – Backend API
- **Tailwind CSS** – Styling
- **shadcn/ui** – Component library
- **Prettier** – Code formatting
- **Husky + lint-staged** – Git hooks and staged formatting
- **dotenv** – Environment variables

---

## Installation

### Prerequisites

- Bun installed — https://bun.sh/docs/installation
- Git installed

### Clone the template

\`\`\`bash
git clone <your-repo-url> fullstack-template
cd fullstack-template
\`\`\`

### Install dependencies

\`\`\`bash
bun install
\`\`\`

---

## Development

\`\`\`bash
bun run start
\`\`\`

Backend: http://localhost:3000  
Frontend: http://localhost:5173

---

## Frontend Setup

Located in \`packages/client\`.

Vite proxy example:

\`\`\`js
server: {
proxy: {
"/api": "http://localhost:3000"
}
}
\`\`\`

---

## Backend Setup

Located in \`packages/server\`.

Example route:

\`\`\`ts
app.get("/api/hello", (req, res) => {
res.json({ message: "Hello from the server" });
});
\`\`\`

Environment loading:

\`\`\`ts
import dotenv from "dotenv";
dotenv.config();
\`\`\`

---

## Styling: Tailwind & shadcn/ui

Components live under:

\`\`\`
packages/client/src/components/ui/
\`\`\`

---

## Formatting & Git Hooks

lint-staged example:

\`\`\`json
{
"\*.{ts,tsx,js,jsx,css}": ["prettier --write"]
}
\`\`\`

---

## Environment Variables

\`\`\`
PORT=3000
API_KEY=example
\`\`\`

Loaded using:

\`\`\`ts
dotenv.config();
\`\`\`
