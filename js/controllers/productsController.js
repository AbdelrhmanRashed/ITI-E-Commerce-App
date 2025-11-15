import * as model from "../model.js";
import productsView from "../views/productsView.js";
import navbarView from "../views/navbarView.js";

async function controlAllProducts() {
  try {
    //handle spinner
    productsView.renderSpinner();

    //Fetching Data
    await model.loadProducts();

    //render Product
    productsView.render(model.state.products);

    //render categories
    productsView.renderCategories(model.state.products);
  } catch (err) {
    console.error(err);
  }
}

function controlAddToCart(id) {
  model.addToCart(id);
  console.log(model.state.cart);
  productsView.showToast();
  navbarView.updateCartBadge(model.state.cart.length);
}

function init() {
  controlAllProducts();
  productsView.addHandlerAddToCart(controlAddToCart);
  navbarView.initCartBadge(model.state.cart.length);
}
init();
