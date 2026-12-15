"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import NavLink from "./NavLink"

export default function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-orange-700 px-6 py-1 flex items-center gap-2">
      <NavLink href="/">home</NavLink>
      {" | "}
      <NavLink href="/blogs">blogs</NavLink>
      {" | "}
      <NavLink href="/users">users</NavLink>
      {" | "}
      {session ? (
        <>
          <NavLink href="/blogs/new">add blog</NavLink>
          {" | "}
          <strong>logged in as {session.user?.name} </strong>{" "}
          <button
            onClick={() => signOut()}
            className="border rounded px-2 bg-gray-600 hover:bg-gray-500">
            logout
          </button>
        </>
      ) : (
        <>
          <NavLink href="/login">login</NavLink>
          {" | "}
          <Link href="/register">register</Link>
        </>
      )}
    </nav>
  )
}
