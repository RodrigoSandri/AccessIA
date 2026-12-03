import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import Sidebar from "./Sidebar";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const autenticado = await isAdmin();

    if (!autenticado) {
        redirect("/login");
    }

    return (
        <div className="flex min-h-screen flex-1 flex-col bg-gray-100 lg:flex-row">
            <Sidebar />
            <div className="min-w-0 flex-1">{children}</div>
        </div>
    );
}
