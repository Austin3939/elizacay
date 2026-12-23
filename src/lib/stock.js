export function stockLabel(variant) {
  if (!variant?.availableForSale) return 'Sold out'
  if (variant.currentlyNotInStock) return 'Backorder'
  return null
}

export function stockMessage(variant) {
  if (!variant?.availableForSale) return 'This item is currently unavailable to order.'
  if (variant.currentlyNotInStock) return 'This item is out of stock but can be ordered now. It will ship when it is back in stock; timing may vary.'
  return null
}
