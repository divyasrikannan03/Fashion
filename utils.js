function formatPrice(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function calculateTotals(cart) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const gstRate = 0.18;
  const shippingFee = subtotal > 999 ? 0 : 99;

  const gst = subtotal * gstRate;
  const total = subtotal + gst + shippingFee;

  return {
    subtotal,
    gst,
    shipping: shippingFee,
    total
  };
}
