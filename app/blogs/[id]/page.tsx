import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlog } from "../../actions/blogs"
import { getCurrentUser } from "@/app/services/session"
import { addToReadingList } from "@/app/actions/readingList"

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))
  const user = await getCurrentUser()

  if (!blog) {
    notFound()
  }

  return (
    <div data-testid="blog-detail" className="mx-auto p-6">
      <h2 data-testid="blog-title" className="text-3xl font-bold mb-2">
        {blog.title}
      </h2>
      <p data-testid="blog-author" className="py-2">
        author: {blog.author}
      </p>
      <a
        href={blog.url}
        className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
        {blog.url}
      </a>
      <p className="py-2">likes: {blog.likes}</p>
      <div className="flex gap-3">
        <form action={likeBlog}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-orange-700 hover:bg-orange-600 px-5 py-1 rounded text-sm">
            like
          </button>
        </form>
        {user?.id != blog.userId &&
          !blog.readingList.find((rl) => rl.userId === user?.id) && (
            <form action={addToReadingList}>
              <input type="hidden" name="blogId" value={blog.id} />
              <input type="hidden" name="userId" value={user?.id} />
              <button
                type="submit"
                data-testid="add-to-reading-list-button"
                className="bg-purple-700 hover:bg-purple-600 px-5 py-1 rounded text-sm">
                add to reading list
              </button>
            </form>
          )}
      </div>
    </div>
  )
}

export const instant = false

export default BlogPage
