# CET252 Events CRUD API

## Description
A RESTful Events API developed using Node.js, Express.js and SQLite for the CET252 Agile and DevOps assignment.

## Technologies
- Node.js
- Express.js
- SQLite3
- APIDoc

## Installation

```bash
npm install
```

## Run the API

```bash
npm start
```

The API runs at:

`http://localhost:4000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Retrieve all events |
| GET | `/api/events/:id` | Retrieve one event |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

## Generate Documentation

```bash
npm run docs
```

Generated documentation is available in the `../APIDOC` directory.

## Database

SQLite database: `events.db`

The database contains 20 sample event records.

## Author
Awnish Mehta