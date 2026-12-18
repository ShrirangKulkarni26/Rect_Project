//In this page, useSelector hook will be used to get access of the items from the cartSlicer and will be displayed here.

import {ErrorBoundary} from "react-error-boundary"
import {useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {emptyCart} from "../cartReducer/CartSlice.jsx";
import {cartTotal, formatPrice} from "../utils/formatPrice.js";

export default function Payment() {
//store the values
    const orderedItems = useSelector(state => state.cart.cartItems);
    const itemQuantity = useSelector(state => state.cart.itemQuantity);
    const dispatch = useDispatch();
    const [paid, setPaid] = useState(false);
    // Sum of all cart prices (items without a price count as 0).
    const total = cartTotal(orderedItems);

    function handlePay() {
        // No real payment gateway yet: confirm the order and clear the cart.
        dispatch(emptyCart());
        setPaid(true);
    }

    function displayItems(item){
        return (
                <li
                    key={item.name}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-emerald-600 before:opacity-60 hover:border-emerald-400/60 hover:shadow-lg hover:before:opacity-100 motion-safe:transition motion-safe:duration-200 motion-safe:before:transition-opacity motion-safe:hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900 dark:before:bg-emerald-400 dark:hover:border-emerald-400/50 dark:hover:shadow-black/40"
                >
                    <div className="mb-4 flex h-16 items-center justify-center rounded-xl bg-slate-50 text-6xl dark:bg-zinc-800" aria-hidden="true">
                        {item.emoji}
                    </div>
                    <h2 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white" >{item.name}</h2>
                    <p className="text-[0.95rem] text-slate-600 dark:text-zinc-400">{item.desc}</p>
                    <p className="mt-3 text-lg font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(item.price)}</p>
                </li>
        )
    }


function fallback(){
    return <h1 className="rounded-xl border border-red-200 bg-red-50 p-4 text-lg font-semibold text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">There is a probblem</h1>
}

    return(
        <main className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
            {/*Error Boundary is established in case of any errors*/}
            <ErrorBoundary fallback={fallback} onError={(error)=>{console.log(error)}}>
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-emerald-900/5 ring-1 ring-black/5 before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-linear-to-r before:from-emerald-500 before:to-teal-400 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/5">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">This is Payment</h1>
                </div>
                <h2 className="mt-10 mb-5 border-b border-slate-200 pb-3 text-sm font-semibold tracking-wider text-emerald-700 uppercase dark:border-zinc-800 dark:text-emerald-400">Your items</h2>
                {paid ? (
                    <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/40">
                        <p className="text-4xl" aria-hidden="true">✅</p>
                        <p className="mt-2 text-lg font-semibold text-emerald-800 dark:text-emerald-200">Payment successful!</p>
                        <p className="mt-1 text-sm text-emerald-700/80 dark:text-emerald-300/80">Thank you for your order.</p>
                        <Link to="/items" className="mt-4 inline-block text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-300">
                            Continue shopping
                        </Link>
                    </div>
                ) : (
                    <>
                        <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
                            {orderedItems.map((item)=>{return displayItems(item); })}
                        </ul>
                        {itemQuantity === 0 && (
                            <p className="text-sm text-slate-500 dark:text-zinc-400">Your cart is empty. Add something from Items to pay.</p>
                        )}

                        {itemQuantity > 0 && (
                            <section aria-label="Order summary" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
                                <h2 className="mb-4 text-sm font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">Order summary</h2>
                                <dl className="space-y-2 text-sm">
                                    <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                                        <dt>Subtotal ({itemQuantity} {itemQuantity === 1 ? "item" : "items"})</dt>
                                        <dd>{formatPrice(total)}</dd>
                                    </div>
                                    <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                                        <dt>Delivery</dt>
                                        <dd className="font-medium text-emerald-700 dark:text-emerald-400">Free</dd>
                                    </div>
                                    <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-emerald-950 dark:border-zinc-800 dark:text-white">
                                        <dt>Total</dt>
                                        <dd>{formatPrice(total)}</dd>
                                    </div>
                                </dl>
                            </section>
                        )}

                        <button
                            type="button"
                            onClick={handlePay}
                            disabled={itemQuantity === 0}
                            className="group mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-emerald-600 to-teal-500 px-6 py-3.5 font-semibold tracking-wide text-white shadow-lg shadow-emerald-600/30 ring-1 ring-white/20 ring-inset hover:from-emerald-500 hover:to-teal-400 hover:shadow-xl hover:shadow-emerald-500/40 focus-visible:ring-4 focus-visible:ring-emerald-500/40 focus-visible:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0 motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 dark:shadow-emerald-500/20 dark:disabled:from-zinc-700 dark:disabled:to-zinc-700"
                        >
                            {itemQuantity > 0 ? `Pay ${formatPrice(total)}` : "Pay now"}
                            {itemQuantity > 0 && <span className="rounded-full bg-white/20 px-2 py-0.5 text-sm">{itemQuantity} {itemQuantity === 1 ? "item" : "items"}</span>}
                            <span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-1 group-disabled:translate-x-0">→</span>
                        </button>
                    </>
                )}
            </ErrorBoundary>
        </main>
    );
}
