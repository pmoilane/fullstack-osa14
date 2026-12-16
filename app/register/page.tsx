"use client"

import { useActionState } from "react"
import { registerUser } from "../actions/users"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    errors: {},
    values: { username: "", name: "", password: "", passwordConfirm: "" },
  })

  return (
    <div className="mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input
              id="username"
              type="text"
              name="username"
              defaultValue={state.values?.username}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.username?.error && (
            <p style={{ color: "red" }} data-testid="username-error">
              {state.errors.username?.error}
            </p>
          )}
        </div>
        <div>
          <label>
            Name
            <input
              id="name"
              type="text"
              name="name"
              defaultValue={state.values?.name}
              required
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              id="password"
              type="password"
              name="password"
              defaultValue={state.values?.password}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.password?.error && (
            <p style={{ color: "red" }}>{state.errors.password?.error}</p>
          )}
        </div>
        <div>
          <label>
            Confirm Password
            <input
              id="passwordConfirm"
              type="password"
              name="passwordConfirm"
              defaultValue={state.values?.passwordConfirm}
              className="border block text-sm rounded px-2 py-1.5"
            />
          </label>
          {state.errors.passwordConfirm?.error && (
            <p data-testid="passwordConfirm-error" style={{ color: "red" }}>
              {state.errors.passwordConfirm?.error}
            </p>
          )}
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="bg-orange-700 hover:bg-orange-500 px-5 py-1 rounded text-sm">
          Register
        </button>
      </form>
    </div>
  )
}
