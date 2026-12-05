import "./globals.css";

import { Header } from "../components/header";
import { HeaderCondicional } from "../components/header-condicional";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="antialiased">
      <body className="min-h-full flex flex-col">
        <HeaderCondicional>
          <Header />
        </HeaderCondicional>
        {children}
      </body>
    </html>
  );
}