import {useDispatch, useSelector} from "react-redux";
import {Link, NavLink, Outlet} from "react-router-dom";
import React from "react"
import {addToCart, removeFromCart} from "../cartReducer/CartSlice.jsx";
import {formatPrice} from "../utils/formatPrice.js";
import {categoryThemes} from "./ItemSubElements/categoryThemes.js";

// Defined at module level so React keeps it as the same component between renders.
// `theme` is an optional category key ("fashion", "gadgets", "home", "sports");
// without it the card keeps the emerald brand look.
//Bind it in react memo
export const ItemCard = React.memo(function ItemCard({id, name, desc, emoji, price, theme}){
    const t = categoryThemes[theme] ?? categoryThemes.emerald;
    const dispatch = useDispatch();
    // Read from the store, so the button and the cart bar always agree.
    const inCart = useSelector((state) => state.cart.cartItems.some((item) => item.name === name));

    function handleClick() {
        if (inCart) {
            dispatch(removeFromCart({name}));
        } else {
            dispatch(addToCart({id, name, desc, emoji, price}));
        }
    }

    return(<li
            className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs before:absolute before:inset-y-0 before:left-0 before:w-1 before:opacity-60 hover:shadow-lg hover:before:opacity-100 motion-safe:transition motion-safe:duration-200 motion-safe:before:transition-opacity motion-safe:hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:shadow-black/40 ${t.itemBar} ${t.itemHoverBorder}`}
        >
            <div className={`mb-4 flex h-36 items-center justify-center rounded-xl text-6xl ${t.emojiBg}`} aria-hidden="true">
                {emoji}
            </div>
            <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">{name}</h3>
            <p className="text-[0.95rem] text-slate-600 dark:text-zinc-400">{desc}</p>
            <p className={`mt-3 text-lg font-bold ${t.price}`}>{formatPrice(price)}</p>
            <button
                onClick={handleClick}
                aria-label={inCart ? `Remove ${name} from cart` : `Add ${name} to cart`}
                className={`mt-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-black shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition ${t.button}`}
            >
                {inCart ? "Remove" : "Add"}
            </button>
        </li>
    )
}
)

// Shared by the tab bar and the category picker (module-private, so not exported).
// Counts match the item arrays in ItemSubElements/*. `to` doubles as the categoryThemes key.
const categories = [
    {to: "fashion", name: "Fashion", tab: "Fashion", emoji: "👔", blurb: "Shirts, jeans, sneakers and more", count: 9},
    {to: "gadgets", name: "Gadgets", tab: "Gadgets", emoji: "📱", blurb: "Phones, laptops, earbuds and more", count: 8},
    {to: "home", name: "Home & Kitchen", tab: "Home", emoji: "🏠", blurb: "Sofas, cookware, lamps and more", count: 8},
    {to: "sports", name: "Sports", tab: "Sports", emoji: "⚽", blurb: "Rackets, bikes, yoga mats and more", count: 8},
];

// Outline colour comes from each theme's `ring`.
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2";

// Returns a NavLink className function for the given theme (emerald for "All categories").
function tabClass(t) {
    return ({isActive}) => {
        const base = `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium motion-safe:transition ${focusRing} ${t.ring}`;
        return isActive
            ? `${base} ${t.tabActive}`
            : `${base} border-slate-300 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 ${t.tabIdle}`;
    };
}

// Element of the /items parent route: page heading, category tabs, then the child route.
export default function ItemsLayout() {
    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <header className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-yellow-600">Shop by category</h1>
                <p className="mt-2 text-slate-600 dark:text-black">Pick a category to browse its items and add them to your cart.</p>
            </header>
            <nav aria-label="Product categories" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                <ul className="flex w-max gap-2 py-1 sm:w-auto sm:flex-wrap">
                    <li><NavLink to="/items" end className={tabClass(categoryThemes.emerald)}>All categories</NavLink></li>
                    {categories.map((c) => (
                        <li key={c.to}>
                            <NavLink to={`/items/${c.to}`} className={tabClass(categoryThemes[c.to])}>
                                {c.tab} <span aria-hidden="true">{c.emoji}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <Outlet />
        </div>
    )
}

// Index route of /items: one large clickable card per category, tinted with its theme.
export function CategoryPicker() {
    return (
        <section className="pt-8" aria-label="All categories">
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((c) => {
                    const t = categoryThemes[c.to];
                    return (
                        <li key={c.to}>
                            <Link
                                to={`/items/${c.to}`}
                                className={`flex h-full flex-col rounded-2xl border p-6 shadow-xs hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 dark:hover:shadow-black/40 ${t.card} ${focusRing} ${t.ring}`}
                            >
                                <span className={`mb-4 flex h-20 w-20 items-center justify-center rounded-xl text-5xl ${t.emojiTile}`} aria-hidden="true">{c.emoji}</span>
                                <span className="text-xl font-semibold text-slate-900 dark:text-white">{c.name}</span>
                                <span className="mt-1 text-[0.95rem] text-slate-600 dark:text-zinc-300">{c.blurb}</span>
                                <span className={`mt-4 inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 text-sm font-medium ${t.count}`}>{c.count} items</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </section>
    )
}
