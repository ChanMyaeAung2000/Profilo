import "./globals.css";
import { ThemeProvider } from "@/app/context/ThemeContext";
import BodyWrapper from "@/app/components/BodyWrapper";

export const metadata = {
  title: "portfolio",
  description: "My personal portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex flex-col font-sans bg-black">
        <ThemeProvider>
          <BodyWrapper>{children}</BodyWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
