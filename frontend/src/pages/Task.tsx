import AddNewTask from "@/components/Task/AddNewTask"
import TaskList from "@/components/Task/TaskList"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

function Task() {
  return (
    <section className="flex min-h-screen w-screen flex-col items-center justify-center">
      <Card className="fixed top-5 mb-2 w-full max-w-sm">
        <CardContent className="flex items-center justify-between">
          <h2>Add New Task</h2>
          <AddNewTask trigger={<Button>Add New Task</Button>} />
        </CardContent>
      </Card>
      <TaskList />
    </section>
  )
}

export default Task
