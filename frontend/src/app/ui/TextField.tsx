import { FormControl, FormLabel, Input } from "@chakra-ui/react";

type TextFieldProps = {
  text: string;
  placeholder?: string;
};

export const TextField = ({ text, placeholder }: TextFieldProps) => {
  return (
    <FormControl>
      <FormLabel>{text}</FormLabel>
      <Input bg="white" placeholder={placeholder} />
    </FormControl>
  );
};
