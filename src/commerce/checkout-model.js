export function cartLines(items, lookup, currency) {
  return items.map(({ id, n }) => {
    const p = lookup(id);
    return { id, n, p, price: p?.[currency.toLowerCase()] };
  });
}
export function canOrder(lines) {
  return (
    lines.length > 0 &&
    lines.length <= 40 &&
    lines.every(
      ({ p, price, n }) =>
        p?.sell &&
        p.available &&
        Number.isSafeInteger(price) &&
        price > 0 &&
        Number.isInteger(n) &&
        n >= 1 &&
        n <= 999,
    )
  );
}
export function orderPayload(customer, currency, method, lines, online) {
  if (!canOrder(lines))
    throw Error("Check the quantities and availability in your cart.");
  if (
    !["USD", "ZiG"].includes(currency) ||
    !(
      method === "offline" ||
      (method === "online" && online.includes(currency))
    )
  )
    throw Error("Choose an available payment method.");
  return {
    name: customer.name.trim(),
    email: customer.email.trim(),
    phone: customer.phone.trim(),
    currency,
    method,
    items: lines.map(({ id, n, price }) => ({ id, n, price })),
  };
}
export function paynowUrl(value) {
  const u = new URL(value);
  if (u.origin !== "https://www.paynow.co.zw" || u.username || u.password)
    throw Error("Payment address could not be verified.");
  return u.href;
}
