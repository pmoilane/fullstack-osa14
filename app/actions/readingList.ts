"use server"

import { revalidatePath } from "next/cache"
import { addBlogToReadingList, markBlogAsRead } from "../services/readingList"

export const addToReadingList = async (formData: FormData) => {
  const blogId = Number(formData.get("blogId"))
  const userId = Number(formData.get("userId"))
  await addBlogToReadingList(blogId, userId)
  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/me")
}

export const markAsRead = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await markBlogAsRead(id)
  revalidatePath("/me")
}
