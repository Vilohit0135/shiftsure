import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import { DemoStateProvider } from "./demo/_components/DemoState";
import "./globals.css";

// Overpass is based on Highway Gothic, the lettering on US road signs.
const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shiftsure: earn more across your apps, keep every account safe",
  description:
    "For drivers and delivery workers on Uber, Lyft, DoorDash and Instacart: know which app to open and where, keep your standing on every app, and have an appeal ready if you're deactivated.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${overpass.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <DemoStateProvider>{children}</DemoStateProvider>
      </body>
    </html>
  );
}
