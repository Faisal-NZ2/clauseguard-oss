import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClauseGuard OSS — Private, Open-Source Contract Red-Flag Scanner",
  description:
    "Spot toxic freelance contract clauses before you sign. 100% local-first PDF extraction and Bring-Your-Own-Key (BYOK) Gemini analysis—your contract never touches our servers.",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ClauseGuard OSS — Private Contract Red-Flag Scanner",
    description:
      "Local-first, open-source AI contract scanner for freelancers using your own Gemini API key.",
    type: "website",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('clauseguard_theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#18181B] dark:bg-[#111113] dark:text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
