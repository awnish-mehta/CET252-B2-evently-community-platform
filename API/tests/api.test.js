
const { test, before, after } = require("node:test")
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")

const BASE_URL = "http://localhost:4000"

let server

before(async () => {
  server = spawn(process.execPath, ["src/server.js"], {
    cwd: process.cwd(),
    stdio: "ignore",
  })

  let ready = false

  for (let i = 0; i < 30; i++) {
    try {
      const response = await fetch(BASE_URL)
      if (response.ok) {
        ready = true
        break
      }
    } catch {}

    await new Promise(resolve => setTimeout(resolve, 500))
  }

  if (!ready) {
    throw new Error("API server failed to start.")
  }
})

after(() => {
  if (server) server.kill()
})

test("Events API integration tests", async t => {
  let createdEventId

  await t.test("GET / returns API status", async () => {
    const response = await fetch(BASE_URL)
    const data = await response.json()

    assert.equal(response.status, 200)
    assert.equal(data.status, "Running")
  })

  await t.test("GET /api/events returns at least 20 events", async () => {
    const response = await fetch(`${BASE_URL}/api/events`)
    const data = await response.json()

    assert.equal(response.status, 200)
    assert.ok(Array.isArray(data))
    assert.ok(data.length >= 20)
  })

  await t.test("GET /api/events/:id returns an existing event", async () => {
    const response = await fetch(`${BASE_URL}/api/events/1`)
    const data = await response.json()

    assert.equal(response.status, 200)
    assert.equal(data.id, 1)
  })

  await t.test("GET with invalid ID returns 400", async () => {
    const response = await fetch(`${BASE_URL}/api/events/abc`)

    assert.equal(response.status, 400)
  })

  await t.test("GET with missing event returns 404", async () => {
    const response = await fetch(`${BASE_URL}/api/events/999999`)
    assert.equal(response.status, 404)
  })

  await t.test("POST creates a new event", async () => {
    const response = await fetch(`${BASE_URL}/api/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Automated Test Event",
        description: "Created during API integration testing.",
        eventDate: "2027-05-15",
        eventTime: "14:30",
        capacity: 100,
      }),
    })

    const data = await response.json()

    assert.equal(response.status, 201)
    assert.equal(data.name, "Automated Test Event")

    createdEventId = data.id
  })

  await t.test("GET retrieves the newly created event", async () => {
    assert.ok(createdEventId)

    const response = await fetch(
      `${BASE_URL}/api/events/${createdEventId}`
    )
    const data = await response.json()

    assert.equal(response.status, 200)
    assert.equal(data.id, createdEventId)
  })

  await t.test("PUT updates an existing event", async () => {
    const response = await fetch(
      `${BASE_URL}/api/events/${createdEventId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Updated Automated Test Event",
          description: "Updated during API integration testing.",
          eventDate: "2027-05-20",
          eventTime: "15:30",
          capacity: 150,
        }),
      }
    )

    const data = await response.json()

    assert.equal(response.status, 200)
    assert.equal(data.name, "Updated Automated Test Event")
    assert.equal(data.capacity, 150)
  })

  await t.test("POST with invalid data returns 400", async () => {
    const response = await fetch(`${BASE_URL}/api/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "",
        description: "",
        eventDate: "2027-02-30",
        eventTime: "25:90",
        capacity: -5,
      }),
    })

    const data = await response.json()

    assert.equal(response.status, 400)
    assert.ok(data.details)
  })

  await t.test("DELETE removes the test event", async () => {
    const response = await fetch(
      `${BASE_URL}/api/events/${createdEventId}`,
      { method: "DELETE" }
    )

    assert.equal(response.status, 200)
  })

  await t.test("GET deleted event returns 404", async () => {
    const response = await fetch(
      `${BASE_URL}/api/events/${createdEventId}`
    )

    assert.equal(response.status, 404)
  })
})
