import { FormControl, FormLabel, Input } from "@chakra-ui/react";

type TextFieldProps = {
  text: string;
  placeholder?: string;
  type?: "text" | "number";
  value?: string;
  onChange?: (value: string) => void;
};

export const TextField = ({
  text,
  placeholder,
  type = "text",
  value,
  onChange,
}: TextFieldProps) => {
  // Optional callback keeps this reusable for controlled and display-only fields.
  return (
    <FormControl>
      <FormLabel>{text}</FormLabel>
      <Input
        bg="white"
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </FormControl>
  );
};
