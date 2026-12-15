"use client"

import { useActionState } from "react"
import { registerUser } from "../actions/users"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    errors: {},
    values: { username: "", name: "", password: "", passwordConfirm: "" },
  })

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input
              id="username"
              type="text"
              name="username"
              defaultValue={state.values?.username}
            />
          </label>
          {state.errors.username?.error && (
            <p style={{ color: "red" }}>{state.errors.username?.error}</p>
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
            />
          </label>
          {state.errors.password?.error && (
            <p style={{ color: "red" }}>{state.errors.password?.error}</p>
          )}
        </div>
        <div>
          <label>
            PasswordConfirm
            <input
              id="passwordConfirm"
              type="password"
              name="passwordConfirm"
              defaultValue={state.values?.passwordConfirm}
            />
          </label>
          {state.errors.passwordConfirm?.error && (
            <p style={{ color: "red" }}>
              {state.errors.passwordConfirm?.error}
            </p>
          )}
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
