import { Box, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

type ContainerProps = {
  text: string;
  children: ReactNode;
};

export const ChartContainer = ({ text, children }: ContainerProps) => {
  return (
    <Box w="100%" display="flex" alignItems="center" flexDirection="column">
      <Text className="subtitle" marginBottom="20px">
        {text}
      </Text>
      {children}
    </Box>
  );
};
