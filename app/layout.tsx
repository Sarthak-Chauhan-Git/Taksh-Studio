import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "Taksh Studio",
  description: "Business Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-[#111827] text-white">
        <nav style={{
          height: "90px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(17, 24, 39, 0.8)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          fontWeight: 700,
          fontSize: "1.1rem",
          letterSpacing: "0.05em"
        }}>
          🚀 Navbar Coming Soon! 🛠️
        </nav>
        {children}
        <ToastContainer position="bottom-right" theme="dark" />
      </body>
    </html>
  );
}
