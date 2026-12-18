import {ItemCard} from "../Itemlist.jsx";
import {categoryThemes} from "./categoryThemes.js";

export default function FashionElements() {
    const fashionElements=[[1, "Shirt", "Shirt from Parker", "👔", 1299],
        [2, "T-shirt", "Cotton crew-neck T-shirt from Levi's", "👕", 999],
        [3, "Dress", "Floral summer dress from Zara", "👗", 2999],
        [4, "Cap", "Adjustable baseball cap from Puma", "🧢", 599],
        [5, "Jacket", "Winter puffer jacket from Columbia", "🧥", 6499],
        [18, "Jeans", "Slim-fit stretch denim jeans from Wrangler", "👖", 2199],
        [19, "Sneakers", "Everyday canvas sneakers from Converse", "👟", 3999],
        [20, "Handbag", "Leather tote handbag from Caprese", "👜", 2499],
        [21, "Sunglasses", "Polarised aviator sunglasses from Ray-Ban", "🕶️", 7999]];

    return(
        <section className="pt-8">
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                <span className={`h-3 w-3 shrink-0 rounded-full ${categoryThemes.fashion.heading}`} aria-hidden="true" />
                Fashion</h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {fashionElements.map(([id, name, desc, emoji, price]) => (<ItemCard key={id} id={id} name={name} desc={desc} emoji={emoji} price={price} theme="fashion" />))}
            </ul>
        </section>
    )

}