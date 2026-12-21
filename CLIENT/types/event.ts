export type Event = {
  id: number
  name: string
  description: string
  eventDate: string
  eventTime: string
  capacity: number
  imageUrl: string | null
  status: string
}

export type EventFormData = {
  name: string
  description: string
  eventDate: string
  eventTime: string
  capacity: string
}