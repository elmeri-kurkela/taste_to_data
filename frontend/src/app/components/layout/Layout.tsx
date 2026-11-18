
import type { PropsWithChildren } from "react"
import { Header } from "./Header"
import Footer from "./Footer"

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="app-layout">
      <Header />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}
