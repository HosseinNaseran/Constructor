export const hasDiscount = (p) => (p.discountPercentage || 0) >= 1;

export const finalPrice = (p) =>
  Math.round(p.price * (1 - (p.discountPercentage || 0) / 100) * 100) / 100;