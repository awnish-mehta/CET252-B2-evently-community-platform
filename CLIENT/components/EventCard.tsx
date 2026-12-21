
"use client"

import {
  CalendarDays,
  Clock3,
  Users,
  Pencil,
  Trash2,
  Ticket,
} from "lucide-react"

import type { Event } from "@/types/event"

type EventCardProps = {
  event: Event
  onEdit: (event: Event) => void
  onDelete: (id: number) => void
}

export default function EventCard({
  event,
  onEdit,
  onDelete,
}: EventCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 border hover:border-orange-200 hover:shadow-lg hover:shadow-slate-200/60">

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(105px,0.7fr))_auto] lg:items-center">

        {/* Event information */}
        <div className="flex min-w-0 items-center gap-4 p-5">
          <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FFF0E9]">
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-[#FFD5C3]" />
            <div className="absolute -bottom-5 -left-3 h-14 w-14 rounded-full bg-[#FFB99D]" />
            <Ticket
              size={30}
              strokeWidth={1.6}
              className="relative z-10 text-[#E85D36]"
            />
          </div>

          <div className="min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#E85D36]">
              Featured event  #{event.id}
            </span>

            <h3 className="truncate text-base font-bold tracking-tight text-slate-900">
              {event.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-500">
              {event.description}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-3 border-t border-slate-200 px-5 py-3 lg:border-l-1 lg:border-t-0 lg:py-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#E85D36]">
            <CalendarDays size={17} />
          </div>
          <div className="min-w-0">
            {/* <p className="text-xs text-slate-400">Date</p> */}
            <p className="truncate text-sm font-semibold text-slate-800">
              {event.eventDate}
            </p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-center gap-3 border-t border-slate-200 px-5 py-3 lg:border-l-1 lg:border-t-0 lg:py-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Clock3 size={17} />
          </div>
          <div className="min-w-0">
            {/* <p className="text-xs text-slate-400">Time</p> */}
            <p className="truncate text-sm font-semibold text-slate-800">
              {event.eventTime}
            </p>
          </div>
        </div>

        {/* Capacity */}
        <div className="flex items-center gap-3 border-t border-slate-200 px-5 py-3 lg:border-l-1 lg:border-t-0 lg:py-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Users size={17} />
          </div>
          <div>
            {/* <p className="text-xs text-slate-400">Capacity</p> */}
            <p className="text-sm font-semibold text-slate-800">
              {event.capacity} people
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 border-t border-slate-200 px-5 py-4 lg:border-l-1 lg:border-t-0 lg:py-5">
          <button
            onClick={() => onEdit(event)}
            aria-label={`Edit ${event.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-[#E85D36] transition hover:bg-[#E85D36] hover:text-white"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(event.id)}
            aria-label={`Delete ${event.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}
