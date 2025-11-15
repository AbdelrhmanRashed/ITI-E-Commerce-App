class cartView {
  #parentElement = document.querySelector("#cartItems");
  #cartLength = document.querySelector("#cartLength");
  #totalPrice = document.querySelector("#totalPrice");
  #confirmBox = document.querySelector("#confirmBox");
  #emptyCartMessage = document.querySelector("#emptyCartMessage");
  #cartContent = document.querySelector("#cartContent");

  //render cart items
  render(data) {
    // Check if cart is empty
    if (data.length === 0) {
      this.#renderEmptyCartMessage();
      return;
    }

    // Show cart content and hide empty message
    this.#showCartContent();
    this.#clear();
    const cartItems = this.#generateMarkUp(data);
    this.#parentElement.insertAdjacentHTML("afterbegin", cartItems);
    this.#renderLength(data.length);
    this.#renderCartTotalPrice(data);
    console.log(data);
  }

  //render empty cart message
  #renderEmptyCartMessage() {
    if (this.#emptyCartMessage) {
      this.#emptyCartMessage.style.display = "flex";
    }
    if (this.#cartContent) {
      this.#cartContent.style.display = "none";
    }
  }

  //show cart content
  #showCartContent() {
    if (this.#emptyCartMessage) {
      this.#emptyCartMessage.style.display = "none";
    }
    if (this.#cartContent) {
      this.#cartContent.style.display = "block";
    }
  }

  //render cart length
  #renderLength(dataLength) {
    this.#cartLength.innerText = dataLength;
  }

  //render total price of cart
  #renderCartTotalPrice(products) {
    const totalCartPrice = products.reduce((acc, curr) => {
      return acc + curr.totalPrice;
    }, 0);

    this.#totalPrice.innerText = `$${totalCartPrice.toFixed(2)}`;
  }

  //generate markup for cart items
  #generateMarkUp(cartItems) {
    return cartItems.map((item) => this.#generateCart(item)).join("");
  }

  //generate markup for single cart item
  #generateCart(item) {
    return `
    <div class="cart-item" data-id="${item.id}">
      <div class="product-info">
        <div class="image">
          <img src="${item.image}" alt="${item.title}" />
        </div>
        <div>
          <h3>${item.title}</h3>
          <p>
            <strong>Description:</strong>
            <span class="description">${item.description}</span>
          </p>
          <p><strong>Category:</strong> ${item.category}</p>
          <span class="in-stock">● In Stock (${item.rating.count} Pcs)</span>
        </div>
      </div>

      <div class="price">$${item.price.toFixed(2)}</div>

      <div class="quantity-wrapper">
        <button class="decrease-quantity">-</button>
        <span class="quantity">${item.quantity}</span>
        <button class="increase-quantity">+</button>
      </div>

      <div class="total total-price-of-product">$${item.totalPrice.toFixed(2)}
      </div>
      <div class="delete">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-6"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </div>
    </div>
  `;
  }

  #clear() {
    this.#parentElement.innerHTML = "";
  }

  //event handlers
  addHandlerIncDecQuantity(handler) {
    this.#parentElement.addEventListener("click", function (e) {
      const decBtn = e.target.closest(".decrease-quantity");
      const incBtn = e.target.closest(".increase-quantity");
      if (!decBtn && !incBtn) return;

      const item = e.target.closest(".cart-item");
      const id = Number(item.dataset.id);

      if (decBtn) handler("decrease", id);
      if (incBtn) handler("increase", id);
    });
  }

  addHandlerDeleteItem(handler) {
    this.#parentElement.addEventListener("click", (e) => {
      const delBtn = e.target.closest(".delete");
      if (!delBtn) return;

      const item = e.target.closest(".cart-item");
      if (!item) return;
      const id = Number(item.dataset.id);

      this.#confirmBox.classList.add("show");

      const btnNo = this.#confirmBox.querySelector("#confirmNo");
      const btnDelete = this.#confirmBox.querySelector("#confirmDelete");

      const close = () => this.#confirmBox.classList.remove("show");

      btnNo.addEventListener(
        "click",
        function () {
          close();
        },
        { once: true }
      );

      btnDelete.addEventListener(
        "click",
        function () {
          handler(id);
          close();
        },
        { once: true }
      );
    });
  }

  addHandlerPurchase(handler) {
    const purchaseBtn = document.querySelector("#purchaseBtn");
    purchaseBtn.addEventListener("click", (e) => {
      const confirmed = confirm(
        "Are you sure you want to purchase these items?"
      );
      if (!confirmed) return;
      handler();
    });
  }
}
export default new cartView();
