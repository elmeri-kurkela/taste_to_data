import "./App.css"
import { CustomButton } from "./components/CustomButton"
import { Layout } from "./components/Layout"
import { CustomSlider } from "./components/Slider"
import TextField from "./components/TextField"

function App() {
  return (
    <Layout>
      <div className="page">
        <h1 className="header">Tasting Form</h1>
        <div className="components">
          <CustomButton text="Press Me"></CustomButton>
          <CustomSlider></CustomSlider>
          <TextField text="Batch ID:" placeholder="1234"></TextField>
        </div>
      </div>
    </Layout>
  )
}

export default App
