export default function ErrorPage() {
    return (
        <main className="flex flex-1 items-center justify-center px-4 py-16">
            <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900/50 dark:bg-zinc-900">
                <div aria-hidden="true" className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600 dark:bg-red-500/15 dark:text-red-400">
                    !
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">A problem has occured</h1>
            </div>
        </main>
    )
}
