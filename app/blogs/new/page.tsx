"use client"

import { useActionState, useEffect } from "react"
import { createBlog } from "../../actions/blogs"
import { useNotification } from "@/app/components/NotificationContext"
import { useRouter } from "next/navigation"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
    values: { title: "", author: "", url: "" },
    success: false,
  })
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog added")
      formAction(null as unknown as FormData)
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Add a new blog</h2>
      <form action={formAction}>
        <div>
          <label>
            Title
            <input
              id="title"
              type="text"
              name="title"
              defaultValue={state.values?.title}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.title?.error && (
            <p style={{ color: "red" }}>{state.errors.title?.error}</p>
          )}
        </div>
        <div>
          <label>
            Author
            <input
              id="author"
              type="text"
              name="author"
              defaultValue={state.values?.author}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.author?.error && (
            <p style={{ color: "red" }}>{state.errors.author?.error}</p>
          )}
        </div>
        <div>
          <label>
            URL
            <input
              id="url"
              type="text"
              name="url"
              defaultValue={state.values?.url}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.url?.error && (
            <p style={{ color: "red" }}>{state.errors.url?.error}</p>
          )}
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="bg-orange-700 hover:bg-orange-600 px-5 py-1 rounded text-sm">
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog
