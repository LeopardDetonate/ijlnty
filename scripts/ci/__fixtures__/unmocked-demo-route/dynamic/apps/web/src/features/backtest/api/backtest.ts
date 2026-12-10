// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { apiFetch } from '../../../shared/lib/api';

export const read = (path: string, method: string): Promise<unknown> =>
  apiFetch(path, {}, { method });
