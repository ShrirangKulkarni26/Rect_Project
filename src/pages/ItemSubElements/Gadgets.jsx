import {useCallback, useEffect, useState} from "react";
import {ItemCard} from "../Itemlist.jsx";
import {categoryThemes} from "./categoryThemes.js";

const API_URL = "https://fakestoreapi.com/products/category/electronics";
// The API returns US dollars; the store shows whole rupees.
const USD_TO_INR = 85;

// Turns one API product into the props ItemCard expects.
function toItem(p) {
    const desc = p.description.length > 80 ? `${p.description.slice(0, 80)}…` : p.description;
    return {id: p.id, name: p.title, desc, emoji: "🔌", price: Math.round(p.price * USD_TO_INR)};
}

export default function Gadgets() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // useCallback keeps the same function between renders, so the effect below
    // (which lists it as a dependency) runs once instead of after every setState.
    // Every setState here runs inside a .then/.catch/.finally callback, i.e. after the
    // request finishes, never synchronously, so it is safe to start from an effect.
    const loadProducts = useCallback(() => {
        return fetch(API_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => setItems(data.map(toItem)))
            .catch(() => setError("Could not load gadgets. Check your connection and try again."))
            .finally(() => setLoading(false));
    }, []); // no outside values used, so the function never needs to change

    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    // Retry resets the screen in the click handler (not in the effect), then reuses loadProducts.
    function handleRetry() {
        setLoading(true);
        setError(null);
        loadProducts();
    }

    return(
        <section className="pt-8">
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                <span className={`h-3 w-3 shrink-0 rounded-full ${categoryThemes.gadgets.heading}`} aria-hidden="true" />
                Gadgets</h2>

            {loading && (
                <p role="status" className="text-slate-600 dark:text-zinc-400">Loading gadgets…</p>
            )}

            {!loading && error && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/40">
                    <p className="text-red-700 dark:text-red-300">{error}</p>
                    <button
                        onClick={handleRetry}
                        className="mt-3 cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-zinc-900 dark:text-red-300"
                    >
                        Retry
                    </button>
                </div>
            )}

            {!loading && !error && (
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                    {items.map((item) => (<ItemCard key={item.id} {...item} theme="gadgets" />))}
                </ul>
            )}
        </section>
    )
}
