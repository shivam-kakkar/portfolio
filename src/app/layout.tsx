import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata = {
  title: "Shivam Kakkar — Full-Stack Software Engineer",
  description:
    "Explore Shivam Kakkar’s work in web, mobile and backend engineering.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      {/* Browser extensions can add body attributes before hydration. */}
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {if(localStorage.theme === 'light') document.documentElement.dataset.theme = 'light'} catch {}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
