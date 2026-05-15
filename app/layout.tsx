import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Freelance Invoice Escrow Tracker',
  description: 'Track client payments through escrow platforms. Aggregate Upwork, Fiverr, and bank payments in one dashboard with automated follow-up reminders.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="203c30c6-8f98-484e-af2f-edd0bc4eda2e"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
