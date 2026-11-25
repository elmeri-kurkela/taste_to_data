import { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Text,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Select,
} from "@chakra-ui/react";

import RadioSelector from "../ui/RadioSelector";
import { TextField } from "../ui/TextField";
import { CustomButton } from "../ui/CustomButton";

type Product = {
  beer_id: number;
  beer_name: string;
};

const cups = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

export default function CupIdentification() {
  const [selectedCup, setSelectedCup] = useState("");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [newProductName, setNewProductName] = useState("");
  const [sessionCode, setSessionCode] = useState("");
  const [message, setMessage] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load existing products
  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data: Product[] = await response.json();

        if (active) {
          setProducts(data);
        }
      } catch (error) {
        console.error(error);

        if (active) {
          setMessage("Tuotteiden lataaminen epäonnistui.");
        }
      }
    };

    void loadProducts();

    return () => {
      active = false;
    };
  }, []);

  // Back button
  const handleBack = () => {
    window.location.href = "/";
  };

  // Add new product
  const handleAddProduct = async () => {
    const name = newProductName.trim();

    if (!name || isAdding) {
      return;
    }

    const existing = products.find(
      (product) => product.beer_name.toLowerCase() === name.toLowerCase(),
    );

    if (existing) {
      setSelectedProductId(String(existing.beer_id));
      setNewProductName("");
      setMessage("Tuote on jo olemassa ja valittiin listasta.");
      return;
    }

    setIsAdding(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Tuotteen lisääminen epäonnistui.");
        return;
      }

      const newProduct: Product = result;

      setProducts((previous) =>
        [...previous, newProduct].sort((a, b) =>
          a.beer_name.localeCompare(b.beer_name),
        ),
      );

      setSelectedProductId(String(newProduct.beer_id));
      setNewProductName("");

      setMessage(
        `Tuote lisätty! ${newProduct.beer_name} (ID: ${newProduct.beer_id})`,
      );
    } catch (error) {
      console.error(error);
      setMessage("Yhteys palvelimeen epäonnistui.");
    } finally {
      setIsAdding(false);
    }
  };

  // Submit button
  const handleSubmit = async () => {
    if (!selectedCup || !selectedProductId || !/^\d{8}$/.test(sessionCode)) {
      setMessage(
        "Valitse lasi, tuote ja anna maistelukerran tunnus muodossa ppkkvvvv.",
      );
      return;
    }

    if (isSaving) {
      return;
    }

    setIsSaving(true);
    setMessage("Haetaan maistelukertaa...");

    try {
      const response = await fetch("/api/cup-identifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          glass: selectedCup,
          productId: Number(selectedProductId),
          sessionCode,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(
          result.message || "Maistelukerran haku tai tallennus epäonnistui.",
        );
        return;
      }

      if (result.status !== "success") {
        setMessage("Palvelimen vastaus oli odottamaton.");
        return;
      }

      setMessage(
        `Maistelukerta ${result.sessionCode} löytyi! ` +
          `Päivitettyjä maisteluja: ${result.updatedSessions}. ` +
          `Yhteensä löytyi: ${result.matchedSessions}.`,
      );
    } catch (error) {
      console.error(error);
      setMessage("Yhteys palvelimeen epäonnistui.");
    } finally {
      setIsSaving(false);
    }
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
    ".chakra-input, .chakra-select": {
      background: "#D9D9D9",
      color: "black",
      textAlign: "center",
      height: "48px",
    },
  };

  const buttonStyles = {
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
        spacing={10}
        maxW="620px"
        mx="auto"
        mt={{ base: 12, md: 24 }}
        align="stretch"
      >
        <Box sx={fieldStyles}>
          <FormControl>
            <FormLabel>Juoma lasissa:</FormLabel>

            <Select
              placeholder="Valitse tuote"
              value={selectedProductId}
              onChange={(event) => setSelectedProductId(event.target.value)}
            >
              {products.map((product) => (
                <option key={product.beer_id} value={product.beer_id}>
                  {product.beer_name}
                </option>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box sx={fieldStyles}>
          <TextField
            text="Lisää uusi tuote:"
            value={newProductName}
            onChange={setNewProductName}
          />
        </Box>

        <Flex justify="flex-end" sx={buttonStyles}>
          <CustomButton
            text={isAdding ? "Lisätään..." : "Lisää tuote"}
            onClick={handleAddProduct}
          />
        </Flex>

        <Box sx={fieldStyles}>
          <FormControl>
            <FormLabel>Maistelukerta:</FormLabel>
            <Input
              type="text"
              inputMode="numeric"
              placeholder="ppkkvvvv"
              maxLength={8}
              value={sessionCode}
              onChange={(event) =>
                setSessionCode(
                  event.target.value.replace(/\D/g, "").slice(0, 8),
                )
              }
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
        sx={buttonStyles}
      >
        <CustomButton text="Takaisin" onClick={handleBack} />

        <CustomButton
          text={isSaving ? "Tallennetaan..." : "Lähetä"}
          onClick={handleSubmit}
        />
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
