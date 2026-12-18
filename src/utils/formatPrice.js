// Formats whole rupees the Indian way, e.g. 12497 -> "₹12,497".
export function formatPrice(n) {
    return `₹${(Number(n) || 0).toLocaleString("en-IN")}`;
}

// Sum of item prices; items without a price count as 0.
export function cartTotal(items) {
    return items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
}
