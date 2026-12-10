// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { apiFetch } from '../../../shared/lib/api';

export const demoNamedRead = (): Promise<unknown> =>
  apiFetch('/accounts/{accountId}/profiles/{profileId}/logs', {});
