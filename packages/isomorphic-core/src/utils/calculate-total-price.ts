export function calculateTotalPrice(
  basePrice: number,
  shippingCost: number,
  discount: number,
  taxPercentage: number,
  discountType?: 'fixed' | 'percentage'
): number {
  const discountedPrice = discountType === 'percentage'
    ? basePrice - ((basePrice * discount) / 100)
    : basePrice - discount;
  // const discountedPrice = basePrice - discount;
  const taxAmount = (discountedPrice * taxPercentage) / 100;
  const total =
    Number(discountedPrice) + Number(shippingCost) + Number(taxAmount);
  return total;
}
