// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const demoApp = {
  routes: [
    { method: 'GET', path: '/api/accounts/:accountId/profiles/:profileId/logs' },
    {
      method: 'ALL',
      path: '/api/accounts/*',
      handler: (_c: unknown, next: () => Promise<void>): Promise<void> => next(),
    },
    { method: 'POST', path: '/api/*' },
    { method: 'ALL', path: '/api/*' },
  ],
};
