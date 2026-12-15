"use client"

import { useActionState } from "react"
import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
    values: { title: "", author: "", url: "" },
  })

  return (
    <div>
      <h2>Add a new blog</h2>
      <form action={formAction}>
        <div>
          <label>
            Title
            <input
              id="title"
              type="text"
              name="title"
              defaultValue={state.values?.title}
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
            />
          </label>
          {state.errors.url?.error && (
            <p style={{ color: "red" }}>{state.errors.url?.error}</p>
          )}
        </div>
        <button type="submit">Add</button>
      </form>
    </div>
  )
}

export default NewBlog
