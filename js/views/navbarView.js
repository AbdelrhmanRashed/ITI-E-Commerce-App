class NavbarView {
  #getCartBadge = document.querySelector(".nav__cart-badge");

  updateCartBadge(count) {
    const badge = this.#getCartBadge;
    if (!badge) return;

    badge.textContent = count;

    // Hide badge if cart is empty
    if (count === 0) {
      badge.style.display = "none";
    } else {
      badge.style.display = "flex";
    }
  }

  initCartBadge(count) {
    this.updateCartBadge(count);
  }
}

export default new NavbarView();
