// stories/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { createElement } from 'react';
import type { PayButtonProps } from '../components/PayButton';
import PayButton from '../components/PayButton';
import { PaymentMethod } from '../components/shared';
import {
  ALIPAY_FORM_HTML,
  ALIPAY_FORM_HTML_H5,
  PAYPAL_URL,
  PAYSSION_URL,
  STRIPE_MAP,
  WECHAT_URL,
  WECHAT_URL_H5,
} from './common';

const meta: Meta<typeof PayButton> = {
  title: 'Components/PayButton',
  component: PayButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PayButton>;

export const PaypalH5: Story = {
  name: '基础｜PayPal H5｜直接传入支付链接',
  args: {
    payMethod: PaymentMethod.PaypalH5,
    paypalUrl: PAYPAL_URL,
  },
};

export const PaypalPc: Story = {
  name: '基础｜PayPal PC｜createOrder 获取支付链接',
  args: {
    payMethod: PaymentMethod.PaypalPc,
    createOrder: async () => {
      return {
        paypalUrl: PAYPAL_URL,
      };
    },
  },
};

export const StripeH5: Story = {
  name: '基础｜Stripe H5｜createOrder 获取内嵌凭证｜Popup',
  args: {
    payMethod: PaymentMethod.StripeH5,
    createOrder: async () => {
      return {
        clientSecret: STRIPE_MAP.clientSecret,
        stripeKey: STRIPE_MAP.stripeKey,
      };
    },
  },
};

export const StripePc: Story = {
  name: '基础｜Stripe PC｜直接传入内嵌凭证｜Modal',
  args: {
    payMethod: PaymentMethod.StripePc,
    displayType: 'modal',
    stripeModalProps: {
      stripeProps: {
        clientSecret: STRIPE_MAP.clientSecret,
        stripeKey: STRIPE_MAP.stripeKey,
      },
    },
  },
};

export const AirwallexEmbedded: Story = {
  name: '基础｜Airwallex 内嵌｜createOrder 获取凭证｜Popup',
  args: {
    payMethod: PaymentMethod.Airwallex,
    displayType: 'popup',
    payMode: 'embedded',
    createOrder: async () => {
      return {
        type: 'fullFeaturedCard',
        initOptions: {
          env: 'demo',
          locale: 'en',
        },
        options: {
          currency: 'USD',
          intent: {
            id: 'test_id',
            client_secret: 'test_client_secret',
          },
          client_secret: 'test_client_secret',
        },
        onSuccess: () => {
          // 支付成功后跳转的页面
          window.location.replace(PAYPAL_URL);
        },
        onError: () => {},
      };
    },
  },
};

export const AirwallexRedirect: Story = {
  name: '基础｜Airwallex 跳转｜createOrder 获取链接',
  args: {
    payMethod: PaymentMethod.Airwallex,
    payMode: 'redirect',
    // airwallexUrl: PAYPAL_URL,
    createOrder: async () => {
      return {
        airwallexUrl: PAYPAL_URL,
      };
    },
  },
};

export const PayssionH5: Story = {
  name: '基础｜Payssion 跳转｜createOrder 获取链接',
  args: {
    payMethod: PaymentMethod.Payssion,
    createOrder: async () => {
      return {
        payssionUrl: PAYSSION_URL,
      };
    },
  },
};

export const PayssionPc: Story = {
  name: '基础｜Payssion 跳转｜直接传入链接',
  args: {
    payMethod: PaymentMethod.Payssion,
    payssionUrl: PAYSSION_URL,
  },
};

export const AlipayH5: Story = {
  name: '基础｜支付宝 H5｜createOrder 获取表单｜确认弹窗',
  args: {
    payMethod: PaymentMethod.AlipayH5,
    createOrder: async () => {
      return {
        formHtml: ALIPAY_FORM_HTML_H5,
      };
    },
  },
};

export const AlipayH5_1: Story = {
  name: '基础｜支付宝 H5｜直接传入表单｜确认弹窗',
  args: {
    payMethod: PaymentMethod.AlipayH5,
    formHtml: ALIPAY_FORM_HTML_H5,
  },
};

export const WechatH5: Story = {
  name: '基础｜微信 H5｜createOrder 获取链接｜确认弹窗',
  args: {
    payMethod: PaymentMethod.WechatH5,
    createOrder: async () => {
      return {
        wechatUrl: WECHAT_URL_H5,
      };
    },
  },
};

export const WechatH5_1: Story = {
  name: '基础｜微信 H5｜直接传入链接｜确认弹窗',
  args: {
    payMethod: PaymentMethod.WechatH5,
    wechatUrl: WECHAT_URL_H5,
  },
};

export const WechatH5_2: Story = {
  name: '基础｜微信 H5｜直接传入链接｜Mask 蒙层',
  args: {
    payMethod: PaymentMethod.WechatH5,
    wechatUrl: WECHAT_URL_H5,
    displayType: 'mask',
  },
};

export const AlipayPc: Story = {
  name: '基础｜支付宝 PC｜直接传入 HTML｜Modal',
  args: {
    payMethod: PaymentMethod.AlipayPc,
    modalProps: {
      alipayProps: {
        formHtml: ALIPAY_FORM_HTML,
      },
    },
  },
};

export const AlipayPc_1: Story = {
  name: '基础｜支付宝 PC｜createOrder 获取 HTML｜Modal',
  args: {
    payMethod: PaymentMethod.AlipayPc,
    createOrder: async () => {
      return {
        formHtml: ALIPAY_FORM_HTML,
      };
    },
  },
};

export const WechatPc: Story = {
  name: '基础｜微信 PC｜直接传入二维码内容｜Modal',
  args: {
    payMethod: PaymentMethod.WechatPc,
    modalProps: {
      wechatProps: {
        wechatUrl: WECHAT_URL,
      },
    },
  },
};

export const WechatPc_1: Story = {
  name: '基础｜微信 PC｜createOrder 获取二维码内容｜Modal',
  args: {
    payMethod: PaymentMethod.WechatPc,
    createOrder: async () => {
      return {
        wechatUrl: WECHAT_URL,
      };
    },
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const DispatchWechatPcDirect = {
  ...makeButtonStory('Wechat', 'direct', 'modal', PaymentMethod.WechatPc),
  name: '分发｜微信 PC｜二维码｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'direct', 'modal', PaymentMethod.WechatPc)
    .play,
};

export const DispatchWechatPcCreate = {
  ...makeButtonStory('Wechat', 'create', 'modal', PaymentMethod.WechatPc),
  name: '分发｜微信 PC｜二维码｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'create', 'modal', PaymentMethod.WechatPc)
    .play,
};

export const DispatchAlipayPcDirect = {
  ...makeButtonStory('Alipay', 'direct', 'modal', PaymentMethod.AlipayPc),
  name: '分发｜支付宝 PC｜HTML｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'direct', 'modal', PaymentMethod.AlipayPc)
    .play,
};

export const DispatchAlipayPcCreate = {
  ...makeButtonStory('Alipay', 'create', 'modal', PaymentMethod.AlipayPc),
  name: '分发｜支付宝 PC｜HTML｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'create', 'modal', PaymentMethod.AlipayPc)
    .play,
};

export const DispatchPixPcDirect = {
  ...makeButtonStory('Pix', 'direct', 'modal', PaymentMethod.PixPc),
  name: '分发｜Pix PC｜支付码｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'direct', 'modal', PaymentMethod.PixPc).play,
};

export const DispatchPixPcCreate = {
  ...makeButtonStory('Pix', 'create', 'modal', PaymentMethod.PixPc),
  name: '分发｜Pix PC｜支付码｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'create', 'modal', PaymentMethod.PixPc).play,
};

export const DispatchPaypalPcDirect = {
  ...makeButtonStory('Paypal', 'direct', 'modal', PaymentMethod.PaypalPc),
  name: '分发｜PayPal PC｜支付链接｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'direct', 'modal', PaymentMethod.PaypalPc)
    .play,
};

export const DispatchPaypalPcCreate = {
  ...makeButtonStory('Paypal', 'create', 'modal', PaymentMethod.PaypalPc),
  name: '分发｜PayPal PC｜支付链接｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'create', 'modal', PaymentMethod.PaypalPc)
    .play,
};

export const DispatchPaypalH5Direct = {
  ...makeButtonStory('Paypal', 'direct', 'modal', PaymentMethod.PaypalH5),
  name: '分发｜PayPal H5｜支付链接｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'direct', 'modal', PaymentMethod.PaypalH5)
    .play,
};

export const DispatchPaypalH5Create = {
  ...makeButtonStory('Paypal', 'create', 'modal', PaymentMethod.PaypalH5),
  name: '分发｜PayPal H5｜支付链接｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'create', 'modal', PaymentMethod.PaypalH5)
    .play,
};

export const DispatchStripePcDirect = {
  ...makeButtonStory('Stripe', 'direct', 'modal', PaymentMethod.StripePc),
  name: '分发｜Stripe PC｜内嵌凭证｜Modal｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'direct', 'modal', PaymentMethod.StripePc)
    .play,
};

export const DispatchStripePcCreate = {
  ...makeButtonStory('Stripe', 'create', 'modal', PaymentMethod.StripePc),
  name: '分发｜Stripe PC｜内嵌凭证｜Modal｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'create', 'modal', PaymentMethod.StripePc)
    .play,
};

export const DispatchStripeH5Direct = {
  ...makeButtonStory('Stripe', 'direct', 'popup', PaymentMethod.StripeH5),
  name: '分发｜Stripe H5｜内嵌凭证｜Popup｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'direct', 'popup', PaymentMethod.StripeH5)
    .play,
};

export const DispatchStripeH5Create = {
  ...makeButtonStory('Stripe', 'create', 'popup', PaymentMethod.StripeH5),
  name: '分发｜Stripe H5｜内嵌凭证｜Popup｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'create', 'popup', PaymentMethod.StripeH5)
    .play,
};

export const DispatchWechatH5Direct = {
  ...makeButtonStory('MWechat', 'direct', 'modal', PaymentMethod.WechatH5),
  name: '分发｜微信 H5｜跳转链接｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'direct', 'modal', PaymentMethod.WechatH5)
    .play,
};

export const DispatchWechatH5Create = {
  ...makeButtonStory('MWechat', 'create', 'modal', PaymentMethod.WechatH5),
  name: '分发｜微信 H5｜跳转链接｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'create', 'modal', PaymentMethod.WechatH5)
    .play,
};

export const DispatchAlipayH5Direct = {
  ...makeButtonStory('MAlipay', 'direct', 'modal', PaymentMethod.AlipayH5),
  name: '分发｜支付宝 H5｜HTML 表单｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'direct', 'modal', PaymentMethod.AlipayH5)
    .play,
};

export const DispatchAlipayH5Create = {
  ...makeButtonStory('MAlipay', 'create', 'modal', PaymentMethod.AlipayH5),
  name: '分发｜支付宝 H5｜HTML 表单｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'create', 'modal', PaymentMethod.AlipayH5)
    .play,
};

export const DispatchPixH5Direct = {
  ...makeButtonStory('MPix', 'direct', 'modal', PaymentMethod.PixH5),
  name: '分发｜Pix H5｜跳转地址｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'direct', 'modal', PaymentMethod.PixH5).play,
};

export const DispatchPixH5Create = {
  ...makeButtonStory('MPix', 'create', 'modal', PaymentMethod.PixH5),
  name: '分发｜Pix H5｜跳转地址｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'create', 'modal', PaymentMethod.PixH5).play,
};

export const DispatchPayssionDirect = {
  ...makeButtonStory('Payssion', 'direct', 'modal', PaymentMethod.Payssion),
  name: '分发｜Payssion｜支付链接｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'direct', 'modal', PaymentMethod.Payssion)
    .play,
};

export const DispatchPayssionCreate = {
  ...makeButtonStory('Payssion', 'create', 'modal', PaymentMethod.Payssion),
  name: '分发｜Payssion｜支付链接｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'create', 'modal', PaymentMethod.Payssion)
    .play,
};

export const DispatchAirwallexDirect = {
  ...makeButtonStory(
    'Airwallex',
    'direct',
    'redirect',
    PaymentMethod.Airwallex
  ),
  name: '分发｜Airwallex｜跳转链接｜直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory(
    'Airwallex',
    'direct',
    'redirect',
    PaymentMethod.Airwallex
  ).play,
};

export const DispatchAirwallexCreate = {
  ...makeButtonStory(
    'Airwallex',
    'create',
    'redirect',
    PaymentMethod.Airwallex
  ),
  name: '分发｜Airwallex｜跳转链接｜createOrder 获取参数',
  tags: ['sdk-test'],
  play: makeButtonStory(
    'Airwallex',
    'create',
    'redirect',
    PaymentMethod.Airwallex
  ).play,
};

export const UnsupportedWechatInside = {
  name: '边界｜微信内 H5 枚举尚未实现分发',
  tags: ['sdk-test'],
  render: () =>
    createElement(
      'section',
      {},
      createElement('p', {}, 'WechatInsideH5 尚未实现分发'),
      createElement(PayButton, {
        payMethod: PaymentMethod.WechatInsideH5,
      } as unknown as PayButtonProps)
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(
      within(canvasElement).getByText('WechatInsideH5 尚未实现分发')
    ).toBeVisible();
    await expect(within(canvasElement).queryByRole('button')).toBeNull();
  },
  parameters: {
    docs: {
      description: {
        story:
          'WechatInsideH5 当前未进入 PayButtonProps，也没有运行时分支。此场景仅说明边界，不表示支持微信内支付。',
      },
    },
  },
};
