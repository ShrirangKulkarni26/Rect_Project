import {useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {cartTotal, formatPrice} from "../utils/formatPrice.js";
import {useMemo} from "react";

export default function CartFooter(){
    // useSelector re-renders this component every time the cart changes in the store.
    const cartItems = useSelector((state) => state.cart.cartItems);
    const itemQuantity = useSelector((state) => state.cart.itemQuantity);

    const total = useMemo(()=>{ return formatPrice(cartTotal(cartItems))}, [cartItems]);

    return (
        <>
            {/* Spacer: same height as the fixed block below, so it never covers the end of the page */}
            <div className="h-32" aria-hidden="true" />

            {/* Fixed to the bottom of the screen: cart bar on top, main footer underneath */}
            <div className="fixed inset-x-0 bottom-0 z-40">
            {/* 1. Cart bar */}
            <aside
                aria-label="Your cart"
                className="border-t border-emerald-700 bg-emerald-800/95 text-emerald-50 backdrop-blur dark:border-emerald-800 dark:bg-emerald-900/95"
            >
                <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
                    <p className="flex shrink-0 items-center gap-2 text-sm font-semibold text-white" aria-live="polite">
                        Your cart
                        <span className="min-w-6 rounded-full bg-emerald-400 px-2 py-0.5 text-center text-xs font-bold text-emerald-950">
                            {itemQuantity}
                        </span>
                        <span className="sr-only">{itemQuantity === 1 ? "item" : "items"}</span>
                        {cartItems.length > 0 && (
                            <span className="whitespace-nowrap text-emerald-100">· {total}</span>
                        )}
                    </p>

                    {cartItems.length === 0 ? (
                        <p className="text-sm text-emerald-100/80">Your cart is empty. Add something from Items.</p>
                    ) : (
                        <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1">
                            {cartItems.map((item) => (
                                <li
                                    key={item.name}
                                    className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/60 bg-emerald-700/60 px-3 py-1 text-sm"
                                >
                                    <span aria-hidden="true">{item.emoji}</span>
                                    {item.name}
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Arrow to checkout, pinned to the right of the cart bar */}
                    {/* Flex row on the right edge: "Checkout" text, then the arrow, on one line */}
                    <div className="ml-auto flex shrink-0 items-center gap-3">
                        <h2 className="text-sm font-semibold tracking-wide whitespace-nowrap text-white">Checkout</h2>
                        <Link
                            to="/payment"
                            aria-label="Go to payment"
                            title="Go to payment"
                            className="group flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-950/30 hover:bg-emerald-300 focus-visible:ring-4 focus-visible:ring-emerald-300/50 focus-visible:outline-none motion-safe:transition-colors"
                        >
                            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="size-5 motion-safe:transition-transform group-hover:translate-x-0.5">
                                <path d="M4 10h12M11 5l5 5-5 5" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </aside>

            {/* 2. Main footer */}
            <footer className="border-t border-emerald-800 bg-emerald-900 text-emerald-100 dark:border-emerald-900 dark:bg-emerald-950">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-4 py-4 sm:px-6">
                    <p className="text-sm text-emerald-200/80">© {new Date().getFullYear()} ECom. All rights reserved.</p>
                </div>
            </footer>
            </div>
        </>
    )
}
