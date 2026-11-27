// Friday Verdict router and wiring: hash routes for the list and for one deal,
// and live search / filter / sort controls that re-render the list in place.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its verdict and cross-store comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { bestDiscount, totalSavings, usd } from "./verdict.js";
import { categories, stores, emptyState, filterDeals, sortDeals, sameProduct, SORTS } from "./filters.js";
import { listView, detailView, missingView } from "./views.js";

const app = document.getElementById("app");
const state = emptyState();

// A filtered view can be shared as a link: ?q=headphones&category=Audio
// &store=Amazon&min=40&real=1&sort=saving pre-fills the same controls.
function readParams() {
  const params = new URLSearchParams(location.search);
  if (params.has("q")) state.query = params.get("q");
  if (params.has("category")) state.category = params.get("category");
  if (params.has("store")) state.store = params.get("store");
  if (params.has("min")) state.minDiscount = Number(params.get("min")) || 0;
  if (params.get("real") === "1") state.realOnly = true;
  if (params.has("sort") && params.get("sort") in SORTS) state.sort = params.get("sort");
}

function stats() {
  return {
    stores: new Set(deals.map((deal) => deal.store)).size,
    storesList: stores(deals),
    categories: categories(deals),
    totalSavings: totalSavings(deals),
    bestDiscount: bestDiscount(deals),
  };
}

function renderList() {
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  app.innerHTML = listView(state, shown, deals.length, stats());
  const query = app.querySelector("#q");
  query.addEventListener("input", () => {
    state.query = query.value;
    renderList();
    const again = app.querySelector("#q");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  app.querySelector("#category").addEventListener("change", (event) => {
    state.category = event.target.value;
    renderList();
  });
  app.querySelector("#store").addEventListener("change", (event) => {
    state.store = event.target.value;
    renderList();
  });
  app.querySelector("#minDiscount").addEventListener("change", (event) => {
    state.minDiscount = Number(event.target.value);
    renderList();
  });
  app.querySelector("#sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderList();
  });
  app.querySelector("#realOnly").addEventListener("change", (event) => {
    state.realOnly = event.target.checked;
    renderList();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((deal) => deal.id === decodeURIComponent(match[1]));
    document.title = found ? `${found.title} — ${usd(found.price)} at ${found.store} | Friday Verdict` : "Not found | Friday Verdict";
    app.innerHTML = found ? detailView(found, sameProduct(deals, found)) : missingView();
  } else {
    document.title = "Friday Verdict — Real Black Friday Deals, Checked Today";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
readParams();
render();
