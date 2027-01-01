import { ReactNode } from "react";
import { logout } from "@/src/actions/auth-actions";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-zinc-200 px-6 py-4 flex justify-between items-center shadow-xs">
        <div className="flex items-center space-x-3">
          <span className="text-xl font-bold tracking-tight text-emerald-700">
            AgroFlow
          </span>
          <span className="hidden sm:inline-block text-xs uppercase bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-0.5 rounded-md border border-emerald-200">
            Workspace
          </span>
        </div>

        <form action={logout}>
          <button
            type="submit"
            className="text-sm font-medium text-zinc-700 hover:text-red-600 bg-zinc-100 hover:bg-red-50 px-3.5 py-1.5 rounded-md transition-colors border border-zinc-200 hover:border-red-200 cursor-pointer"
          >
            Sign Out
          </button>
        </form>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}