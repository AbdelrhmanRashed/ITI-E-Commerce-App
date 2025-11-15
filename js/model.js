import { API_URL } from "./config.js";

//Application state
export const state = {
  products: [],
  cart: [],
};

//load products from API
export async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);

    state.products = data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

//Add product to cart
export function addToCart(id) {
  const product = state.products.find((product) => product.id === id);

  const existing = state.cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
    existing.totalPrice = existing.quantity * Number(product.price);
  } else {
    state.cart.push({
      ...product,
      quantity: 1,
      totalPrice: Number(product.price),
    });
  }

  persistCart();
}

//increase quantity of a cart item
export function increaseQuantity(id) {
  const item = state.cart.find((prod) => prod.id === id);
  if (!item) return;
  item.quantity++;
  item.totalPrice = item.quantity * Number(item.price);
  persistCart();
}

//decrease quantity of a cart item
export function decreaseQuantity(id) {
  const item = state.cart.find((prod) => prod.id === id);
  if (!item) return;

  if (item.quantity > 1) {
    item.quantity--;
    item.totalPrice = item.quantity * Number(item.price);
  } else {
    state.cart = state.cart.filter((product) => product.id !== id);
  }

  persistCart();
}

//delete item from cart
export function deleteItem(id) {
  state.cart = state.cart.filter((product) => product.id !== id);
  persistCart();
}

//purchase all items in cart
export function purchase() {
  state.cart = [];
  persistCart();
}

//persist cart to session storage
function persistCart() {
  sessionStorage.setItem("cart", JSON.stringify(state.cart));
}

//initialize cart from session storage
function Init() {
  const storage = sessionStorage.getItem("cart");
  if (storage) state.cart = JSON.parse(storage);
}

Init();
