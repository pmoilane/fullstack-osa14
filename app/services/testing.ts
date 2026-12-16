import { db } from "@/db"
import { blogs, readingList, users } from "@/db/schema"

export const deleteAllData = async () => {
  await db.delete(readingList)
  await db.delete(blogs)
  await db.delete(users)
}
