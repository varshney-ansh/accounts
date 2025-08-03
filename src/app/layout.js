import { DM_Sans } from "next/font/google";
import "./globals.css";

const slewSans = DM_Sans({
  variable: "--slew-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Slew Account",
  metadataBase: new URL(process.env.baseurl_dev),
  description: "Manage your info, privacy and security to make Slew work better for you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.png" type="image/png" />
      <body className={`${slewSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
