import type { Event, EventFormData } from "@/types/event"

const API_URL = "http://localhost:4000/api/events"

export async function getEvents(): Promise<Event[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to load events")
  }

  return response.json()
}

export async function createEvent(form: EventFormData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...form,
      capacity: Number(form.capacity),
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || "Unable to create event")
  }

  return data
}

export async function updateEvent(id: number, form: EventFormData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...form,
      capacity: Number(form.capacity),
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || "Unable to update event")
  }

  return data
}

export async function deleteEvent(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || "Unable to delete event")
  }

  return data
}