// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { startEngine, subscribe } from '@/demo/engine/engine';

/**
 * Starts the engine with a fetch that always fails, so it uses the bundled frozen candles, and waits for the first replay.
 *
 * @returns Resolves once the first replay has been published.
 */
export const startOffline = (): Promise<void> =>
  new Promise((resolve) => {
    const off = subscribe((snapshot) => {
      if (snapshot.status !== 'ready') return;
      off();
      resolve();
    });
    startEngine(() => Promise.reject(new Error('offline')));
  });
