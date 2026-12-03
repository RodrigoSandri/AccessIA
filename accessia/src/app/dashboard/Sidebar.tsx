"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    IconCasa,
    IconLugar,
    IconModerar,
    IconPainel,
    IconPremio,
} from "./icons";

const menu = [
    { href: "/dashboard", rotulo: "Dashboard", Icone: IconPainel },
    {
        href: "/dashboard/contribuicoes",
        rotulo: "Moderar contribuições",
        Icone: IconModerar,
        mostrarPendentes: true,
    },
    { href: "/estabelecimentos", rotulo: "Estabelecimentos", Icone: IconLugar },
    { href: "/recompensas", rotulo: "Recompensas", Icone: IconPremio },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const [pendentes, setPendentes] = useState<number | null>(null);
    const [saindo, setSaindo] = useState(false);
    const [erroLogout, setErroLogout] = useState("");

    useEffect(() => {
        async function carregarPendentes() {
            try {
                const resposta = await fetch("/api/dashboard", {
                    cache: "no-store",
                });

                if (!resposta.ok) return;

                const resultado: { pendentes: number } = await resposta.json();
                setPendentes(resultado.pendentes);
            } catch {
                // o contador é só um complemento; se falhar, não aparece
            }
        }

        carregarPendentes();
    }, []);

    async function sair() {
        setSaindo(true);
        setErroLogout("");

        try {
            const resposta = await fetch("/api/auth", {
                method: "DELETE",
            });

            if (!resposta.ok) {
                throw new Error("Não foi possível encerrar a sessão.");
            }

            router.replace("/login");
            router.refresh();
        } catch {
            setErroLogout("Não foi possível sair. Tente novamente.");
            setSaindo(false);
        }
    }

    function estaAtivo(href: string) {
        if (href === "/dashboard") return pathname === "/dashboard";
        return pathname === href || pathname.startsWith(`${href}/`);
    }

    return (
        <aside
            aria-label="Menu do painel"
            className="flex w-full shrink-0 flex-col gap-6 bg-gray-950 px-4 py-6 text-gray-300 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:overflow-y-auto"
        >
            <Link
                href="/"
                className="rounded-lg px-3 text-2xl font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >
                AccessIA
            </Link>

            <nav aria-label="Seções do painel" className="flex-1">
                <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Administração
                </p>

                <ul className="flex flex-col gap-1">
                    {menu.map(({ href, rotulo, Icone, mostrarPendentes }) => {
                        const ativo = estaAtivo(href);

                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    aria-current={ativo ? "page" : undefined}
                                    className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                                        ativo
                                            ? "bg-white/10 font-semibold text-white shadow-[inset_3px_0_0_#93c5fd]"
                                            : "font-medium hover:bg-white/5 hover:text-white"
                                    }`}
                                >
                                    <Icone className="shrink-0" />
                                    <span className="flex-1">{rotulo}</span>

                                    {mostrarPendentes &&
                                        pendentes !== null &&
                                        pendentes > 0 && (
                                            <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-sm font-bold text-amber-950">
                                                {pendentes}
                                            </span>
                                        )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
                <Link
                    href="/"
                    className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-base font-medium hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                    <IconCasa className="shrink-0" />
                    Voltar ao site
                </Link>

                {erroLogout && (
                    <p
                        role="alert"
                        className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800"
                    >
                        {erroLogout}
                    </p>
                )}

                <button
                    type="button"
                    onClick={sair}
                    disabled={saindo}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-gray-600 px-5 py-2 font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {saindo ? "Saindo..." : "Sair"}
                </button>
            </div>
        </aside>
    );
}
