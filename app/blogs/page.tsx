import Link from "next/link"
import { getBlogs } from "../services/blogs"
import { filterBlogList } from "../actions/blogs"

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const filterBlogs = typeof filter === "string"
  const allBlogs = getBlogs()
  const blogs = filterBlogs
    ? allBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(filter.toLowerCase()),
      )
    : allBlogs

  return (
    <div>
      <h2>Blogs</h2>
      <form action={filterBlogList}>
        <div>
          <label>
            Filter
            <input type="text" name="filter" />
          </label>
        </div>
        <button type="submit">search</button>
      </form>
      <ul>
        {blogs
          .sort((a, b) => b.likes - a.likes)
          .map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            </li>
          ))}
      </ul>
    </div>
  )
}

export const instant = false

export default Blogs
