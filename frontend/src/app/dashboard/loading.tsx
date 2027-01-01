export default function DashboardLoading() {
    return (
        <div
            className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-8 animate-pulse"
            aria-busy="true"
            aria-label="Loading dashboard workspace"
        >
            {/* Header skeleton */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="h-7 w-48 rounded-md bg-zinc-200" />
                    <div className="h-4 w-72 max-w-full rounded-md bg-zinc-200" />
                </div>
                <div className="h-9 w-40 rounded-md bg-zinc-200" />
            </div>

            {/* KPI cards skeleton */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="rounded-lg border border-zinc-200 bg-white p-5 space-y-3"
                    >
                        <div className="h-4 w-24 rounded bg-zinc-200" />
                        <div className="h-7 w-16 rounded bg-zinc-200" />
                        <div className="h-3 w-32 rounded bg-zinc-200" />
                    </div>
                ))}
            </div>

            {/* Main grid skeleton (matches 2:1 split) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-lg border border-zinc-200 bg-white overflow-hidden">
                    <div className="border-b border-zinc-200 px-5 py-4 flex justify-between items-center">
                        <div className="h-5 w-36 rounded bg-zinc-200" />
                        <div className="h-4 w-14 rounded bg-zinc-200" />
                    </div>
                    <div className="p-5 space-y-4">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="grid grid-cols-5 gap-4 items-center">
                                <div className="h-4 rounded bg-zinc-200" />
                                <div className="h-4 rounded bg-zinc-200" />
                                <div className="h-4 rounded bg-zinc-200" />
                                <div className="h-5 w-16 rounded-full bg-zinc-200" />
                                <div className="h-4 rounded bg-zinc-200" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-white overflow-hidden">
                    <div className="border-b border-zinc-200 px-5 py-4">
                        <div className="h-5 w-36 rounded bg-zinc-200" />
                    </div>
                    <div className="divide-y divide-zinc-200">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="p-5 space-y-3">
                                <div className="flex justify-between items-start gap-2">
                                    <div className="space-y-2">
                                        <div className="h-4 w-28 rounded bg-zinc-200" />
                                        <div className="h-3 w-36 rounded bg-zinc-200" />
                                    </div>
                                    <div className="h-5 w-16 rounded-full bg-zinc-200" />
                                </div>
                                <div className="flex justify-between">
                                    <div className="h-3 w-24 rounded bg-zinc-200" />
                                    <div className="h-3 w-20 rounded bg-zinc-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}