import {useState} from "react";
import {Link} from "react-router-dom";

// Sample data until the app has a backend.
const offers = [
    {icon: "🏦", title: "10% instant discount", desc: "On credit cards, min. order ₹1,500"},
    {icon: "🚚", title: "Free delivery", desc: "On your first order, no minimum"},
    {icon: "🎟️", title: "Coupon WELCOME100", desc: "₹100 off orders above ₹999"},
];

const topPicks = [
    {id: 1, name: "Classic analog watch", emoji: "⌚", price: 2499, mrp: 3999, rating: 4.4},
    {id: 2, name: "Cotton formal shirt", emoji: "👔", price: 899, mrp: 1499, rating: 4.2},
    {id: 3, name: "Running shoes", emoji: "👟", price: 2999, mrp: 4999, rating: 4.5},
    {id: 4, name: "Leather wallet", emoji: "👛", price: 599, mrp: 999, rating: 4.1},
];

const deals = [
    {id: 11, name: "Wireless earbuds", emoji: "🎧", price: 1299, mrp: 3499},
    {id: 12, name: "Backpack 30L", emoji: "🎒", price: 999, mrp: 2199},
    {id: 13, name: "Sunglasses", emoji: "🕶️", price: 699, mrp: 1599},
    {id: 14, name: "Smart band", emoji: "📟", price: 1799, mrp: 3999},
    {id: 15, name: "Coffee mug set", emoji: "☕", price: 449, mrp: 899},
    {id: 16, name: "Desk lamp", emoji: "💡", price: 799, mrp: 1499},
];

const categories = [
    {title: "Fashion for you", tiles: [["👕", "T-shirts"], ["👗", "Dresses"], ["🧢", "Caps"], ["🧥", "Jackets"]]},
    {title: "Upgrade your gadgets", tiles: [["📱", "Phones"], ["💻", "Laptops"], ["🎧", "Audio"], ["⌚", "Watches"]]},
    {title: "Home essentials", tiles: [["🛋️", "Furniture"], ["🍳", "Kitchen"], ["🛏️", "Bedding"], ["🪴", "Decor"]]},
    {title: "Sports & fitness", tiles: [["👟", "Shoes"], ["🏸", "Rackets"], ["🧘", "Yoga"], ["🚲", "Cycling"]]},
];

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const percentOff = (price, mrp) => Math.round(((mrp - price) / mrp) * 100);

const card = "rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900";
const sectionTitle = "text-xl font-bold text-slate-900 dark:text-white";
const seeMore = "text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400";

// Own component so every product keeps its own "added" state.
function ProductCard({name, emoji, price, mrp, rating}) {
    const [added, setAdded] = useState(false);

    return (
        <li className={`${card} flex flex-col p-4 hover:shadow-lg motion-safe:transition`}>
            <div className="flex h-36 items-center justify-center rounded-xl bg-slate-50 text-6xl dark:bg-zinc-800" aria-hidden="true">
                {emoji}
            </div>
            <h3 className="mt-3 font-medium text-slate-900 dark:text-white">{name}</h3>
            {rating && (
                <p className="mt-1 text-sm text-amber-600 dark:text-amber-400">
                    ★ {rating} <span className="sr-only">out of 5</span>
                </p>
            )}
            <p className="mt-1 mb-4 flex flex-wrap items-baseline gap-x-2">
                <span className="text-lg font-bold text-slate-900 dark:text-white">{rupees(price)}</span>
                <span className="text-sm text-slate-500 line-through dark:text-zinc-500">{rupees(mrp)}</span>
                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{percentOff(price, mrp)}% off</span>
            </p>
            <button
                onClick={() => setAdded(true)}
                disabled={added}
                className="mt-auto cursor-pointer rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 disabled:cursor-default disabled:bg-emerald-100 disabled:text-emerald-800 motion-safe:transition dark:disabled:bg-emerald-500/15 dark:disabled:text-emerald-300"
            >
                {added ? "✓ Added to cart" : "Add to cart"}
            </button>
        </li>
    );
}

export default function Dashboard() {
    return (
        <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-8 sm:px-6">
            {/* Hero offer banner */}
            <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-600 to-teal-600 p-8 text-white shadow-lg sm:p-12">
                <div className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
                <p className="text-sm font-semibold tracking-wide text-emerald-100 uppercase">Winter sale is live</p>
                <h1 className="mt-2 max-w-xl text-3xl font-bold tracking-tight sm:text-5xl">Up to 50% off on fashion & gadgets</h1>
                <p className="mt-3 max-w-lg text-emerald-50">Fresh deals every day. Offers end 31 December.</p>
                <Link
                    to="/items"
                    className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-emerald-800 shadow-md hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:transition"
                >
                    Shop now
                </Link>
            </section>

            {/* Offers strip */}
            <section aria-label="Offers" className="grid gap-4 sm:grid-cols-3">
                {offers.map(({icon, title, desc}) => (
                    <div key={title} className={`${card} flex items-center gap-4 p-5`}>
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl dark:bg-emerald-500/10" aria-hidden="true">
                            {icon}
                        </span>
                        <div>
                            <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
                            <p className="text-sm text-slate-500 dark:text-zinc-400">{desc}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Top picks */}
            <section>
                <div className="mb-4 flex items-baseline justify-between">
                    <h2 className={sectionTitle}>Top picks for you</h2>
                    <Link to="/items" className={seeMore}>See all</Link>
                </div>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5">
                    {topPicks.map((p) => <ProductCard key={p.id} {...p} />)}
                </ul>
            </section>

            {/* Today's deals: horizontal scroller */}
            <section className={`${card} p-6`}>
                <div className="mb-4 flex items-baseline justify-between">
                    <h2 className={sectionTitle}>
                        Today's deals <span className="ml-2 rounded-full bg-rose-100 px-2.5 py-0.5 align-middle text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">Ends tonight</span>
                    </h2>
                    <Link to="/items" className={seeMore}>See all deals</Link>
                </div>
                <ul className="flex snap-x gap-4 overflow-x-auto pb-2">
                    {deals.map(({id, name, emoji, price, mrp}) => (
                        <li key={id} className="w-44 shrink-0 snap-start">
                            <Link to="/items" className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500">
                                <div className="relative flex h-40 items-center justify-center rounded-xl bg-slate-50 text-5xl group-hover:bg-emerald-50 motion-safe:transition dark:bg-zinc-800 dark:group-hover:bg-emerald-500/10">
                                    <span aria-hidden="true">{emoji}</span>
                                    <span className="absolute top-2 left-2 rounded-md bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                                        {percentOff(price, mrp)}% off
                                    </span>
                                </div>
                                <p className="mt-2 truncate text-sm font-medium text-slate-900 dark:text-white">{name}</p>
                                <p className="text-sm">
                                    <span className="font-bold text-slate-900 dark:text-white">{rupees(price)}</span>{" "}
                                    <span className="text-slate-500 line-through dark:text-zinc-500">{rupees(mrp)}</span>
                                </p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Explore more */}
            <section>
                <h2 className={`${sectionTitle} mb-4`}>Explore more</h2>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map(({title, tiles}) => (
                        <li key={title} className={`${card} flex flex-col p-5`}>
                            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">{title}</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {tiles.map(([emoji, label]) => (
                                    <Link
                                        key={label}
                                        to="/items"
                                        className="rounded-xl text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                                    >
                                        <span className="flex h-20 items-center justify-center rounded-xl bg-slate-50 text-3xl hover:bg-emerald-50 motion-safe:transition dark:bg-zinc-800 dark:hover:bg-emerald-500/10" aria-hidden="true">
                                            {emoji}
                                        </span>
                                        <span className="mt-1 block text-xs text-slate-600 dark:text-zinc-400">{label}</span>
                                    </Link>
                                ))}
                            </div>
                            <Link to="/items" className={`${seeMore} mt-4`}>See more</Link>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
