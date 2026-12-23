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
        <ChatProvider
          host={process.env.NEXT_PUBLIC_CHAT_HOST}
          site={process.env.NEXT_PUBLIC_CHAT_SITE}
        >
        <ThemeProvider>
          <BodyWrapper>{children}</BodyWrapper>
                <ChatBubble />

        </ThemeProvider>

        </ChatProvider>
      </body>
    </html>
  );
}
