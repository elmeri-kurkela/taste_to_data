import { ChakraProvider } from "@chakra-ui/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { ErrorBoundary } from "./app/components/ErrorBoundary";
import { BrowserRouter } from "react-router-dom";
import theme from "./theme.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ChakraProvider theme={theme}>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </ChakraProvider>
    </BrowserRouter>
  </StrictMode>,
);
