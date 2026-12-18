export default function Profile() {
    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left dark:border-zinc-800 dark:bg-zinc-900">
                <div aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    P
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">This is profile page</h1>
            </div>
        </main>
    )
}
