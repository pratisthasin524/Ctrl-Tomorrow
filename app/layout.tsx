import "@/app/globals.css";
import { Inter_Tight } from "next/font/google";
import { GlobalProvider } from "@/context/GlobalContext";
import { ErrorBoundary } from "@/components/shell/ErrorBoundary";

const inter = Inter_Tight({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`} suppressHydrationWarning>
        <ErrorBoundary>
          <GlobalProvider>
            {children}
          </GlobalProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}