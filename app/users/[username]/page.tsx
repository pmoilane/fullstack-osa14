import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserWithBlogs(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3 className="text-3xl font-bold mb-2">Blogs</h3>
      <ul className="space-y-4">
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link
              href={`/blogs/${blog.id}`}
              className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const instant = false

export default UserPage
