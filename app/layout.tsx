// Root layout: wraps the entire app and provides AuthContext provider
import './globals.css';
import { AuthProvider } from '../context/AuthContext';

// export const metadata = {
//   title: 'ExpenseTracker',
//   description: 'Gestion de déplacements et frais'
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="fr">
//       <body>
//         <AuthProvider>
//           {children}
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }

import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Open_Sans } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: "ExpenseTracker - Gérez vos dépenses facilement",
  description: "Application moderne de suivi des dépenses avec chatbot intégré et support client",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${openSans.variable} antialiased`}>
      <body className="font-sans">
        <AuthProvider>
          
        
        {children}</AuthProvider></body>
    </html>
  )
}
