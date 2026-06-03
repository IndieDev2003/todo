import axios from "axios"
import { toast } from "sonner"

const backend_url = import.meta.env.VITE_BACKEND_URL || ""

// Task API Calls
export const getAllTask = async (id: string) => {
  console.log(id)
  try {
    const tasks = await axios.get(`${backend_url}/api/task/all-tasks/${id}`)

    console.log(tasks.data.data)
    if (!tasks.data.success) {
      toast.info(tasks.data.message)

      return null
    }

    return tasks.data.data
  } catch (error) {
    console.log(error)
  }
}
export const deleteTask = async (id: string) => {
  try {
    const response = await axios.delete(
      `${backend_url}/api/task/delete-task/${id}`
    )
    return response.data
  } catch (error) {
    console.log(error)
  }
}
export const createTask = async ({ userId, title, description, priority }:any) => {
  // console.log(userId)
  try {
    const task = {
      userId,
      title,
      description,
      priority,
    }
    const response = await axios.post(`${backend_url}/api/task/create`, task)
    return response
  } catch (error) {
    console.log(error)
  }
}

export const updateStatus = async ({ id, status }:any) => {
  try {
    const data = {
      status: status,
    }
    const response = await axios.put(
      `${backend_url}/api/task/update-status/${id}`,
      data
    )
    console.log(response)
    return response
  } catch (error: any) {
    console.log(error)
    toast.info(error?.message)
  }
}

//Auth API Calls

export const register = async (data:any) => {
  const user = {
    name: data.username,
    email: data.email,
    password: data.password,
  }
  try {
    const response = await axios.post(
      `${backend_url}/api/auth/sign-up/email`,
      user
    )
    console.log(response)
    // redirect
    return response
  } catch (error) {
    console.log(error)
  }
}
