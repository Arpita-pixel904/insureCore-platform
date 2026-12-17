const PRODUCT_RATES = {
  Health: 0.018,
  Motor: 0.016,
  Home: 0.005,
  Commercial: 0.01,
};

export function evaluateQuote({ product, coverageAmount }) {
  const baseRate = PRODUCT_RATES[product] ?? 0.012;
  const sizeFactor = coverageAmount > 5000000 ? 18 : coverageAmount > 1500000 ? 10 : 0;
  const riskScore = Math.min(95, Math.round(28 + sizeFactor + (product === "Commercial" ? 15 : 5)));
  const estimatedPremium = Math.round(coverageAmount * baseRate * (1 + riskScore / 500));

  return { riskScore, estimatedPremium };
}