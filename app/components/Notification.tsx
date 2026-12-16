"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  return (
    <div
      data-testid="notification"
      className={`border max-w rounded px-2 ${type === "success" ? "bg-green-700" : "bg-red-700"}`}>
      {message}
    </div>
  )
}
