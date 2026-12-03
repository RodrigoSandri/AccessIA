"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    IconCoracao,
    IconLugar,
    IconMais,
    IconModerar,
    IconRelogio,
    IconSeta,
} from "./icons";

interface DadosDashboard {
    estabelecimentos: number;
    contribuicoes: number;
    pendentes: number;
}

export default function Dashboard() {
    const [dados, setDados] = useState<DadosDashboard | null>(null);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        async function carregarDados() {
            try {
                const resposta = await fetch("/api/dashboard", {
                    cache: "no-store",
                });

                if (!resposta.ok) {
                    throw new Error("Falha ao carregar o dashboard.");
                }

                const resultado: DadosDashboard = await resposta.json();
                setDados(resultado);
            } catch {
                setErro(true);
            }
        }

        carregarDados();
    }, []);

    const cards = [
        {
            titulo: "Estabelecimentos",
            valor: dados?.estabelecimentos,
            descricao: "Lugares cadastrados na plataforma",
            Icone: IconLugar,
            estilo: "border-gray-200 bg-white",
            cor: "bg-blue-100 text-blue-700",
            texto: "text-gray-900",
            textoSecundario: "text-gray-600",
        },
        {
            titulo: "Contribuições",
            valor: dados?.contribuicoes,
            descricao: "Informações compartilhadas pela comunidade",
            Icone: IconCoracao,
            estilo: "border-gray-200 bg-white",
            cor: "bg-teal-100 text-teal-700",
            texto: "text-gray-900",
            textoSecundario: "text-gray-600",
        },
        {
            titulo: "Contribuições pendentes",
            valor: dados?.pendentes,
            descricao: "Informações que aguardam verificação",
            Icone: IconRelogio,
            estilo: "border-amber-200 bg-amber-50",
            cor: "bg-amber-200 text-amber-900",
            texto: "text-amber-950",
            textoSecundario: "text-amber-900",
        },
    ];

    // Barra de moderação: assume que as pendentes fazem parte do total
    const total = dados?.contribuicoes ?? 0;
    const pendentes = dados?.pendentes ?? 0;
    const percentualPendentes =
        total > 0 ? Math.min(100, Math.round((pendentes / total) * 100)) : 0;

    const acoes = [
        {
            href: "/dashboard/contribuicoes",
            titulo: "Moderar contribuições",
            texto: "Aprove ou recuse o que a comunidade enviou.",
            Icone: IconModerar,
        },
        {
            href: "/estabelecimentos",
            titulo: "Ver estabelecimentos",
            texto: "Confira os lugares cadastrados na plataforma.",
            Icone: IconLugar,
        },
        {
            href: "/contribuir",
            titulo: "Fazer contribuição",
            texto: "Compartilhe informações sobre acessibilidade.",
            Icone: IconMais,
        },
    ];

    return (
        <>
            <header className="border-b border-gray-200 bg-white px-6 py-6 sm:px-10">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Dashboard
                        </h1>

                        <p className="mt-1 text-gray-600">
                            Visão geral da plataforma AccessIA
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900">
                        Acesso restrito a administradores
                    </span>
                </div>
            </header>

            <main className="px-6 py-8 sm:px-10">
                <div className="mx-auto flex max-w-6xl flex-col gap-8">
                    <section aria-labelledby="resumo-titulo">
                        <h2
                            id="resumo-titulo"
                            className="mb-4 text-xl font-semibold text-gray-900"
                        >
                            Resumo geral
                        </h2>

                        {erro && (
                            <p
                                role="alert"
                                className="mb-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800"
                            >
                                Não foi possível carregar os dados. Atualize a
                                página e tente novamente.
                            </p>
                        )}

                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {cards.map(
                                ({
                                    titulo,
                                    valor,
                                    descricao,
                                    Icone,
                                    estilo,
                                    cor,
                                    texto,
                                    textoSecundario,
                                }) => (
                                    <article
                                        key={titulo}
                                        className={`rounded-2xl border p-6 shadow-sm ${estilo}`}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <h3
                                                className={`text-sm font-medium ${textoSecundario}`}
                                            >
                                                {titulo}
                                            </h3>

                                            <div
                                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${cor}`}
                                            >
                                                <Icone />
                                            </div>
                                        </div>

                                        <p
                                            className={`mt-3 text-4xl font-bold ${texto}`}
                                            aria-live="polite"
                                        >
                                            {valor === undefined ? "—" : valor}
                                        </p>

                                        <p
                                            className={`mt-2 text-sm ${textoSecundario}`}
                                        >
                                            {descricao}
                                        </p>
                                    </article>
                                ),
                            )}
                        </div>
                    </section>

                    <section
                        aria-labelledby="moderacao-titulo"
                        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-6">
                            <div className="max-w-2xl">
                                <h2
                                    id="moderacao-titulo"
                                    className="text-xl font-bold text-gray-900"
                                >
                                    Gestão administrativa
                                </h2>

                                <p className="mt-2 leading-7 text-gray-600">
                                    Analise as informações enviadas pela
                                    comunidade e acompanhe as contribuições que
                                    aguardam moderação.
                                </p>
                            </div>

                            <Link
                                href="/dashboard/contribuicoes"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                            >
                                Moderar contribuições
                                <IconSeta />
                            </Link>
                        </div>

                        <div className="mt-6">
                            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                                <span className="font-medium text-gray-700">
                                    Aguardando análise
                                </span>

                                <span className="text-gray-600">
                                    {dados
                                        ? `${pendentes} de ${total} contribuições (${percentualPendentes}%)`
                                        : "Carregando pendências..."}
                                </span>
                            </div>

                            <div
                                role="progressbar"
                                aria-label="Contribuições aguardando análise"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={percentualPendentes}
                                className="h-3 w-full overflow-hidden rounded-full bg-gray-200"
                            >
                                <div
                                    className="h-full rounded-full bg-amber-500"
                                    style={{ width: `${percentualPendentes}%` }}
                                />
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="acoes-titulo">
                        <h2
                            id="acoes-titulo"
                            className="mb-4 text-xl font-semibold text-gray-900"
                        >
                            Ações rápidas
                        </h2>

                        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {acoes.map(({ href, titulo, texto, Icone }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                    >
                                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                                            <Icone />
                                        </span>

                                        <span>
                                            <span className="block font-semibold text-gray-900">
                                                {titulo}
                                            </span>
                                            <span className="mt-1 block text-sm text-gray-600">
                                                {texto}
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <footer className="pb-4 text-center text-sm text-gray-500">
                        AccessIA — Acessibilidade com informação e colaboração.
                    </footer>
                </div>
            </main>
        </>
    );
}
