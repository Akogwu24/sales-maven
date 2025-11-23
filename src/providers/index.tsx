import { ReactNode } from "react";
import { ThemeProvider } from "./theme-provider";
import NextJSTopLoader from "nextjs-toploader";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <NextJSTopLoader color="oklch(0.61 0.22 292.72)" />

        {children}
      </ThemeProvider>
    </>
  );
}
