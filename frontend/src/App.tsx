import Auth from "./pages/Auth"
import { User2Icon } from "lucide-react"
import UserDialog from "./components/Dailog/UserDialog"
import Task from "./pages/Task"

import { useSession } from "./lib/auth-client"
export function App() {
  const { data: session, isPending, error } = useSession()

  if (error) {
    return <>Error</>
  }
  if (isPending) {
    return <>Wait</>
  }
  return (
    <div>
      {!session ? <Auth /> : <Task />}

      <div className="absolute right-10 bottom-10 z-100">
        <UserDialog
          trigger={
            <User2Icon className="size-14 rounded-full bg-blue-600 p-3" />
          }
        />
      </div>
    </div>
  )
}

export default App
