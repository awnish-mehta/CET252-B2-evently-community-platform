
const express = require("express")
const cors = require("cors")
const db = require("./database")

const app = express()
const PORT = 4000

app.use(cors())
app.use(express.json())

// Validate event ID
function isValidId(id) {
  return (
    typeof id === "string" &&
    /^\d+$/.test(id) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0
  )
}

// Validate date (YYYY-MM-DD)
function isValidDate(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false
  }

  const parsed = new Date(`${date}T00:00:00Z`)

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  )
}

// Validate time (HH:MM)
function isValidTime(time) {
  return (
    typeof time === "string" &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
  )
}

// Validate event details
function validateEvent(data) {
  const body =
    data && typeof data === "object" && !Array.isArray(data)
      ? data
      : {}

  const { name, description, eventDate, eventTime, capacity } = body

  const errors = {}

  // Validate event name
  if (typeof name !== "string" || !name.trim()) {
    errors.name = "Event name is required."
  } else if (name.trim().length > 100) {
    errors.name = "Event name cannot exceed 100 characters."
  }

  // Validate description
  if (typeof description !== "string" || !description.trim()) {
    errors.description = "Event description is required."
  } else if (description.trim().length > 500) {
    errors.description = "Description cannot exceed 500 characters."
  }

  // Validate date
  if (!isValidDate(eventDate)) {
    errors.eventDate = "A valid event date is required (YYYY-MM-DD)."
  }

  // Validate time
  if (!isValidTime(eventTime)) {
    errors.eventTime = "A valid event time is required (HH:MM)."
  }

  // Validate capacity
  if (!Number.isInteger(capacity) || capacity < 1) {
    errors.capacity = "Capacity must be a positive whole number."
  }

  return errors
}

// GET - API status
app.get("/", (req, res) => {
  res.json({
    message: "CET252 Events API",
    status: "Running",
  })
})

/**
 * @api {get} /api/events Get all events
 * @apiName GetEvents
 * @apiGroup Events
 *
 * @apiSuccess {Object[]} events List of events.
 * @apiSuccess {Number} events.id Event ID.
 * @apiSuccess {String} events.name Event name.
 * @apiSuccess {String} events.description Event description.
 * @apiSuccess {String} events.eventDate Event date.
 * @apiSuccess {String} events.eventTime Event time.
 * @apiSuccess {Number} events.capacity Event capacity.
 * @apiSuccess {String} [events.imageUrl] Event image URL.
 * @apiSuccess {String} events.status Event status.
 */
app.get("/api/events", (req, res) => {
  db.all("SELECT * FROM events ORDER BY eventDate", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Unable to retrieve events." })
    }

    res.json(rows)
  })
})

/**
 * @api {get} /api/events/:id Get event by ID
 * @apiName GetEvent
 * @apiGroup Events
 *
 * @apiParam {Number} id Event ID.
 *
 * @apiSuccess {Object} event Event details.
 * @apiError (400) {Object} BadRequest Invalid event ID.
 * @apiError (404) {Object} NotFound Event not found.
 */
app.get("/api/events/:id", (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: "Invalid event ID." })
  }

  db.get("SELECT * FROM events WHERE id = ?", [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Unable to retrieve event." })
    }

    if (!row) {
      return res.status(404).json({ error: "Event not found." })
    }

    res.json(row)
  })
})

/**
 * @api {post} /api/events Create an event
 * @apiName CreateEvent
 * @apiGroup Events
 *
 * @apiBody {String} name Event name.
 * @apiBody {String} description Event description.
 * @apiBody {String} eventDate Event date.
 * @apiBody {String} eventTime Event time.
 * @apiBody {Number} capacity Event capacity.
 * @apiBody {String} [imageUrl] Event image URL.
 *
 * @apiSuccess (201) {Object} event Created event.
 * @apiError (400) {Object} BadRequest Invalid event details.
 */
app.post("/api/events", (req, res) => {
  const errors = validateEvent(req.body)

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      error: "Invalid event details.",
      details: errors,
    })
  }

  const {
    name,
    description,
    eventDate,
    eventTime,
    capacity,
    imageUrl,
  } = req.body

  const cleanName = name.trim()
  const cleanDescription = description.trim()

  const sql = `
    INSERT INTO events (name, description, eventDate, eventTime, capacity, imageUrl)
    VALUES (?, ?, ?, ?, ?, ?)
  `

  db.run(
    sql,
    [
      cleanName,
      cleanDescription,
      eventDate,
      eventTime,
      capacity,
      imageUrl || null,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Unable to create event." })
      }

      db.get(
        "SELECT * FROM events WHERE id = ?",
        [this.lastID],
        (getErr, row) => {
          if (getErr) {
            return res.status(500).json({
              error: "Event created, but unable to retrieve it.",
            })
          }

          res.status(201).json(row)
        }
      )
    }
  )
})

/**
 * @api {put} /api/events/:id Update an event
 * @apiName UpdateEvent
 * @apiGroup Events
 *
 * @apiParam {Number} id Event ID.
 * @apiBody {String} name Event name.
 * @apiBody {String} description Event description.
 * @apiBody {String} eventDate Event date.
 * @apiBody {String} eventTime Event time.
 * @apiBody {Number} capacity Event capacity.
 * @apiBody {String} [imageUrl] Event image URL.
 * @apiBody {String} [status] Event status.
 *
 * @apiSuccess {Object} event Updated event.
 * @apiError (400) {Object} BadRequest Invalid event details or ID.
 * @apiError (404) {Object} NotFound Event not found.
 */
app.put("/api/events/:id", (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: "Invalid event ID." })
  }

  const errors = validateEvent(req.body)

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      error: "Invalid event details.",
      details: errors,
    })
  }

  const {
    name,
    description,
    eventDate,
    eventTime,
    capacity,
    imageUrl,
    status,
  } = req.body

  const cleanName = name.trim()
  const cleanDescription = description.trim()

  const sql = `
    UPDATE events
    SET name = ?, description = ?, eventDate = ?, eventTime = ?,
        capacity = ?, imageUrl = ?, status = ?
    WHERE id = ?
  `

  db.run(
    sql,
    [
      cleanName,
      cleanDescription,
      eventDate,
      eventTime,
      capacity,
      imageUrl || null,
      status || "active",
      req.params.id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Unable to update event." })
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "Event not found." })
      }

      db.get(
        "SELECT * FROM events WHERE id = ?",
        [req.params.id],
        (getErr, row) => {
          if (getErr) {
            return res.status(500).json({
              error: "Event updated, but unable to retrieve it.",
            })
          }

          res.json(row)
        }
      )
    }
  )
})

/**
 * @api {delete} /api/events/:id Delete an event
 * @apiName DeleteEvent
 * @apiGroup Events
 *
 * @apiParam {Number} id Event ID.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiError (400) {Object} BadRequest Invalid event ID.
 * @apiError (404) {Object} NotFound Event not found.
 */
app.delete("/api/events/:id", (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: "Invalid event ID." })
  }

  db.run(
    "DELETE FROM events WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Unable to delete event." })
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "Event not found." })
      }

      res.json({ message: "Event deleted successfully." })
    }
  )
})

// Handle invalid JSON request bodies
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON request body." })
  }

  next(err)
})

// Start server
app.listen(PORT, () => {
  console.log(`Events API running at http://localhost:${PORT}`)
})
