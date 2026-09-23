import { Box } from "@chakra-ui/react"
import breweryLogo from "../assets/brewery_demo.png"
import "./styles/Header.css"

export const Header = () => {
  return (
    <Box as="header" className="Header" bg="secondary" color="white">
      <img src={breweryLogo} className="Logo" alt="Brewery logo" />
    </Box>
  )
}
