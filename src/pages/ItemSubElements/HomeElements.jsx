import {ItemCard} from "../Itemlist.jsx";
import {categoryThemes} from "./categoryThemes.js";

export default function HomeElements() {
    const homeElements=[[10, "Sofa", "Three-seater fabric sofa from Urban Ladder", "🛋️", 24999],
        [11, "Cookware set", "Non-stick cookware set from Prestige", "🍳", 2799],
        [12, "Bedsheet", "Double bedsheet with pillow covers from Bombay Dyeing", "🛏️", 1099],
        [13, "Plant pot", "Ceramic plant pot from Ugaoo", "🪴", 449],
        [26, "Table lamp", "Wooden bedside table lamp from Philips", "💡", 1299],
        [27, "Wall clock", "Silent-sweep wall clock from Ajanta", "🕰️", 799],
        [28, "Curtains", "Blackout window curtains from Spaces", "🪟", 1499],
        [29, "Dinner set", "18-piece ceramic dinner set from Borosil", "🍽️", 3499]]

    return(
        <section className="pt-8">
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                <span className={`h-3 w-3 shrink-0 rounded-full ${categoryThemes.home.heading}`} aria-hidden="true" />
                Home &amp; Kitchen</h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {homeElements.map(([id, name, desc, emoji, price]) => (<ItemCard key={id} id={id} name={name} desc={desc} emoji={emoji} price={price} theme="home" />))}
            </ul>
        </section>
    )
}