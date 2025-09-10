function orderNow(product) {
  const phone = "8163716722"; 
  const message = `Hello Kelluxe, I want to order: ${product}`;
  const url = `https://wa.me/234${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}