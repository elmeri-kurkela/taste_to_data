import type { MouseEventHandler } from "react"

type ButtonProps = {
  text: string
  onClick: MouseEventHandler<HTMLButtonElement>
}

const Button = ({ text, onClick }: ButtonProps) => {
  return (
    <button
      type="button"
      style={{
        margin: "10px",
      }}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default Button
