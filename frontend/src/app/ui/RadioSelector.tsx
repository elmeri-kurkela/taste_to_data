import { useRadio, useRadioGroup, Box, Flex } from "@chakra-ui/react";

import type { UseRadioProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface RadioBoxProps extends UseRadioProps {
  children: ReactNode;
}

interface RadioSelectorProps {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

const RadioBox = ({ children, ...props }: RadioBoxProps) => {
  const { getInputProps, getRadioProps } = useRadio(props);

  const input = getInputProps();
  const radio = getRadioProps();

  return (
    <Box as="label">
      <input {...input} hidden />

      <Box
        {...radio}
        display="flex"
        alignItems="center"
        justifyContent="center"
        px={4}
        h="34px"
        cursor="pointer"
        borderRadius="md"
        borderWidth="1px"
        _checked={{
          bg: "primary",
          color: "secondary",
        }}
        _hover={{
          borderColor: "primary",
        }}
        backgroundColor="white"
      >
        {children}
      </Box>
    </Box>
  );
};

function RadioSelector({ options, value, onChange }: RadioSelectorProps) {
  // The parent owns the selected value so it can include it in the submission.
  const { getRootProps, getRadioProps } = useRadioGroup({
    value,
    onChange,
  });

  return (
    <Flex className="radio-selector" gap={2} {...getRootProps()}>
      {options.map((option) => (
        <RadioBox key={option} {...getRadioProps({ value: option })}>
          {option}
        </RadioBox>
      ))}
    </Flex>
  );
}

/*
Example Usage

import { useState } from "react";
import RadioSelector from "./components/radioselector";

function App() {
  const [props, setProps] = useState("Low");
  const sweetness = ["Low", "Meadium-Low", "Medium", "Medium-High", "High"];

  return (
    <div>
      <RadioSelector options={sweetness} value={props} onChange={setProps} />
    </div>
  );
}

*/

export default RadioSelector;
