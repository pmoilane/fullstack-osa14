import { redirect } from "next/navigation"
import { getCurrentUserWithReadingList } from "../services/session"
import { generateToken } from "../actions/users"
import Link from "next/link"
import { markAsRead } from "../actions/readingList"

const Me = async () => {
  const user = await getCurrentUserWithReadingList()
  if (!user) {
    redirect("/login")
  }
  const unReadBlogs = user.readingList.filter((rl) => rl.read === false)
  const readBlogs = user.readingList.filter((rl) => rl.read === true)

  console.log(unReadBlogs)
  console.log(readBlogs)

  return (
    <div className="mx-auto p-6">
      <div className="p-2">
        <h2 className="text-3xl font-bold mb-2">My Profile</h2>
        <p className="py-2">Name: {user.name}</p>
        <p className="py-2">Username: {user.username}</p>
      </div>
      <div className="p-2">
        <h2 className="text-3xl font-bold mb-2">Reading list</h2>
        <p>Unread ({unReadBlogs.length})</p>
        <div>
          <ul className="space-y-4">
            {unReadBlogs.map((rl) => (
              <li key={rl.blog.id}>
                <div className="flex gap-3 bg-orange-200 w-md flex flex-row items-center">
                  <Link
                    href={`/blogs/${rl.blog.id}`}
                    className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
                    {rl.blog.title}
                  </Link>
                  <form action={markAsRead}>
                    <input type="hidden" name="id" value={rl.id} />
                    <button
                      type="submit"
                      className="bg-orange-700 hover:bg-orange-600 px-4 py-2 rounded text-sm">
                      mark as read
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p>Read ({readBlogs.length})</p>
        <div>
          <ul className="space-y-4">
            {readBlogs.map((rl) => (
              <li key={rl.blog.id}>
                <div className="flex gap-3 bg-green-300 w-md flex flex-row items-center">
                  <Link
                    href={`/blogs/${rl.blog.id}`}
                    className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
                    {rl.blog.title}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="p-2">
        <h2 className="text-3xl font-bold mb-2">API Token</h2>
        <div className="bg-purple-950 w-md p-2 rounded mb-2">
          <p>Current token:</p>
          <p className="bg-purple-900 rounded p-1">
            {user.token ? user.token : "No token generated"}
          </p>
        </div>
      </div>
      <div className="p-2">
        <form action={generateToken}>
          <input type="hidden" name="id" value={user.id} />
          <button
            type="submit"
            className="bg-orange-700 hover:bg-orange-600 px-5 py-1 rounded text-sm">
            Generate New Token
          </button>
        </form>
      </div>
    </div>
  )
}

export const instant = false

export default Me
