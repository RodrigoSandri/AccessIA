"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";

// Mostra o Header do site em todas as páginas, exceto no painel (/dashboard),
// que tem a sua própria barra lateral.
export function HeaderCondicional() {
    const pathname = usePathname();

    if (pathname?.startsWith("/dashboard")) {
        return null;
    }

    return <Header />;
}
