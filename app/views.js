// HTML views for Friday Verdict: the deal list and the single-deal page.
// Every value from the data is escaped before it reaches the page, and every
// price, discount and verdict is rendered from the same deal object, so the
// list and the detail page can never disagree about a deal.

import { percentOff, savings, usd, verdictClass, checkedLabel } from "./verdict.js";
import { SORTS } from "./filters.js";

const escape = (value) =>
  String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

export function dealCard(deal) {
  const pct = percentOff(deal);
  return `<article class="card">
  <div class="card-top"><span class="chip">${escape(deal.category)}</span><span class="chip store">${escape(deal.store)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="prices"><strong class="sale">${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save">You save ${usd(savings(deal))}</p>
  <p><span class="verdict ${verdictClass(deal.verdict)}">${escape(deal.verdict)}</span></p>
  <p class="checked">Checked ${checkedLabel(deal.checked)}</p>
  <p><a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} &nearr;</a></p>
</article>`;
}

export function controls(state, allDeals, categoryOptions, storeOptions) {
  const option = (value, current) =>
    `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(value)}</option>`;
  return `<section class="controls" aria-label="Search and filter deals">
  <label>Search <input id="q" type="search" placeholder="Try “headphones”, “TV”, “Dyson”…" value="${escape(state.query)}"></label>
  <label>Category <select id="category">${categoryOptions.map((c) => option(c, state.category)).join("")}</select></label>
  <label>Store <select id="store">${storeOptions.map((s) => option(s, state.store)).join("")}</select></label>
  <label>Min. discount <select id="minDiscount">
    ${[0, 20, 30, 40, 50].map((n) => `<option value="${n}"${state.minDiscount === n ? " selected" : ""}>${n === 0 ? "Any" : n + "% or more"}</option>`).join("")}
  </select></label>
  <label>Sort by <select id="sort">${Object.entries(SORTS).map(([key, label]) => `<option value="${escape(key)}"${key === state.sort ? " selected" : ""}>${escape(label)}</option>`).join("")}</select></label>
  <label class="toggle"><input id="realOnly" type="checkbox"${state.realOnly ? " checked" : ""}> Real deals only</label>
</section>`;
}

export function listView(state, shown, total, stats) {
  return `<section class="hero">
  <p class="kicker">BLACK FRIDAY &middot; CYBER MONDAY &middot; 27&ndash;30 NOV 2026</p>
  <h1>Friday Verdict</h1>
  <p class="tagline">Real Black Friday deals, checked by hand today — with an honest verdict on each one.</p>
  <p class="stats"><strong>${total} deals</strong> &middot; <strong>${stats.stores} stores</strong> &middot; <strong>${usd(stats.totalSavings)} total savings</strong> &middot; best cut <strong>${stats.bestDiscount}% off</strong></p>
</section>
${controls(state, total, stats.categories, stats.storesList)}
<p class="count" id="count">Showing ${shown.length} of ${total} deals</p>
${shown.length === 0 ? '<p class="empty">No deal matches those filters. Loosen the discount or clear the search.</p>' : `<div class="grid">${shown.map(dealCard).join("")}</div>`}
<section class="method">
  <h2>How every price was checked</h2>
  <p>Each deal was read on Friday 27 November 2026 in a deals source that names the store and the price — The Verge, Benzinga, Best Buy's own Black Friday release, 9to5Toys and Good Housekeeping. The check time and the source are printed on every deal, and the store link goes to that store's own listing. Prices move fast on Black Friday, so confirm the price at checkout before you buy.</p>
  <p><strong>REAL DEAL</strong> means a lowest-ever price or a cut near half. <strong>STRONG DEAL</strong> is a solid cut on a good product. <strong>MODEST DEAL</strong> is a small cut — worth knowing, not worth chasing.</p>
</section>`;
}

export function detailView(deal, others) {
  const pct = percentOff(deal);
  const compare =
    others.length === 0
      ? ""
      : `<section class="compare"><h2>Same product, other stores</h2><ul>${others
          .map(
            (other) =>
              `<li><strong>${escape(other.store)}</strong> — ${usd(other.price)} (${percentOff(other)}% off) <a href="${escape(other.url)}" target="_blank" rel="noopener">View at ${escape(other.store)} &nearr;</a></li>`,
          )
          .join("")}</ul><p>Buy from whichever store ships faster or cheaper to you.</p></section>`;
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <p><span class="chip">${escape(deal.category)}</span> <span class="chip store">${escape(deal.store)}</span></p>
  <h1>${escape(deal.title)}</h1>
  <p class="prices big"><strong class="sale">${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save">You save ${usd(savings(deal))} — ${pct}% off the usual price.</p>
  <p><span class="verdict ${verdictClass(deal.verdict)}">${escape(deal.verdict)}</span></p>
  <p class="note">${escape(deal.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(deal.source)}</dd>
  </dl>
  <p><a class="store-link big-link" href="${escape(deal.url)}" target="_blank" rel="noopener">Find it at ${escape(deal.store)} &nearr;</a></p>
  <p class="checked">Prices were live when checked on Black Friday, 27 Nov 2026. Confirm the price at checkout — Black Friday prices move during the day.</p>
</article>
${compare}`;
}

export function missingView() {
  return `<h1>Deal not found</h1><p>There is no deal at this address.</p><p><a href="#/">See all deals</a></p>`;
}
