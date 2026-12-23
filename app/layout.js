import "./globals.css";
import { ThemeProvider } from "@/app/context/ThemeContext";
import BodyWrapper from "@/app/components/BodyWrapper";
import { ChatProvider, ChatBubble } from "@octovoz/chat-react";
export const metadata = {
  title: "portfolio",
  description: "My personal portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex flex-col font-sans bg-black">
        <ChatProvider host="https://cpbxapi.agbisp.net" site="ZD9U156xHoGDdq2rovhEYhfN">
        <ThemeProvider>
          <BodyWrapper>{children}</BodyWrapper>
                <ChatBubble />

        </ThemeProvider>

        </ChatProvider>
      </body>
    </html>
  );
}
