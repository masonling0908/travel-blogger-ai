import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "旅游博主数字员工 | AI工作台",
  description: "专为旅游博主打造的智能数字员工工作台",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
