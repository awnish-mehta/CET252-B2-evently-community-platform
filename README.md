# EVENTLY – CET252 Portfolio Task B2

EVENTLY is a Community Event Management System consisting of a Next.js frontend and an Express REST API backed by an SQLite database.

## Project Structure

```text
CET252/
├── API/       # Express REST API, SQLite database and API tests
├── CLIENT/    # Next.js frontend and client API tests
├── APIDOC/    # Generated API documentation
└── README.md # Project documentation
```

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS and shadcn/ui
- Node.js and Express.js
- SQLite
- Vitest
- APIDoc
- Git and GitHub

## Prerequisites

- Node.js 20 or later
- npm
- pnpm

## 1. Start the Backend API

Open a terminal from the project root:

```bash
cd API
npm install
npm start
```

The API runs at:

http://localhost:4000

## 2. Start the Frontend

Open another terminal from the project root:

```bash
cd CLIENT
pnpm install
pnpm dev
```

Open the application at:

http://localhost:3000

Make sure the backend API is running before using the frontend.

## 3. Run Backend Tests

From the project root:

```bash
cd API
npm test
```

## 4. Run Frontend Tests

From the project root:

```bash
cd CLIENT
pnpm test
```

## 5. Generate API Documentation

From the project root:

```bash
cd API
npm run docs
```

The generated documentation is stored in the `APIDOC/` directory.

Open `APIDOC/index.html` in a browser to view the API documentation.

## Database

The backend uses SQLite. The database file is located at `API/events.db` and contains 20 sample event records.

## Version Control

The complete project is maintained in a single Git repository.

The repository preserves the API and CLIENT development commit histories, including the API validation feature work.

GitHub Repository:

https://github.com/awnish-mehta/CET252-B2-evently-community-platform

## Author

Awnish Mehta

CET252 Agile and DevOps – Portfolio Task B2