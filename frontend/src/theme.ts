import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    primary: "#F5E40B",
    secondary: "#000000",
    card: "#ECECEC",
  },
  fonts: {
    heading: `"Source Serif 4", Georgia, serif`,
    body: `"Source Serif 4", Georgia, serif`,
  },
});

export default theme;
