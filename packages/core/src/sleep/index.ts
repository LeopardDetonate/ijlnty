// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Resolve after `ms` ms. The real-clock default behind injectable sleep/opts.sleep seams. */
export const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
