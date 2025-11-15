import { TIMEOUT_SEC } from "../config.js";

class ProductsView {
  #parentElement = document.querySelector("#productsContainer");
  #productsCategories = document.querySelector("#productsCategories");
  #toastTimer;

  //render products
  render(data) {
    const markup = this.#generateMarkUp(data);

    this.#clear();
    this.#parentElement.insertAdjacentHTML("afterbegin", markup);
  }

  //render spinner
  renderSpinner() {
    const markup = `<span class="loader"></span>`;
    this.#clear();
    this.#parentElement.insertAdjacentHTML("afterbegin", markup);
  }

  //render product categories
  renderCategories(data) {
    const markup = this.#generateCategories(data);
    this.#productsCategories.innerHTML = "";
    this.#productsCategories.insertAdjacentHTML("afterbegin", markup);
  }

  //generate markup for products
  #generateMarkUp(products) {
    return products.map((product) => this.#generateCard(product)).join("");
  }

  //generate markup for single product card
  #generateCard(product) {
    return `<div class="product">
            <div class="image">
              <img
                src=${product.image}
                alt=${product.title}
              />
              <div class="head-category">${product.category}</div>
            </div>
            <div class="content">
              <div class="product--heading">
                <h3>${product.title}</h3>
              </div>
              <p class="description">${product.description}</p>
              <div class="rating">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-6"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clip-rule="evenodd"
                  />
                </svg>

                <span class="rate-number">${product.rating.rate}</span>
              </div>
              <div class="purchase">
                <p><span class="price">${product.price}</span> $</p>
                <button class="addToCartBtn" data-id=${product.id}>Add to cart</button>
              </div>
            </div>
          </div>`;
  }

  //generate markup for product categories
  #generateCategories(products) {
    const categories = [
      ...new Set(products.map((product) => product.category)),
    ];
    return categories.map((cat) => `<li>${cat}</li>`).join("");
  }

  #clear() {
    this.#parentElement.innerHTML = "";
  }

  //event handlers
  addHandlerAddToCart(handler) {
    this.#parentElement.addEventListener("click", function (e) {
      const btn = e.target.closest(".addToCartBtn");
      if (!btn) return;

      const id = Number(btn.dataset.id);
      handler(id);
    });
  }

  //show toast notification
  showToast() {
    const toast = document.getElementById("toast");

    // Reset animation
    toast.classList.remove("show");
    toast.style.animation = "none";
    void toast.offsetHeight;
    toast.style.animation = "";

    // Show toast
    toast.classList.add("show");

    clearTimeout(this.#toastTimer);

    this.#toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, TIMEOUT_SEC * 1000);
  }
}

export default new ProductsView();
