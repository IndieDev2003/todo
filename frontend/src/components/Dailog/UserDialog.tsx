import { useSession } from "@/lib/auth-client"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Button } from "../ui/button"
import { logout } from "@/lib/auth"

import { UserCircle } from "lucide-react"
import { useState } from "react"

interface UserDailog {
  trigger: React.ReactNode
}
function UserDialog({ trigger }: UserDailog) {
  const { data: session } = useSession()
  const [open, setOpen] = useState<boolean>()

  const user = session?.user

  async function logoutHandler() {
    await logout()
    setOpen(false)
  }

  return (
    <Dialog open={open}>
      <DialogTrigger>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserCircle />
            Welcome {user?.name}
          </DialogTitle>
          <p>Unique Id: {user?.id}</p>
          <DialogDescription>{user?.email}</DialogDescription>
          <h2>
            {user?.emailVerified ? (
              <span className="text-green-500">Verified</span>
            ) : (
              <span className="text-red-500">Not Verified</span>
            )}
          </h2>
          <Button
            onClick={logoutHandler}
            variant={"destructive"}
            className="mt-10"
          >
            Logout
          </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default UserDialog
