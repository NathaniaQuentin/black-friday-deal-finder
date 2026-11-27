// Verdict math and money formatting for Friday Verdict. Every number shown on
// the site comes from these helpers, so a discount badge can never disagree
// with the two prices printed beside it.

export function percentOff(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function usd(amount) {
  return "$" + Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

// Verdict badge class: real deals get the green treatment, strong deals amber,
// modest deals a plain grey chip. The verdict text itself lives in data.js.
export function verdictClass(verdict) {
  if (verdict === "REAL DEAL") return "verdict-real";
  if (verdict === "STRONG DEAL") return "verdict-strong";
  return "verdict-modest";
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  const day = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Makassar",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Makassar",
  });
  return `${day}, ${time} WITA`;
}

export function totalSavings(deals) {
  return deals.reduce((sum, deal) => sum + savings(deal), 0);
}

export function bestDiscount(deals) {
  return deals.reduce((best, deal) => Math.max(best, percentOff(deal)), 0);
}
