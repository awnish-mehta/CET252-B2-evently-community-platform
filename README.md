# EVENTLY – CET252 Portfolio Task B2

EVENTLY is a Community Event Management System consisting of a Next.js frontend and an Express REST API using an SQLite database.

## Project structure

- `API/` – Express REST API, SQLite database and API tests
- `CLIENT/` – Next.js frontend and client API tests
- `APIDOC/` – Generated API documentation

## Prerequisites

- Node.js 20 or later
- npm
- pnpm

## 1. Start the backend API

Open a terminal:

    cd API
    npm install
    npm start

The API runs at http://localhost:4000.

## 2. Start the frontend

Open another terminal:

    cd CLIENT
    pnpm install
    pnpm dev

Open http://localhost:3000.

## 3. Run backend tests

    cd API
    npm test

## 4. Run frontend tests

    cd CLIENT
    pnpm test

## 5. Generate API documentation

    cd API
    npm run docs

The generated documentation is stored in `APIDOC/`. Open `APIDOC/index.html` in a browser to view it.

## Database

The API uses SQLite. Its database file is `API/events.db`, containing 20 sample event records.

## Git repositories

The API and CLIENT folders each contain their own Git repository and commit history.

## Author

Awnish Mehta

CET252 Agile and DevOps – Portfolio Task B2
