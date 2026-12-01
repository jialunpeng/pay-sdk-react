import type { StorybookConfig } from '@storybook/react-vite';
import path from 'node:path';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  staticDirs: ['../stories/public'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: { name: '@storybook/react-vite', options: {} },
  async viteFinal(config) {
    // 仅示例构建替换第三方实现；SDK 发布产物使用真实官方依赖。
    const fixtures = path.resolve(__dirname, '../stories/fixtures');
    config.resolve = {
      ...config.resolve,
      dedupe: ['react', 'react-dom'],
      alias: [
        {
          find: /^\.\.\/utils\/qrcode$/,
          replacement: path.join(fixtures, 'qrcode.ts'),
        },
        {
          find: /^@stripe\/stripe-js$/,
          replacement: path.join(fixtures, 'stripe.tsx'),
        },
        {
          find: /^@stripe\/react-stripe-js$/,
          replacement: path.join(fixtures, 'stripe.tsx'),
        },
        {
          find: /^@airwallex\/components-sdk$/,
          replacement: path.join(fixtures, 'airwallex.ts'),
        },
        {
          find: /^airwallex-payment-elements$/,
          replacement: path.join(fixtures, 'airwallex.ts'),
        },
        {
          find: /^@paypal\/react-paypal-js$/,
          replacement: path.join(fixtures, 'paypal.tsx'),
        },
        ...(Array.isArray(config.resolve?.alias)
          ? (config.resolve?.alias ?? [])
          : Object.entries(config.resolve?.alias ?? {}).map(
              ([find, replacement]) => ({ find, replacement })
            )),
      ],
    };
    return config;
  },
};
export default config;
