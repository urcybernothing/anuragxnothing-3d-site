import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { SITE_URL } from "./site";
const title = "ANURAGXNOTHING — Digital products, bots & APIs built with intent";
const description = "Independent developer building considered websites, Telegram systems and APIs. From the first sketch to the final deploy.";
export const metadata: Metadata = {
 metadataBase:new URL(SITE_URL),title,description,alternates:{canonical:"/"},
 openGraph:{title,description,type:"website",url:"/"},
 twitter:{card:"summary_large_image",title,description},
};
export const viewport:Viewport={themeColor:"#e9e7df",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}