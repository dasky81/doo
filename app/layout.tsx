import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL("https://doo.tools"),title:{default:"doo.tools — Free Online Tools",template:"%s | doo.tools"},description:"Free online tools for PDF, images, QR codes, domains, security, text and developers.",applicationName:"doo.tools",robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
