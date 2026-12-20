
"use client"

import { Plus, Search, Ticket, X } from "lucide-react"
import type { Event } from "@/types/event"

type EventHeaderProps = {
  events: Event[]
  onCreate: () => void
  search: string
  onSearchChange: (value: string) => void
}

export default function EventHeader({
  events,
  onCreate,
  search,
  onSearchChange,
}: EventHeaderProps) {
  return (
    <>
      {/* Full-width fixed navbar */}
      <nav className="fixed inset-x-0 top-0 z-[100] w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[72px] w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E85D36]">
              <Ticket size={21} className="text-white" />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900">
              EVENTLY
            </span>
          </div>

          {/* Create Event */}
          <button
            type="button"
            onClick={onCreate}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#E85D36] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D94D28]"
          >
            <Plus size={18} />
            Create event
          </button>
        </div>
      </nav>

      {/* Page content */}
      <header className="mb-8 pt-[96px]">
        
{/* Heading + Search */}
<div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
  {/* Heading */}
  <div>
    <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
  <span>
    Manage your events<span className="text-[#E85D36]">.</span>
  </span>

  <span className="rounded-full bg-orange-50 px-3 py-1 text-2xl font-semibold text-[#E85D36]">
    {events.length} {events.length === 1 ? "event" : "events"}
  </span>
</h1>

    <p className="mt-2 text-sm text-slate-500 sm:text-base">
      Create, organise and keep track of your events.
    </p>
  </div>

{/* Search */}
        <div className="w-full sm:max-w-sm">
          

          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 transition focus-within:border-[#E85D36] focus-within:ring-4 focus-within:ring-orange-500/10">
            <Search size={18} className="shrink-0 text-slate-400" />

            <input
              id="event-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search events..."
              className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
  
  
</div>


        
      </header>
    </>
  )
}
