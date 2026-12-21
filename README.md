# EVENTLY – Community Event Management System

EVENTLY is a community event management application built with Next.js, TypeScript and an Express REST API backed by SQLite.

## Technologies
- Next.js 16
- React 19 and TypeScript
- Tailwind CSS and shadcn/ui
- Express.js and Node.js
- SQLite
- Vitest

## Prerequisites
- Node.js 20 or later
- pnpm

## Installation

    pnpm install

## Run the frontend

First, start the backend API in a separate terminal (see `../API/README.md`).

Then run:

    pnpm dev

Open http://localhost:3000.

## Tests

Run the client API integration tests:

    pnpm test

Run TypeScript checks:

    pnpm typecheck

Run linting:

    pnpm lint

## API connection

The frontend communicates with the Express API at:

http://localhost:4000/api/events

## Project structure

- `app/` – Next.js application routes and layout
- `components/` – Event dashboard and UI components
- `lib/api.ts` – API communication functions
- `tests/` – Client API tests
- `types/` – TypeScript types

## Author
Awnish Mehta

CET252 Agile and DevOps – Portfolio Task B2
