import { eq, ilike, sql } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"

export const getBlogs = async (filterBlogs: string) => {
  if (filterBlogs.length != 0) {
    return db.query.blogs.findMany({
      where: ilike(blogs.title, `%${filterBlogs}%`),
    })
  }

  return db.query.blogs.findMany()
}

export const addBlog = async (title: string, author: string, url: string) => {
  const user = (await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  })) ?? { id: 1 }

  await db.insert(blogs).values({ title, author, url, userId: user.id })
}

export const getBlogById = (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
}

export const incrementBlogLikes = async (id: number) => {
  const blog = await getBlogById(id)
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id))
  }
}
