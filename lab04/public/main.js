const $ = (selector) => document.querySelector(selector);
const money = (value) => `${value} THB`;

async function api(path, options = {}) {
  const response = await fetch(path, options);
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) throw new Error(data?.error ?? `Request failed (${response.status})`);
  return data;
}

async function refresh() {
  const [shop, menu, orders] = await Promise.all([
    api("/api/shop"), api("/api/menu"), api("/api/orders"),
  ]);
  $("#shop-name").textContent = shop.name;
  $("#shop-info").textContent = `${shop.branch} · open ${shop.opens}–${shop.closes}`;

  const menuList = $("#menu");
  menuList.replaceChildren();
  for (const item of menu) {
    const row = document.createElement("li");
    const name = document.createElement("span");
    name.className = "item-name";
    name.textContent = item.name;
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = money(item.price);
    const button = document.createElement("button");
    button.textContent = item.available ? "Order" : "Sold out";
    button.disabled = !item.available;
    button.addEventListener("click", async () => {
      try {
        await api("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId: item.id, qty: 1 }),
        });
        await refresh();
      } catch (error) { alert(error.message); }
    });
    row.append(name, price, button);
    menuList.append(row);
  }

  const orderList = $("#orders");
  orderList.replaceChildren();
  for (const order of orders) {
    const row = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `#${order.id} ${order.name} × ${order.qty}`;
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = money(order.total);
    const cancel = document.createElement("button");
    cancel.className = "cancel";
    cancel.textContent = "Cancel";
    cancel.addEventListener("click", async () => {
      try {
        await api(`/api/orders/${order.id}`, { method: "DELETE" });
        await refresh();
      } catch (error) { alert(error.message); }
    });
    row.append(label, price, cancel);
    orderList.append(row);
  }
  $("#total").textContent = orders.reduce((sum, order) => sum + order.total, 0);
}

refresh().catch((error) => { document.body.prepend(document.createTextNode(error.message)); });
