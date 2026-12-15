import { eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs, users } from "../../db/schema"

export const getUsers = async () => {
  return db.query.users.findMany()
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  })
}

export const addToken = async (id: number, token: string) => {
  const user = await db.query.users.findFirst({
    where: eq(users.id, id),
  })
  if (user) {
    await db.update(users).set({ token: token }).where(eq(users.id, id))
  }
}

export const getUserByToken = async (token: string) => {
  return db.query.users.findFirst({
    where: eq(users.token, token),
    columns: {
      id: true,
      username: true,
      name: true,
    },
    with: {
      blogs: {
        columns: {
          author: true,
          title: true,
          url: true,
        },
      },
    },
  })
}
