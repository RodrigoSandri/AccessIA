"use client";

import { usePathname } from "next/navigation";

// Mostra o Header do site em todas as páginas, exceto no painel (/dashboard),
// que tem a sua própria barra lateral.
export function HeaderCondicional({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    if (pathname?.startsWith("/dashboard")) {
        return null;
    }

    return <>{children}</>;
}