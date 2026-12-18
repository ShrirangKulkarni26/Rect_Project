import {Link} from "react-router-dom";

const features = [
    {icon: "🛍️", title: "Curated products", text: "Watches, shirts, shoes and more from brands you trust.", link:"/items"},
    {icon: "🔒", title: "Secure checkout", text: "Pay safely with a quick and simple payment flow.", link:"/payment"},
    {icon: "👤", title: "Your account", text: "Track your orders and manage your profile in one place.", link:"/profile"},
];

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40";

const primaryBtn =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full " +
    "bg-linear-to-r from-emerald-600 to-teal-500 px-9 py-3.5 font-semibold tracking-wide text-white " +
    "shadow-lg shadow-emerald-600/30 ring-1 ring-white/20 ring-inset " +
    "motion-safe:transition-all motion-safe:duration-200 " +
    "hover:from-emerald-500 hover:to-teal-400 hover:shadow-xl hover:shadow-emerald-500/40 motion-safe:hover:-translate-y-0.5 " +
    "active:translate-y-0 active:scale-[0.98] active:shadow-md " +
    "dark:shadow-emerald-500/20 " + focusRing;

const secondaryBtn =
    "inline-flex items-center justify-center rounded-full border-2 border-emerald-500/60 bg-white/60 px-9 py-3.5 " +
    "font-semibold tracking-wide text-emerald-800 backdrop-blur " +
    "motion-safe:transition-all motion-safe:duration-200 " +
    "hover:border-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-lg hover:shadow-emerald-600/25 motion-safe:hover:-translate-y-0.5 " +
    "active:translate-y-0 active:scale-[0.98] " +
    "dark:border-emerald-400/60 dark:bg-transparent dark:text-emerald-200 dark:hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-emerald-950 " +
    focusRing;

export default function Home() {
    return (
        <main className="flex flex-1 flex-col">
            {/* Hero: grows to fill the screen so the page never looks half empty */}
            <section className="relative flex flex-1 items-center overflow-hidden bg-linear-to-br from-emerald-50 via-white to-teal-100 dark:from-emerald-950 dark:via-zinc-950 dark:to-teal-950">
                {/* soft decorative glows */}
                <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-emerald-300/40 blur-3xl dark:bg-emerald-500/20" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-teal-300/40 blur-3xl dark:bg-teal-500/20" />

                <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6">
                    <span className="mb-5 rounded-full border border-emerald-200 bg-white/70 px-4 py-1 text-sm font-medium text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                        New arrivals every week
                    </span>
                    <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl dark:text-white">
                        Shop smarter with{" "}
                        <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                            ECom
                        </span>
                    </h1>
                    <p className="mt-5 max-w-xl text-base text-emerald-900/80 sm:text-lg dark:text-emerald-100/80">
                        Discover quality products at great prices. Log in to start shopping and manage your orders.
                    </p>
                    <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                        <Link to="/login" className={primaryBtn}>
                            {/* shine that sweeps across on hover */}
                            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-sm motion-safe:transition-all motion-safe:duration-700 group-hover:left-[120%]" />
                            <span className="relative">Login</span>
                            <span aria-hidden="true" className="relative motion-safe:transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                        <Link to="/items" className={secondaryBtn}>
                            Browse items
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="bg-white dark:bg-zinc-950">
                <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-14 sm:grid-cols-3 sm:px-6">
                    {features.map(({icon, title, text, link}) => (
                        <div
                            key={title}
                            className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 transition-colors hover:border-emerald-300 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:hover:border-emerald-700"
                        ><Link to={link}>
                            <div aria-hidden="true" className="mb-4 flex size-11 items-center justify-center rounded-xl bg-emerald-600 text-xl shadow-sm dark:bg-emerald-500">
                                {icon}
                            </div>
                            <h2 className="mb-2 text-lg font-semibold text-emerald-950 dark:text-white">{title}</h2>
                            <p className="text-[0.95rem] text-slate-600 dark:text-zinc-400">{text}</p>
                        </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-emerald-900 text-emerald-100 dark:bg-emerald-950">
                <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm sm:flex-row sm:px-6">
                    <span className="font-semibold">ECom</span>
                    <span className="text-emerald-200/80">© {new Date().getFullYear()} ECom. All rights reserved.</span>
                </div>
            </footer>
        </main>
    );
}
