
"use client"

import { useEffect, useState } from "react"
import { CalendarDays, Clock3, Users, X } from "lucide-react"

import type { Event, EventFormData } from "@/types/event"

type EventFormProps = {
  isOpen: boolean
  editingEvent: Event | null
  onClose: () => void
  onSubmit: (form: EventFormData) => Promise<void>
}

const initialForm: EventFormData = {
  name: "",
  description: "",
  eventDate: "",
  eventTime: "",
  capacity: "",
}

export default function EventForm({
  isOpen,
  editingEvent,
  onClose,
  onSubmit,
}: EventFormProps) {
  const [form, setForm] = useState<EventFormData>(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [errors, setErrors] = useState<
  Partial<Record<keyof EventFormData, string>>
>({})

  useEffect(() => {
    if (editingEvent) {
      setForm({
        name: editingEvent.name,
        description: editingEvent.description,
        eventDate: editingEvent.eventDate,
        eventTime: editingEvent.eventTime,
        capacity: String(editingEvent.capacity),
      })
    } else {
      setForm(initialForm)
    }
  }, [editingEvent, isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSubmitting) {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [isOpen, isSubmitting, onClose])

  if (!isOpen) return null

  function handleChange(field: keyof EventFormData, value: string) {
  setForm((previous) => ({
    ...previous,
    [field]: value,
  }))

  setErrors((previous) => ({
    ...previous,
    [field]: "",
  }))
}

function validateForm() {
  const newErrors: Partial<Record<keyof EventFormData, string>> = {}

  if (!form.name.trim()) {
    newErrors.name = "Event name is required."
  }

  if (!form.description.trim()) {
    newErrors.description = "Event description is required."
  }

  if (!form.eventDate) {
    newErrors.eventDate = "Please select an event date."
  }

  if (!form.eventTime) {
    newErrors.eventTime = "Please select an event time."
  }

  const capacity = Number(form.capacity)

  if (!form.capacity.trim()) {
    newErrors.capacity = "Event capacity is required."
  } else if (!Number.isInteger(capacity) || capacity < 1) {
    newErrors.capacity = "Capacity must be a positive whole number."
  }

  setErrors(newErrors)

  return Object.keys(newErrors).length === 0
}

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()

  if (!validateForm()) return

  setIsSubmitting(true)

  try {
    await onSubmit({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
    })
  } catch {
    // Error notification is handled by EventDashboard.
  } finally {
    setIsSubmitting(false)
  }
}

  const inputClass =
    "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#E85D36] focus:ring-4 focus:ring-orange-500/10"

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700"

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose()
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-form-title"
        className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#E85D36]">
              <CalendarDays size={19} />
            </div>

            <h2
              id="event-form-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              {editingEvent ? "Edit event" : "Create an event"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {editingEvent
                ? "Update the details of your event."
                : "Add the details to create a new event."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close form"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 px-6 py-6">
          <div>
            <label htmlFor="event-name" className={labelClass}>
              Event name
            </label>
            <input
  id="event-name"
  type="text"
  required
  maxLength={100}
  value={form.name}
  onChange={(e) => handleChange("name", e.target.value)}
  placeholder="e.g. Annual Tech Conference"
  aria-invalid={!!errors.name}
  className={`${inputClass} ${
    errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""
  }`}
/>

{errors.name && (
  <p className="mt-1.5 text-xs font-medium text-red-600">
    {errors.name}
  </p>
)}
          </div>

          <div>
            <label htmlFor="event-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="event-description"
              required
              rows={3}
              maxLength={500}
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Tell people what this event is about..."
              className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#E85D36] focus:ring-4 focus:ring-orange-500/10"
            />
            {errors.description && (
  <p className="mt-1.5 text-xs font-medium text-red-600">
    {errors.description}
  </p>
)}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="event-date"
                className={labelClass}
              >
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} className="text-[#E85D36]" />
                  Event date
                </span>
              </label>
              <input
                id="event-date"
                type="date"
                required
                value={form.eventDate}
                onChange={(e) => handleChange("eventDate", e.target.value)}
                className={inputClass}
              />
              {errors.eventDate && (
  <p className="mt-1.5 text-xs font-medium text-red-600">
    {errors.eventDate}
  </p>
)}
            </div>

            <div>
              <label
                htmlFor="event-time"
                className={labelClass}
              >
                <span className="flex items-center gap-2">
                  <Clock3 size={15} className="text-[#E85D36]" />
                  Event time
                </span>
              </label>
              <input
                id="event-time"
                type="time"
                required
                value={form.eventTime}
                onChange={(e) => handleChange("eventTime", e.target.value)}
                className={inputClass}
              />
              {errors.eventTime && (
  <p className="mt-1.5 text-xs font-medium text-red-600">
    {errors.eventTime}
  </p>
)}
            </div>
          </div>

          <div>
            <label htmlFor="event-capacity" className={labelClass}>
              <span className="flex items-center gap-2">
                <Users size={15} className="text-[#E85D36]" />
                Capacity
              </span>
            </label>
            <input
              id="event-capacity"
              type="number"
              required
              min="1"
              value={form.capacity}
              onChange={(e) => handleChange("capacity", e.target.value)}
              placeholder="Maximum number of attendees"
              className={inputClass}
            />
            {errors.capacity && (
  <p className="mt-1.5 text-xs font-medium text-red-600">
    {errors.capacity}
  </p>
)}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-10 rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-10 rounded-lg bg-[#E85D36] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D94D28] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Saving..."
                : editingEvent
                  ? "Save changes"
                  : "Create event"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
