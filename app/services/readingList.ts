import { db } from "@/db"
import { readingList } from "@/db/schema"

export const addBlogToReadingList = async (blogId: number, userId: number) => {
  await db.insert(readingList).values({ blogId: blogId, userId: userId })
}
