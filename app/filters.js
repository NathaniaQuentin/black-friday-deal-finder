// Search, filter and sort for Friday Verdict. The list view keeps one state
// object; every control writes into it and re-renders, so the count line
// always says exactly how many deals match the current filters.

import { percentOff, savings } from "./verdict.js";

export const SORTS = {
  discount: "Biggest discount %",
  saving: "Biggest saving ($)",
  price: "Lowest sale price",
  name: "Name A–Z",
};

export function emptyState() {
  return { query: "", category: "All", store: "All", minDiscount: 0, realOnly: false, sort: "discount" };
}

export function categories(deals) {
  return ["All", ...new Set(deals.map((deal) => deal.category))];
}

export function stores(deals) {
  return ["All", ...new Set(deals.map((deal) => deal.store))];
}

export function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (query && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(query)) return false;
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (percentOff(deal) < state.minDiscount) return false;
    if (state.realOnly && deal.verdict !== "REAL DEAL") return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const copy = [...deals];
  if (sort === "discount") copy.sort((a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a));
  if (sort === "saving") copy.sort((a, b) => savings(b) - savings(a));
  if (sort === "price") copy.sort((a, b) => a.price - b.price);
  if (sort === "name") copy.sort((a, b) => a.title.localeCompare(b.title));
  return copy;
}

// Other stores selling the same product, for the detail page's comparison box.
export function sameProduct(deals, deal) {
  return deals.filter((other) => other.id !== deal.id && other.title === deal.title);
}
