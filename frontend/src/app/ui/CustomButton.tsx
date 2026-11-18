import { Button } from "@chakra-ui/react";

type DefaultButtonProps = {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export const CustomButton = ({
  text,
  onClick,
  type = "button",
}: DefaultButtonProps) => {
  return (
    <Button
      type={type}
      rounded="3xl"
      size={{ base: "sm", md: "md" }}
      bg="primary"
      color="black"
      variant="outline"
      onClick={onClick}
    >
      {text}
    </Button>
  );
};
