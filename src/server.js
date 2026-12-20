
const express = require("express")
const cors = require("cors")
const db = require("./database")

const app = express()
const PORT = 4000

app.use(cors())
app.use(express.json())

// GET - API status
app.get("/", (req, res) => {
  res.json({ message: "CET252 Events API", status: "Running" })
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
    if (err) return res.status(500).json({ error: err.message })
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
 * @apiError (404) {Object} NotFound Event not found.
 */
app.get("/api/events/:id", (req, res) => {
  db.get("SELECT * FROM events WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    if (!row) return res.status(404).json({ error: "Event not found" })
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
  const { name, description, eventDate, eventTime, capacity, imageUrl } = req.body

  if (
  typeof name !== "string" || !name.trim() ||
  typeof description !== "string" || !description.trim() ||
  typeof eventDate !== "string" || !eventDate.trim() ||
  typeof eventTime !== "string" || !eventTime.trim() ||
  !Number.isInteger(capacity) || capacity < 1
) {
  return res.status(400).json({
    error: "Name, description, date, time and a positive integer capacity are required"
  })
}

  const sql = `
    INSERT INTO events (name, description, eventDate, eventTime, capacity, imageUrl)
    VALUES (?, ?, ?, ?, ?, ?)
  `

  db.run(sql, [name, description, eventDate, eventTime, capacity, imageUrl || null], function (err) {
    if (err) return res.status(500).json({ error: err.message })

    db.get("SELECT * FROM events WHERE id = ?", [this.lastID], (getErr, row) => {
      if (getErr) return res.status(500).json({ error: getErr.message })
      res.status(201).json(row)
    })
  })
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
 * @apiError (404) {Object} NotFound Event not found.
 */
app.put("/api/events/:id", (req, res) => {
  const { name, description, eventDate, eventTime, capacity, imageUrl, status } = req.body

  if (
  typeof name !== "string" || !name.trim() ||
  typeof description !== "string" || !description.trim() ||
  typeof eventDate !== "string" || !eventDate.trim() ||
  typeof eventTime !== "string" || !eventTime.trim() ||
  !Number.isInteger(capacity) || capacity < 1
) {
  return res.status(400).json({
    error: "Name, description, date, time and a positive integer capacity are required"
  })
}

  const sql = `
    UPDATE events
    SET name = ?, description = ?, eventDate = ?, eventTime = ?,
        capacity = ?, imageUrl = ?, status = ?
    WHERE id = ?
  `

  db.run(sql, [name, description, eventDate, eventTime, capacity, imageUrl || null, status || "active", req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message })
    if (this.changes === 0) return res.status(404).json({ error: "Event not found" })

    db.get("SELECT * FROM events WHERE id = ?", [req.params.id], (getErr, row) => {
      if (getErr) return res.status(500).json({ error: getErr.message })
      res.json(row)
    })
  })
})

/**
 * @api {delete} /api/events/:id Delete an event
 * @apiName DeleteEvent
 * @apiGroup Events
 *
 * @apiParam {Number} id Event ID.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiError (404) {Object} NotFound Event not found.
 */
app.delete("/api/events/:id", (req, res) => {
  db.run("DELETE FROM events WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message })
    if (this.changes === 0) return res.status(404).json({ error: "Event not found" })
    res.json({ message: "Event deleted successfully" })
  })
})

app.listen(PORT, () => {
  console.log(`Events API running at http://localhost:${PORT}`)
})
