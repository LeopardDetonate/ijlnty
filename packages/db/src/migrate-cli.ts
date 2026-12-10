// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { bootstrapEnv } from '@app/core/env';

import { cliMain } from './migrate.js';

bootstrapEnv(import.meta.url);

await cliMain();
