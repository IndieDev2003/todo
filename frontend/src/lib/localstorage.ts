export const getLocalTasks = () => {
  const tasks = localStorage.getItem("tasks")
  console.log(tasks)
  return tasks ? JSON.parse(tasks) : []
}
export const createLocalTask = (task: object) => {
  const tasks = getLocalTasks()

  const updatedTasks = [...tasks, task]

  localStorage.setItem("tasks", JSON.stringify(updatedTasks))

  return updatedTasks
}

export const deleteLocalTask = (id: string) => {
  const tasks = getLocalTasks()

  const updatedTasks = tasks.filter((task: any) => task.id !== id)

  localStorage.setItem("tasks", JSON.stringify(updatedTasks))

  return updatedTasks
}
