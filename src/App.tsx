import { Button } from "@chakra-ui/react"
import TextField from "./components/textField"

function App() {
  return (
    <div>
      <Button>Press Me</Button>
      <TextField text="Batch ID" placeholder="Enter batch ID" />
    </div>
  )
}

export default App
