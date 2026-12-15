"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, incrementBlogLikes } from "../services/blogs"
import { auth } from "@/auth"

export const createBlog = async (
  prevState: {
    errors: { [key: string]: { error: string } }
    values: { title: string; author: string; url: string }
    success: boolean
  },
  formData: FormData,
) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }

  if (formData === null) {
    return {
      errors: {},
      values: { title: "", author: "", url: "" },
      success: false,
    }
  }

  const title = formData.get("title") as string
  const author = formData.get("author") as string
  const url = formData.get("url") as string
  const errors: { [key: string]: { error: string } } = {}

  if (!title || title.length < 5) {
    errors["title"] = {
      error: "Blog title must be at least 5 characters long",
    }
  }

  if (!author || author.length < 5) {
    errors["author"] = {
      error: "Blog author must be at least 5 characters long",
    }
  }

  if (!url || url.length < 5) {
    errors["url"] = { error: "Blog URL must be at least 5 characters long" }
  }
  if (Object.keys(errors).length > 0) {
    return { errors, values: { title, author, url }, success: false }
  }

  await addBlog(title, author, url)

  revalidatePath("/blogs")
  return { errors, values: { title: "", author: "", url: "" }, success: true }
}

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await incrementBlogLikes(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}

export const filterBlogList = async (formData: FormData) => {
  const filter = String(formData.get("filter"))
  if (!filter) {
    redirect("/blogs")
  }
  redirect(`/blogs?filter=${filter}`)
}
