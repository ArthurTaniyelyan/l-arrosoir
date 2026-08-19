import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col font-body text-foreground"
      data-ocid="layout"
    >
      <Header />
      <main className="flex-1" data-ocid="main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
