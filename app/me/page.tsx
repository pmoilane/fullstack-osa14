import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { generateToken } from "../actions/users"

const Me = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">My Profile</h2>
      <p className="py-2">Name: {user.name}</p>
      <p className="py-2">Username: {user.username}</p>
      <h2 className="text-3xl font-bold mb-2">API Token</h2>
      <div className="bg-purple-950 w-md p-2 rounded mb-2">
        <p>Current token:</p>
        <p className="bg-purple-900 rounded p-1">
          {user.token ? user.token : "No token generated"}
        </p>
      </div>
      <form action={generateToken}>
        <input type="hidden" name="id" value={user.id} />
        <button
          type="submit"
          className="bg-orange-700 hover:bg-orange-600 px-5 py-1 rounded text-sm">
          Generate New Token
        </button>
      </form>
    </div>
  )
}

export const instant = false

export default Me
