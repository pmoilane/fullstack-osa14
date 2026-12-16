import Link from "next/link"
import { getBlogs } from "../services/blogs"
import { filterBlogList } from "../actions/blogs"

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const filterBlogs = typeof filter === "string" ? filter : ""
  const blogs = await getBlogs(filterBlogs)

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Blogs</h2>
      <form action={filterBlogList}>
        <div>
          <label>
            Filter
            <input
              type="text"
              name="filter"
              data-testid="filter-input"
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
        </div>
        <button
          type="submit"
          data-testid="search-button"
          className="bg-orange-700 hover:bg-orange-500 px-5 py-1 rounded text-sm mb-3">
          search
        </button>
      </form>
      <ul data-testid="blogs-list" className="space-y-4">
        {blogs
          .sort((a, b) => b.likes - a.likes)
          .map((blog) => (
            <li className="flex gap-3 flex-row items-center" key={blog.id}>
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
                {blog.title}
              </Link>
              <div>{blog.likes} likes</div>
            </li>
          ))}
      </ul>
    </div>
  )
}

export const instant = false

export default Blogs
