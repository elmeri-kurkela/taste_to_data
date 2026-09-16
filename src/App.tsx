import { Box, Heading, Text, VStack } from "@chakra-ui/react"
import { DefaultButton } from "./components/button"
import { DefaultSlider } from "./components/slider"
import TextField from "./components/textField"
import "./App.css"

function App() {
  return (
    <Box className="app-shell">
      <Box as="header" className="form-header">
        <Text className="eyebrow">TASTE TO DATA</Text>
        <Heading as="h1">Tasting form</Heading>
        <Text className="intro">
          Capture a quick impression and turn it into useful feedback.
        </Text>
      </Box>

      <Box as="main" className="form-panel">
        <VStack align="stretch" spacing={8}>
          <TextField text="What are you tasting?" placeholder="Product or sample name" />

          <Box className="rating-section">
            <Text className="field-label">Overall impression</Text>
            <Text className="field-help">Choose a rating from 1 to 5.</Text>
            <DefaultSlider />
          </Box>

          <Box className="form-actions">
            <DefaultButton text="Save impression" />
          </Box>
        </VStack>
      </Box>
    </Box>
  )
}

export default App
