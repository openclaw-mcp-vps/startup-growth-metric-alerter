import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Growth Metric Alerter — Catch Churn Before It Happens',
  description: 'Connect your analytics tools and get real-time alerts when growth metrics show patterns that predict churn, plateau, or decline.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d830302f-0442-450f-a9ee-77e82bd5cf59"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
