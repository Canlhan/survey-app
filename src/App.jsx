import { Button } from "@/components/ui/button"
import { useState } from "react"


 
function App() {
  const [count, setCount] = useState(0);


  const buttonHandler = () => {
    setCount(count + 1);
  }


  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Button
        onClick={buttonHandler}
        
      >
        Click me {count}
      </Button>
    </div>
  )
}
 
export default App