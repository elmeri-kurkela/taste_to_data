import Button from "./components/button"

function App() {
  return (
    <div>
      <Button
        text="Press Me"
        onClick={() => console.log("I've been pressed")}
      ></Button>
      <button>Press Me</button>
    </div>
  )
}

export default App
