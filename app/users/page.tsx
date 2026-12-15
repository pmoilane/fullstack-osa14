import Link from "next/link"
import { getUsers } from "../services/users"

const Users = async () => {
  const users = await getUsers()

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Users</h2>
      <ul className="space-y-4">
        {users.map((user) => (
          <li key={user.id}>
            <Link
              href={`/users/${user.username}`}
              className="text-blue-500 text-white hover:underline hover:bg-slate-600 box border bg-slate-800 px-4 py-2 rounded">
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const instant = false

export default Users
