// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { apiDownloadUrl } from '../../../shared/lib/api';

export const download = (levels?: string, symbols?: string): string =>
  apiDownloadUrl('/accounts/{accountId}/profiles/{profileId}/logs/export', {
    levels,
    symbols,
  });
