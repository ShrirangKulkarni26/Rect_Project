import {ItemCard} from "../Itemlist.jsx";
import {categoryThemes} from "./categoryThemes.js";

export default function Gadgets() {
    const gadgetElements = [[6, "Watch", "Watch from timex", "⌚", 3499],
        [7, "Phone", "5G smartphone from Samsung", "📱", 18999],
        [8, "Laptop", "14-inch thin laptop from Lenovo", "💻", 54999],
        [9, "Earbuds", "Wireless earbuds from boAt", "🎧", 1499],
        [22, "Tablet", "10-inch Android tablet from Xiaomi", "📱", 13999],
        [23, "Camera", "Mirrorless camera with kit lens from Sony", "📷", 64999],
        [24, "Smart speaker", "Voice-controlled smart speaker from Amazon", "🔊", 4499],
        [25, "Keyboard", "Wireless mechanical keyboard from Logitech", "⌨️", 7499]];

    return(
        <section className="pt-8">
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                <span className={`h-3 w-3 shrink-0 rounded-full ${categoryThemes.gadgets.heading}`} aria-hidden="true" />
                Gadgets</h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {gadgetElements.map(([id, name, desc, emoji, price]) => (<ItemCard key={id} id={id} name={name} desc={desc} emoji={emoji} price={price} theme="gadgets" />))}
            </ul>
        </section>
    )
}