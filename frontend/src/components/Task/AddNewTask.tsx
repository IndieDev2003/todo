"use client"

import { useState } from "react"

import { Button } from "../ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { Textarea } from "../ui/textarea"

import { toast } from "sonner"
import {useMutation, useQueryClient } from "@tanstack/react-query"
import { createTask } from "@/lib/axios"
import { useSession } from "@/lib/auth-client"

// ---------------- TYPES ----------------

interface AddNewTaskProps {
  trigger: React.ReactNode
}

// interface Task {
//   userId: string
//   id: string
//   title: string
//   description: string
//   priority: string
//   createdAt: string
// }

function AddNewTask({ trigger }: AddNewTaskProps) {
  const { data: session } = useSession();
  const user = session?.user
  const [open, setOpen] = useState(false)

  const queryClient = useQueryClient()

  const createTaskMutation = useMutation({
    mutationFn: createTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      })
      toast.success("Task Added Successfully")
    },
  })

  const [taskName, setTaskName] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("")

  // ---------------- SUBMIT ----------------

  const handleSubmit = async () => {
    if (!taskName || !description || !priority) {
      toast.error("Please fill all fields")
      return
    }
    createTaskMutation.mutate({
      userId: user!.id,
      title: taskName,
      description,
      priority,
    })
    setOpen(!open)
    setDescription("")
    setTaskName("")
    setPriority("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>

          <DialogDescription>
            Add a new task and assign priority
          </DialogDescription>
        </DialogHeader>

        <FieldGroup className="space-y-4">
          {/* TASK NAME */}

          <Field>
            <FieldLabel>Task Name</FieldLabel>

            <Input
              placeholder="Task Name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
          </Field>

          {/* DESCRIPTION */}

          <Field>
            <FieldLabel>Task Description</FieldLabel>

            <FieldDescription>Enter task description</FieldDescription>

            <Textarea
              placeholder="Task description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Field>

          {/* PRIORITY */}

          <Field>
            <FieldLabel>Select Priority</FieldLabel>

            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Select Priority" />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Low">Low</SelectItem>

                  <SelectItem value="Medium">Medium</SelectItem>

                  <SelectItem value="High">High</SelectItem>

                  <SelectItem value="Urgent">Urgent</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          {/* ACTIONS */}

          <div className="flex w-full items-center justify-end gap-2 pt-2">
            <DialogClose asChild>
              <Button type="button" variant="destructive">
                Cancel
              </Button>
            </DialogClose>

            <Button onClick={handleSubmit}>Add New Task</Button>
          </div>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  )
}

export default AddNewTask
