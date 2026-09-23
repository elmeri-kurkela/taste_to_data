import { Button } from "@chakra-ui/react"

type DefaultButtonProps = {
  text: string
  onClick?: () => void
}

export const DefaultButton = ({ text, onClick }: DefaultButtonProps) => {
  return (
    <Button
      rounded="3xl"
      size={{ base: "sm", md: "md" }}
      bg="primary"
      color="black"
      variant="outline"
      onClick={onClick}
    >
      {text}
    </Button>
  )
}
