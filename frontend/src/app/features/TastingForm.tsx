import "../styles/App.css"
import { CustomButton } from "../ui/CustomButton"
import { CustomSlider } from "../ui/Slider"
import { TextField } from "../ui/TextField"

export const TastingForm = () => {
  return (
    <>
      <div className="page">
        <h1 className="title">Tasting Form</h1>
        <div className="components">
          <CustomButton text="Press Me"></CustomButton>
          <CustomSlider></CustomSlider>
          <TextField text="Batch ID:" placeholder="1234"></TextField>
        </div>
      </div>
    </>
  )
}
