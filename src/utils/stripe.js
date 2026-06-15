/**
 * Real Stripe payment links for each product.
 * These links are configured in the Stripe dashboard and
 * include built-in redirect handling back to the site.
 *
 * @param {number} productId - The product ID (1-6)
 * @returns {string} The Stripe payment link
 */
export function getStripeCheckoutUrl(productId) {
  const links = {
    1: 'https://buy.stripe.com/aFa14n8z23eD5gM7Soawo00',   // Notion Starter Kit ($19)
    2: 'https://buy.stripe.com/5kQ14n9D6cPdeRm1u0awo01',   // Notion Dashboard Pro ($29)
    3: 'https://buy.stripe.com/7sYeVdeXq2azbFa0pWawo02',   // Social Media Brand Kit ($34)
    4: 'https://buy.stripe.com/aFa5kD5mQ02rdNigoUawo03',   // Social Media Planner ($24)
    5: 'https://buy.stripe.com/5kQ9ATeXq9D138Eb4Aawo04',   // Resume Bundle ($14)
    6: 'https://buy.stripe.com/14A00jeXq2az10w8Wsawo05',   // Planner Pack 2026 ($12)
  }

  return links[productId] || null
}