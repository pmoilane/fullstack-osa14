import { redirect } from "next/navigation"
import { getCurrentUserWithReadingList } from "../services/session"
import { generateToken } from "../actions/users"
import Link from "next/link"

const Me = async () => {
  const user = await getCurrentUserWithReadingList()
  if (!user) {
    redirect("/login")
  }

  return (
    <div className="mx-auto p-6">
      <div className="p-2">
        <h2 className="text-3xl font-bold mb-2">My Profile</h2>
        <p className="py-2">Name: {user.name}</p>
        <p className="py-2">Username: {user.username}</p>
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
      <div className="p-2">
        <h2 className="text-3xl font-bold mb-2">Reading list</h2>
        <ul className="space-y-4">
          {user.readingList.map((rl) => (
            <li key={rl.blog.id}>
              <Link
                href={`/blogs/${rl.blog.id}`}
                className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
                {rl.blog.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export const instant = false

export default Me
