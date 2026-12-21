
import { describe, it, expect, vi, afterEach } from "vitest"
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../lib/api"

const mockEvent = {
  id: 1,
  name: "Community Meetup",
  description: "A community networking event",
  eventDate: "2027-05-15",
  eventTime: "14:30",
  capacity: 100,
  imageUrl: null,
  status: "active",
}

const mockForm = {
  name: "Community Meetup",
  description: "A community networking event",
  eventDate: "2027-05-15",
  eventTime: "14:30",
  capacity: "100",
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe("Client API integration", () => {
  it("fetches all events successfully", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [mockEvent],
      })
    )

    const events = await getEvents()

    expect(events).toHaveLength(1)
    expect(events[0].name).toBe("Community Meetup")
  })

  it("throws an error when fetching events fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false })
    )

    await expect(getEvents()).rejects.toThrow(
      "Failed to load events"
    )
  })

  it("creates an event successfully", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockEvent,
    })

    vi.stubGlobal("fetch", fetchMock)

    const result = await createEvent(mockForm)

    expect(result.name).toBe("Community Meetup")
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/events",
      expect.objectContaining({
        method: "POST",
      })
    )

    const requestBody = JSON.parse(
      fetchMock.mock.calls[0][1].body
    )

    expect(requestBody.capacity).toBe(100)
  })

  it("handles event creation errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Invalid event details." }),
      })
    )

    await expect(createEvent(mockForm)).rejects.toThrow(
      "Invalid event details."
    )
  })

  it("updates an event successfully", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockEvent,
        name: "Updated Meetup",
      }),
    })

    vi.stubGlobal("fetch", fetchMock)

    const result = await updateEvent(1, mockForm)

    expect(result.name).toBe("Updated Meetup")
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/events/1",
      expect.objectContaining({
        method: "PUT",
      })
    )
  })

  it("handles event update errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Unable to update event" }),
      })
    )

    await expect(updateEvent(1, mockForm)).rejects.toThrow(
      "Unable to update event"
    )
  })

  it("deletes an event successfully", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        message: "Event deleted successfully.",
      }),
    })

    vi.stubGlobal("fetch", fetchMock)

    const result = await deleteEvent(1)

    expect(result.message).toBe("Event deleted successfully.")
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/events/1",
      { method: "DELETE" }
    )
  })

  it("handles event deletion errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Event not found." }),
      })
    )

    await expect(deleteEvent(1)).rejects.toThrow(
      "Event not found."
    )
  })
})
