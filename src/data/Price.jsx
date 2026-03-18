export const prices = {
  base: 20000,
  color: 500,
  wheels: 1000,
  glass: 300,
};

export const calculatePrice = (state) => {
  let total = prices.base;

  total += prices.color;

  if (state.wheels) total += prices.wheels;
  if (state.glass) total += prices.glass;

  return total;
};