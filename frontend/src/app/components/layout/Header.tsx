import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Box } from "@chakra-ui/react";
import { CustomButton } from "../../ui/CustomButton";
import { handleLogout } from "../../features/auth/logout";
import { checkAuth } from "../../features/auth/checkAuth";
import Logo from "../../assets/brewery_demo.png";
import "./Header.css";

export const Header = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // Check auth if location chganges
  useEffect(() => {
    let active = true;

    const updateAuth = async () => {
      setIsChecking(true);

      const authenticated = await checkAuth();

      if (active) {
        setIsAuthenticated(authenticated);
        setIsChecking(false);
      }
    };

    updateAuth();

    return () => {
      active = false;
    };
  }, [location.pathname]);

  const onLogoutClick = async () => {
    const success = await handleLogout();

    if (success) {
      setIsAuthenticated(false);
      navigate("/login", { replace: true });
    }
  };
  return (
    <Box as="header" className="Header" bg="secondary" color="white">
      <Link to="/">
        <img src={Logo} className="Logo" alt="Brewery logo" />
      </Link>

      <Box gap="10px" display="flex">
        {!isChecking &&
          (isAuthenticated ? (
            <>
              <CustomButton
                text="Tulokset"
                onClick={() => navigate("/results")}
              />
              <CustomButton
                text="Määritä tuotteet"
                onClick={() => navigate("/cup-identification")}
              />
              <CustomButton text="Kirjaudu ulos" onClick={onLogoutClick} />
            </>
          ) : (
            <CustomButton text="Kirjaudu" onClick={() => navigate("/login")} />
          ))}
      </Box>
    </Box>
  );
};
