import { Box } from "@chakra-ui/react"
import Logo from "../../assets/brewery_demo.png"
import "./Header.css"

export const Header = () => {
  return (
    <Box as="header" className="Header" bg="secondary" color="white">
      <img src={Logo} className="Logo" alt="Brewery logo" />
    </Box>
  )
}
