export const metadata = {
  title: 'ITE WSDip Virtual Forum',
  description: 'AI-Powered Education Focus Group — ITE',
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
