import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import SubFooter from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist in Santa Monica, CA",
  description: "Licensed clinical psychologist in Santa Monica, CA specializing in anxiety, trauma, EMDR, and burnout therapy for adults. In-person and telehealth sessions available.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main style={{ paddingTop: "60px" }}>{children}</main>
        <SubFooter />
      </body>
    </html>
  );
}
