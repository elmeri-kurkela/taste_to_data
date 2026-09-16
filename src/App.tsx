import { DefaultButton } from "./components/button"
import { DefaultSlider } from "./components/slider"
import TextField from "./components/textField"

function App() {
  return (
    <div>
      <h1>Tasting Form</h1>
      <DefaultButton text="Press Me"></DefaultButton>
      <DefaultSlider></DefaultSlider>
      <TextField text="Hello"></TextField>
    </div>
  )
}

export default App
