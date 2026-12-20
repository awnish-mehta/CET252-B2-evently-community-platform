
"use client"

import { CalendarDays } from "lucide-react"

import EventCard from "@/components/EventCard"
import type { Event } from "@/types/event"

type EventListProps = {
  events: Event[]
  onEdit: (event: Event) => void
  onDelete: (id: number) => void
  hasSearch?: boolean
}

export default function EventList({
  events,
  onEdit,
  onDelete,
  hasSearch = false,
}: EventListProps) {
  return (
    <section className="mt-9">
      


{/* Column Headers */}
<div className="mb-3 hidden lg:grid lg:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(105px,0.7fr))_auto] lg:items-center">

  <span className="px-5 text-xs font-bold uppercase tracking-wider text-slate-400">
    Event Details
  </span>

  <span className="px-5 text-xs font-bold uppercase tracking-wider text-slate-400">
    Date
  </span>

  <span className="px-5 text-xs font-bold uppercase tracking-wider text-slate-400">
    Time
  </span>

  <span className="px-5 text-xs font-bold uppercase tracking-wider text-slate-400">
    Capacity
  </span>

  <span className="px-5 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
    Actions
  </span>

</div>


      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#E85D36]">
            <CalendarDays size={25} />
          </div>

          <h3 className="text-base font-bold text-slate-900">
            {hasSearch ? "No matching events" : "No events yet"}
          </h3>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            {hasSearch
              ? "Try another search term to find an event."
              : "Your events will appear here once you create your first one."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  )
}
