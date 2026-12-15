import { getUserByToken } from "@/app/services/users"
import { NextRequest, NextResponse } from "next/server"

export const GET = async (req: NextRequest) => {
  const authorization = req.headers.get("authorization")
  let token = null

  if (authorization && authorization.startsWith("Bearer ")) {
    token = authorization.replace("Bearer ", "")
  } else {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await getUserByToken(token)

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json(user)
}
