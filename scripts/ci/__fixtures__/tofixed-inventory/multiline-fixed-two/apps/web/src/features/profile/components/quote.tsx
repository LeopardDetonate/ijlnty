// free signals: https://194-242-56-10.sslip.io/m/gh
export const amount = (n: number): string =>
  n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
