import { FormControl, FormLabel, Input } from "@chakra-ui/react"

type TextFieldProps = {
  text: string
  placeholder?: string
}

const TextField = ({ text, placeholder = "Enter value" }: TextFieldProps) => {
  return (
    <FormControl>
      <FormLabel>{text}</FormLabel>
      <Input placeholder={placeholder} />
    </FormControl>
  )
}

export default TextField

