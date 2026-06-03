import { toast } from "sonner"
import { auth } from "./auth-client"

interface RegisterData {
  name: string
  email: string
  password: string
}
interface LoginData {
  email: string
  password: string
}

export const emailRegister = async (data: RegisterData) => {
  try {
    const { data: res, error } = await auth.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    })

    if (error) {
      toast.info(error.message)

      return null
    }
    toast.success("Account created successfully")
    return res
  } catch (error) {
    toast.error("Server Error")

    return null
  }
}

export const emailLogin = async (data: LoginData) => {
  try {
    const { data: res, error } = await auth.signIn.email({
      email: data.email,
      password: data.password,
    })
    if (error) {
      toast.info(error.message)

      return null
    }

    toast.success("Login Successfull")
    return res
  } catch (error) {
    toast.error("Server Error")
    return null
  }
}

export const logout = async () => {
  try {
    const { data: res, error } = await auth.signOut()
    if (error) {
      toast.info(error.message)

      return null
    }

    toast.info("Logout Successfull")

    return res
  } catch (error) {
    toast.info("Something went wrong")
    return null
  }
}
