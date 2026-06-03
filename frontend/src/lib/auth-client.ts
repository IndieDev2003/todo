import { createAuthClient } from "better-auth/react"

const backend_url = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"
export const auth = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: backend_url || "http://localhost:3000",
})

export const { useSession } = auth
// export const session = await auth.getSession()
