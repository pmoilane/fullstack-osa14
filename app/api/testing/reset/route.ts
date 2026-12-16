import { deleteAllData } from "@/app/services/testing"
import { NextResponse } from "next/server"

export const DELETE = async () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }
  await deleteAllData()
  return NextResponse.json({ status: 204 })
}
