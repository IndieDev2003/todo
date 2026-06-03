import Login from "@/components/Auth/Login"
import Register from "@/components/Auth/Register"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSession } from "@/lib/auth-client"

function Auth() {
  const { isPending, error } = useSession()

  if (isPending) return <>Wait Loading</>
  if (error) return <>Server Error</>
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Tabs defaultValue="login" className="w-full max-w-sm">
        <TabsList>
          <TabsTrigger value="register">Register</TabsTrigger>
          <TabsTrigger value="login">Login</TabsTrigger>
        </TabsList>
        <TabsContent value="register">
          <Register />
        </TabsContent>
        <TabsContent value="login">
          <Login />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Auth
