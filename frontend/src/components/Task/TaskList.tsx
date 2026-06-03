import { getAllTask } from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import TaskItem from "./TaskItem"
import {  useSession } from "@/lib/auth-client"
import { Card, CardContent } from "../ui/card";

function TaskList() {
  const { data:session } = useSession();
  const userId = session?.user?.id
  const {
    data: tasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => getAllTask(`${userId}`),
    retry: 10,
  })
  if (isLoading) return <h2>Loading Tasks</h2>
  if (isError) return <h2>Add Task </h2>
  return (
    <div className="grid w-full grid-cols-1 place-items-center gap-1 space-y-1 sm:px-4 md:grid-cols-4">
      {tasks ? (
        tasks.map((task: any) => (
          <TaskItem
            key={task._id}
            id={task._id}
            title={task.title}
            priority={task.priority}
            description={task.description}
            status={task.status}
          />
        ))
      ) : (
        <div className="fixed w-screen">
          <div className="flex justify-center">
            <Card className="w-full max-w-xs text-center">
              <CardContent>
                <p>Now Task To Show, Add New Task </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskList
