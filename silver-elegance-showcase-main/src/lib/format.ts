export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export const finalPrice = (price: number, discount: number) =>
  Math.round(price * (1 - discount / 100) * 100) / 100;
