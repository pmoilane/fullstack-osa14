import { db } from "@/db"
import { readingList } from "@/db/schema"
import { eq } from "drizzle-orm"

export const addBlogToReadingList = async (blogId: number, userId: number) => {
  await db.insert(readingList).values({ blogId: blogId, userId: userId })
}

export const markBlogAsRead = async (id: number) => {
  const readingListEntry = await db.query.readingList.findFirst({
    where: eq(readingList.id, id),
  })
  if (readingListEntry) {
    await db
      .update(readingList)
      .set({ read: !readingListEntry.read })
      .where(eq(readingList.id, id))
  }
}
