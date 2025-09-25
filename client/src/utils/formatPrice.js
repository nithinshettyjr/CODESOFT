/**
 * Format a price in USD to Indian Rupees
 * @param {number} price - Price in USD
 * @returns {string} - Formatted price in Rupees
 */
export const formatPrice = (price) => {
  // Convert USD to INR (using a fixed conversion rate for simplicity)
  // In a real app, you'd fetch this from an API
  const conversionRate = 82.5;
  
  // Convert to INR
  const priceInRupees = price * conversionRate;
  
  // Format as Indian currency
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, // No decimal places
  }).format(priceInRupees);
};