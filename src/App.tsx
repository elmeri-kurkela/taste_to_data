import "./App.css"
import { DefaultButton } from "./components/button"
import { Layout } from "./components/Layout"
import { DefaultSlider } from "./components/slider"
import TextField from "./components/textField"

function App() {
  return (
    <Layout>
      <div className="page">
        <h1 className="header">Tasting Form</h1>
        <div className="components">
          <DefaultButton text="Press Me"></DefaultButton>
          <DefaultSlider></DefaultSlider>
          <TextField text="Batch ID:" placeholder="1234"></TextField>
        </div>
      </div>
    </Layout>
  )
}

export default App
