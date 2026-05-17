import type { Metadata } from 'next'
import './globals.css'

import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Genora AI',
  description:
    'Premium AI content generation platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111',
              color: '#fff',
              border:
                '1px solid rgba(255,255,255,0.08)',
            },
          }}
        />
      </body>
    </html>
  )
}