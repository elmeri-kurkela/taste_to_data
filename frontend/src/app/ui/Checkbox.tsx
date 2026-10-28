import { Checkbox } from "@chakra-ui/react";

type CheckboxProps = {
  text: string;
  isChecked: boolean;
  onChange: (checked: boolean) => void;
};

export const CheckboxComponent = ({
  text,
  isChecked,
  onChange,
}: CheckboxProps) => {
  // Chakra exposes the native boolean through the change event.
  return (
    <Checkbox
      isChecked={isChecked}
      onChange={(event) => onChange(event.target.checked)}
      width="100%"
      justifyContent="space-between"
      flexDirection="row-reverse"
      sx={{
        ".chakra-checkbox__control": {
          backgroundColor: "card", // needs to be changed??
          borderColor: "card", // needs to be changed??
          width: "20px",
          height: "20px",
        },
      }}
    >
      {text}
    </Checkbox>
  );
};
