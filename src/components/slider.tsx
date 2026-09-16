import {
  Slider,
  SliderFilledTrack,
  SliderMark,
  SliderThumb,
  SliderTrack,
} from "@chakra-ui/react"

export const DefaultSlider = () => {
  return (
    <Slider width="240px" min={1} max={5} step={1} defaultValue={3}>
      {[1, 2, 3, 4, 5].map((point) => (
        <SliderMark key={point} value={point} mt="2" ml="-1.5" fontSize="sm">
          {point}
        </SliderMark>
      ))}
      <SliderTrack>
        <SliderFilledTrack bg="primary" />
      </SliderTrack>
      <SliderThumb bg="secondary" _focus={{ boxShadow: "none" }} />
      <Slider />
    </Slider>
  )
}
