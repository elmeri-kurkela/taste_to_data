import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    primary: "#F5E40B",
    secondary: "#000000",
    card: "#ECECEC",
  },
  fonts: {
    heading: `"DM Sans", system-ui, sans-serif`,
    body: `"DM Sans", system-ui, sans-serif`,
  },
});

export default theme;
