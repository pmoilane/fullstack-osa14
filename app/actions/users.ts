"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { db } from "@/db"
import { users } from "@/db/schema"
import { addToken, getUserWithBlogs } from "../services/users"
import { revalidatePath } from "next/cache"

export const registerUser = async (
  prevState: { errors: { [key: string]: { error: string } } },
  formData: FormData,
) => {
  const username = formData.get("username") as string
  const name = formData.get("name") as string
  const password = formData.get("password") as string
  const passwordConfirm = formData.get("passwordConfirm") as string
  const errors: { [key: string]: { error: string } } = {}

  if (!username || username.length < 4) {
    errors["username"] = {
      error: "Username must be at least 4 characters long",
    }
  }

  if (await getUserWithBlogs(username))
    errors["username"] = {
      error: "Username already exists, choose a different one",
    }

  if (!password || password.length < 4) {
    errors["password"] = {
      error: "Password must be at least 4 characters long",
    }
  }

  if (!(passwordConfirm === password)) {
    errors["passwordConfirm"] = {
      error: "PasswordConfirm doesn't match password",
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { username, name, password, passwordConfirm } }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}

export const generateToken = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  const token = crypto.randomUUID()
  await addToken(id, token)
  revalidatePath("/me")
}
