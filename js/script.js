const cartCountElement = document.getElementById("cartCount");
const cartButton = document.getElementById("cartBtn");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

let cartCount = 0;

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    if (cartCountElement) {
      cartCountElement.textContent = cartCount;
    }
    button.textContent = "تمت الإضافة | Added";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = "أضف إلى السلة | Add to Cart";
      button.disabled = false;
    }, 1200);
  });
});

if (cartButton) {
  cartButton.addEventListener("click", () => {
    const message =
      cartCount === 0
        ? "السلة فارغة. أضف منتجاتك المفضلة أولًا. | Your cart is empty. Add favorites first."
        : `لديك ${cartCount} منتج في السلة | You have ${cartCount} item${cartCount > 1 ? "s" : ""} in your cart.`;
    alert(message);
  });
}

if (newsletterForm && emailInput && formMessage) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!email) {
      formMessage.textContent = "من فضلك أدخل بريدًا إلكترونيًا صحيحًا | Please enter a valid email.";
      return;
    }

    formMessage.textContent = "شكرًا لاشتراكك! أهلا بك في Mohamed Store | Thanks for subscribing!";
    newsletterForm.reset();
  });
}

if (contactForm && contactMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactMessage.textContent =
      "تم إرسال الرسالة بنجاح. سنرد عليك قريبًا | Message sent successfully. We will reply shortly.";
    contactForm.reset();
  });
}
