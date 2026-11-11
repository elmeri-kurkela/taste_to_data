import { useNavigate } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import { CustomButton } from "../../ui/CustomButton";
import Logo from "../../assets/brewery_demo.png";
import "./Header.css";

export const Header = () => {
  const navigate = useNavigate();
  return (
    <Box as="header" className="Header" bg="secondary" color="white">
      <img src={Logo} className="Logo" alt="Brewery logo" />
      <CustomButton
        text="Login"
        onClick={() => navigate("/login")}
      ></CustomButton>
    </Box>
  );
};
