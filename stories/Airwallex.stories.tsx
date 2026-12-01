import { Meta, StoryObj } from '@storybook/react';
import Airwallex from '../components/Airwallex';
import { AIRWALLEX_DROP_IN_OPTIONS, PAYPAL_URL } from './common';

const metaAirwallex: Meta<typeof Airwallex> = {
  title: 'Components/Airwallex/Airwallex',
  component: Airwallex,
  tags: ['autodocs'],
};

export default metaAirwallex;

type StoryAirwallex = StoryObj<typeof Airwallex>;

export const AirwallexForm: StoryAirwallex = {
  name: '基础｜直接传入配置｜dropIn 元素',
  args: {
    ...AIRWALLEX_DROP_IN_OPTIONS,
    onSuccess: () => {
      // 支付成功后跳转的页面
      window.location.replace(PAYPAL_URL);
    },
    onError: () => {},
  },
};

import { makeEmbeddedStory } from './_shared/presentationScenarios';

export const InstanceEvents = {
  ...makeEmbeddedStory('Airwallex', 'events'),
  name: '事件｜内嵌初始化与完成回调',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Airwallex', 'events').play,
};

export const InitializationFailure = {
  ...makeEmbeddedStory('Airwallex', 'error'),
  name: '异常｜内嵌实例初始化失败',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Airwallex', 'error').play,
};

export const SessionReplacement = {
  ...makeEmbeddedStory('Airwallex', 'session'),
  name: '实例｜更换会话或配置重建实例',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Airwallex', 'session').play,
};

export const MultipleInstances = {
  ...makeEmbeddedStory('Airwallex', 'multiple'),
  name: '实例｜多个内嵌实例独立挂载',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Airwallex', 'multiple').play,
};

export const UnmountCleanup = {
  ...makeEmbeddedStory('Airwallex', 'unmount'),
  name: '资源｜卸载时清理内嵌实例',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Airwallex', 'unmount').play,
};

import { expect, waitFor, within } from '@storybook/test';

export const ElementCardNumber = {
  name: '元素｜cardNumber 卡号',
  tags: ['sdk-test'],
  args: { type: 'cardNumber' as const, options: {}, instanceOptions: {} },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="cardNumber"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementExpiry = {
  name: '元素｜expiry 有效期',
  tags: ['sdk-test'],
  args: { type: 'expiry' as const, options: {}, instanceOptions: {} },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="expiry"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementCvc = {
  name: '元素｜cvc 安全码',
  tags: ['sdk-test'],
  args: { type: 'cvc' as const, options: {}, instanceOptions: {} },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="cvc"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementApplePayButton = {
  name: '元素｜applePayButton 苹果支付按钮',
  tags: ['sdk-test'],
  args: {
    type: 'applePayButton' as const,
    options: { amount: { currency: 'USD', value: 10 }, countryCode: 'US' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="applePayButton"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementGooglePayButton = {
  name: '元素｜googlePayButton 谷歌支付按钮',
  tags: ['sdk-test'],
  args: {
    type: 'googlePayButton' as const,
    options: { amount: { currency: 'USD', value: 10 }, countryCode: 'US' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="googlePayButton"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementCard = {
  name: '元素｜card 银行卡',
  tags: ['sdk-test'],
  args: { type: 'card' as const, options: {}, instanceOptions: {} },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="card"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementWechat = {
  name: '元素｜wechat 微信',
  tags: ['sdk-test'],
  args: { type: 'wechat' as const, options: {}, instanceOptions: {} },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="wechat"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementQrcode = {
  name: '元素｜qrcode 二维码',
  tags: ['sdk-test'],
  args: {
    type: 'qrcode' as const,
    options: { client_secret: 'mock-secret', mode: 'payment' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="qrcode"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementRedirect = {
  name: '元素｜redirect 跳转',
  tags: ['sdk-test'],
  args: {
    type: 'redirect' as const,
    options: { method: 'mock-method' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="redirect"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementDropIn = {
  name: '元素｜dropIn 收银台',
  tags: ['sdk-test'],
  args: {
    type: 'dropIn' as const,
    options: { client_secret: 'mock-secret', currency: 'USD' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="dropIn"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};

export const ElementFullFeaturedCard = {
  name: '元素｜fullFeaturedCard 完整银行卡表单',
  tags: ['sdk-test'],
  args: {
    type: 'fullFeaturedCard' as const,
    options: { client_secret: 'mock-secret' },
    instanceOptions: {},
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-mock-type="fullFeaturedCard"]')
      ).not.toBeNull()
    );
    await expect(
      await within(canvasElement).findByText('模拟 Airwallex 完成')
    ).toBeVisible();
  },
};
