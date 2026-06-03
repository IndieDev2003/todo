import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteTask, updateStatus } from "@/lib/axios"

export type TTask = {
  id: string
  title: string
  description: string
  priority: string
  createdAt?: string
  status: string
}

function TaskItem({ id, title, description, priority, status }: TTask) {
  const queryClient = useQueryClient()
  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    mutationKey: ["task"],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      })
    },
  })

  const updateMutation = useMutation({
    mutationFn: updateStatus,
    mutationKey: ["tasks"],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      })
    },
  })
  function handleUpdate() {
    updateMutation.mutate({
      id,
      status: "Done",
    })
  }
  return (
    <Card key={id} className="w-full max-w-sm md:max-w-sm">
      <CardHeader>
        <CardTitle>{!title ? "Task Name" : title}</CardTitle>
        <div className="space-x-0.5">
          <Badge className="">{!priority ? "Urgent" : priority}</Badge>
          <Badge variant={"secondary"}>{status}</Badge>
        </div>
        <CardAction className="space-x-0.5">
          <Button onClick={handleUpdate} variant={"default"}>
            Done
          </Button>
          <Button
            onClick={() => deleteMutation.mutate(id)}
            variant={"destructive"}
          >
            Delete
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>
          {!description
            ? "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Enim"
            : description}
        </p>
      </CardContent>
    </Card>
  )
}

export default TaskItem
