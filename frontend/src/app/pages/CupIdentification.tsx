import { useState } from "react";
import {
  Box,
  Flex,
  Text,
  VStack,
  FormControl,
  FormLabel,
  Input,
} from "@chakra-ui/react";

import RadioSelector from "../ui/RadioSelector";
import { TextField } from "../ui/TextField";
import { CustomButton } from "../ui/CustomButton";

const cups = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

export default function CupIdentification() {
  const [selectedCup, setSelectedCup] = useState("");
  const [drink, setDrink] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  // Back button
  const handleBack = () => {
    window.location.href = "/";
  };

  // Submit button
  const handleSubmit = () => {
    if (!selectedCup || !drink.trim() || !date) {
      setMessage("Please fill in all fields.");
      return;
    }

    setMessage(`Cup: ${selectedCup}, Drink: ${drink}, Date: ${date}`);
  };

  // Shared styling for form fields
  const fieldStyles = {
    ".chakra-form-control": {
      display: "grid",
      gridTemplateColumns: {
        base: "1fr",
        md: "190px minmax(0, 1fr)",
      },
      alignItems: "center",
      gap: 4,
    },
    ".chakra-form__label": {
      marginBottom: 0,
      fontSize: "xl",
      color: "black",
    },
    ".chakra-input": {
      background: "#D9D9D9",
      color: "black",
      textAlign: "center",
      height: "48px",
    },
  };

  return (
    <Box width="100%" minHeight="80vh" bg="white" color="black" px={6} py={12}>
      {/* Cup selection */}
      <Flex justify="center" align="center" gap={6} wrap="wrap">
        <Text
          bg="black"
          color="white"
          borderRadius="full"
          px={8}
          py={2}
          fontSize="xl"
        >
          Lasi
        </Text>

        <Box
          sx={{
            ".radio-selector": {
              flexWrap: "wrap",
              justifyContent: "center",
            },
          }}
        >
          <RadioSelector
            options={cups}
            value={selectedCup}
            onChange={setSelectedCup}
          />
        </Box>
      </Flex>

      {/* Form fields */}
      <VStack
        spacing={12}
        maxW="620px"
        mx="auto"
        mt={{ base: 12, md: 32 }}
        align="stretch"
      >
        <Box sx={fieldStyles}>
          <TextField text="Juoma lasissa:" value={drink} onChange={setDrink} />
        </Box>

        <Box sx={fieldStyles}>
          <FormControl>
            <FormLabel>Päivämäärä:</FormLabel>
            <Input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </FormControl>
        </Box>
      </VStack>

      {/* Action buttons */}
      <Flex
        justify="space-between"
        maxW="620px"
        mx="auto"
        mt={16}
        gap={4}
        sx={{
          ".chakra-button": {
            width: "130px",
            height: "44px",
            bg: "black",
            color: "white",
            borderColor: "black",
            borderRadius: "6px",
          },
          ".chakra-button:hover": {
            bg: "#333",
            color: "white",
          },
        }}
      >
        <CustomButton text="Takaisin" onClick={handleBack} />

        <CustomButton text="Lähetä" onClick={handleSubmit} />
      </Flex>

      {/* Submission feedback */}
      {message && (
        <Text mt={6} textAlign="center" color="black" role="status">
          {message}
        </Text>
      )}
    </Box>
  );
}
