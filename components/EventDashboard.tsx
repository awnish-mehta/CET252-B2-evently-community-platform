
"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import {
  LoaderCircle,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react"

import EventHeader from "@/components/EventHeader"
import EventList from "@/components/EventList"
import EventForm from "@/components/EventForm"

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "@/lib/api"

import type { Event, EventFormData } from "@/types/event"

export default function EventDashboard() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)

  const [deletingEvent, setDeletingEvent] = useState<Event | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const fetchEvents = useCallback(async () => {
    try {
      const data = await getEvents()
      setEvents(data.sort((a, b) => b.id - a.id))
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load events"
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return events

    return events.filter((event) =>
      [
        event.name,
        event.description,
        event.eventDate,
        event.eventTime,
      ].some((value) => value.toLowerCase().includes(query))
    )
  }, [events, search])

  function handleCreate() {
    setEditingEvent(null)
    setIsFormOpen(true)
  }

  function handleEdit(event: Event) {
    setEditingEvent(event)
    setIsFormOpen(true)
  }

  function handleClose() {
    setIsFormOpen(false)
    setEditingEvent(null)
  }

  async function handleSubmit(form: EventFormData) {
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, form)
        toast.success("Event updated successfully")
      } else {
        await createEvent(form)
        toast.success("Event created successfully")
      }

      handleClose()
      await fetchEvents()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save event"
      )
      throw error
    }
  }

  // Open delete confirmation
  function handleDelete(id: number) {
    const event = events.find((item) => item.id === id)

    if (event) {
      setDeletingEvent(event)
    }
  }

  // Confirm deletion
  async function confirmDelete() {
    if (!deletingEvent || isDeleting) return

    setIsDeleting(true)

    try {
      await deleteEvent(deletingEvent.id)
      toast.success("Event deleted successfully")
      setDeletingEvent(null)
      await fetchEvents()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to delete event"
      )
    } finally {
      setIsDeleting(false)
    }
  }

  function closeDeleteDialog() {
    if (isDeleting) return
    setDeletingEvent(null)
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <EventHeader
        events={events}
        onCreate={handleCreate}
        search={search}
        onSearchChange={setSearch}
      />

      {loading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3">
          <LoaderCircle className="animate-spin text-[#E85D36]" size={28} />
          <p className="text-sm font-medium text-slate-500">
            Loading events...
          </p>
        </div>
      ) : (
        <EventList
          events={filteredEvents}
          onEdit={handleEdit}
          onDelete={handleDelete}
          hasSearch={search.trim().length > 0}
        />
      )}

      <EventForm
        isOpen={isFormOpen}
        editingEvent={editingEvent}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />

      {/* Delete Confirmation Dialog */}
      {deletingEvent && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/40 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDeleteDialog()
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-7"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeDeleteDialog}
              disabled={isDeleting}
              aria-label="Close dialog"
              className="absolute right-5 top-5 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            >
              <X size={18} />
            </button>

            {/* Delete Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <AlertTriangle size={23} />
            </div>

            {/* Dialog Content */}
            <h2
              id="delete-dialog-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Delete this event?
            </h2>

            <p
              id="delete-dialog-description"
              className="mt-2 text-sm leading-relaxed text-slate-500"
            >
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">
                {deletingEvent.name}
              </span>
              ? This action cannot be undone.
            </p>

            {/* Dialog Actions */}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeleting}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-500 px-5 text-sm font-semibold text-white shadow-sm shadow-red-200 transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete event
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
