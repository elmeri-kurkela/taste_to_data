import type { PropsWithChildren } from "react"
import { Header } from "./Header"

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}
