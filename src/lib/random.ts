export function randomWalkPrice(old: number) {
  const change = (Math.random() - 0.5) * 0.02 * old; 
  return parseFloat((old + change).toFixed(4));
}

export function randomPercentChange() {
  return parseFloat(((Math.random() - 0.5) * 4).toFixed(2));
}
