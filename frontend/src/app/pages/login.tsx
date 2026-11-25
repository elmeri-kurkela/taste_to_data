import { Input, Stack, Container } from "@chakra-ui/react";
import { CustomButton } from "../ui/CustomButton";
import "../styles/App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        setError("Väärä salasana.");
        return;
      }

      // If login is successfull
      navigate("/results");
    } catch (error) {
      console.error("Login error:", error);
      setError("Could not connect to the server.");
    }
  };

  return (
    <>
      <div className="page">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleLogin();
          }}
        >
          <Container bg="#ececec" borderRadius="20px" padding="25px">
            <Stack align="center">
              <Input
                bg="white"
                type="password"
                placeholder="Salasana"
                width="auto"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />

              {error && <p role="alert">{error}</p>}

              <CustomButton text="Kirjaudu Sisään" type="submit" />
            </Stack>
          </Container>
        </form>
      </div>
    </>
  );
};
