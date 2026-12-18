import {ItemCard} from "../Itemlist.jsx";
import {categoryThemes} from "./categoryThemes.js";

export default function SportsElements() {
    const sportsElements=[[14, "Shoes", "Shoes from woodland", "👟", 3499],
        [15, "Badminton racket", "Lightweight badminton racket from Yonex", "🏸", 1999],
        [16, "Yoga mat", "6 mm anti-slip yoga mat from Decathlon", "🧘", 699],
        [17, "Bicycle", "21-speed mountain bicycle from Hero", "🚲", 8999],
        [30, "Football", "Size 5 training football from Nivia", "⚽", 599],
        [31, "Cricket bat", "English willow cricket bat from SG", "🏏", 4999],
        [32, "Dumbbells", "Pair of 5 kg rubber dumbbells from Kore", "🏋️", 1299],
        [33, "Water bottle", "1-litre insulated sports bottle from Milton", "🧴", 349]]

    return(
        <section className="pt-8">
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                <span className={`h-3 w-3 shrink-0 rounded-full ${categoryThemes.sports.heading}`} aria-hidden="true" />
                Sports</h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {sportsElements.map(([id, name, desc, emoji, price]) => (<ItemCard key={id} id={id} name={name} desc={desc} emoji={emoji} price={price} theme="sports" />))}
            </ul>
        </section>
    )
}