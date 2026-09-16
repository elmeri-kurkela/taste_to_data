import { DefaultButton } from "./components/button"

function App() {
  return (
    <div>
      <DefaultButton text="Press me" onClick={() => console.log("clicked")} />
    </div>
  )
}

export default App
