import * as model from "../model.js";
import cartView from "../views/cartView.js";
import navbarView from "../views/navbarView.js";

function controlRenderCart() {
  cartView.render(model.state.cart);
  navbarView.updateCartBadge(model.state.cart.length);
}

function controlIncDecQuantity(type, id) {
  if (type === "increase") model.increaseQuantity(id);
  if (type === "decrease") model.decreaseQuantity(id);

  cartView.render(model.state.cart);
  navbarView.updateCartBadge(model.state.cart.length);
}

function controlDeleteItem(id) {
  model.deleteItem(id);
  cartView.render(model.state.cart);
  navbarView.updateCartBadge(model.state.cart.length);
}

function controlPurchase() {
  alert("Purchase successful!");
  model.purchase();
  cartView.render(model.state.cart);
  navbarView.updateCartBadge(model.state.cart.length);
}

function init() {
  controlRenderCart();
  cartView.addHandlerIncDecQuantity(controlIncDecQuantity);
  cartView.addHandlerDeleteItem(controlDeleteItem);
  cartView.addHandlerPurchase(controlPurchase);
  navbarView.initCartBadge(model.state.cart.length);
}
init();
