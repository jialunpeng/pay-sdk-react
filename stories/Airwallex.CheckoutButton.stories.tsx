import type { Meta, StoryObj } from '@storybook/react';
import { Airwallex, OpenPayUrlMode } from '../components';
import { makeCheckoutStory } from './_shared/checkoutScenarios';
const meta: Meta<typeof Airwallex.CheckoutButton> = {
  title: 'Components/Airwallex/CheckoutButton',
  component: Airwallex.CheckoutButton,
  tags: ['autodocs', 'sdk-test'],
  parameters: {
    docs: {
      description: {
        component:
          '本地模拟示例；不同参数、前端执行阶段与业务支付结果分开验证。',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Airwallex.CheckoutButton>;

export const HostedUrl = {
  ...makeCheckoutStory('Airwallex', 'direct', true),
  name: '参数｜直接传入托管支付链接',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', true).play,
};

export const CreateOrder = {
  ...makeCheckoutStory('Airwallex', 'create', true),
  name: '参数｜createOrder 获取链接后跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'create', true).play,
};

export const SlowOrder = {
  ...makeCheckoutStory('Airwallex', 'slow', true),
  name: '异步｜慢响应期间阻止重复执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'slow', true).play,
};

export const UnmountPending = {
  ...makeCheckoutStory('Airwallex', 'unmount', true),
  name: '资源｜忽略卸载后返回的支付目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'unmount', true).play,
};

export const FailureRetry = {
  ...makeCheckoutStory('Airwallex', 'failure', true),
  name: '异常｜创建支付目标失败后重试',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'failure', true).play,
};

export const InvalidUrl = {
  ...makeCheckoutStory('Airwallex', 'invalid', true),
  name: '边界｜拒绝无效的跳转地址',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'invalid', true).play,
};

export const BeforePay = {
  ...makeCheckoutStory('Airwallex', 'before', true),
  name: '校验｜beforePay 阻止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'before', true).play,
};

export const NullResult = {
  ...makeCheckoutStory('Airwallex', 'null', true),
  name: '边界｜创建目标返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'null', true).play,
};

export const Disabled = {
  ...makeCheckoutStory('Airwallex', 'disabled', true),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'disabled', true).play,
};

export const Loading = {
  ...makeCheckoutStory('Airwallex', 'loading', true),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'loading', true).play,
};

export const Keyboard = {
  ...makeCheckoutStory('Airwallex', 'keyboard', true),
  name: '交互｜键盘触发 Checkout 按钮',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'keyboard', true).play,
};

export const PreventDefault = {
  ...makeCheckoutStory('Airwallex', 'prevent', true),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'prevent', true).play,
};

export const CurrentPage = {
  ...makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Href)
    .play,
};

export const ReplacePage = {
  ...makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Replace)
    .play,
};

export const NewWindow = {
  ...makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Window),
  name: '跳转｜Window 在新窗口打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', true, OpenPayUrlMode.Window)
    .play,
};

import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

export const HostedPayment: Story = {
  name: '官方凭证｜payment 单次支付托管跳转',
  args: {
    target: {
      checkout: {
        mode: 'payment' as const,
        intent_id: 'mock-intent',
        customer_id: 'mock-customer',
        client_secret: 'mock-secret',
        currency: 'USD',
        recurringOptions: {
          next_triggered_by: 'merchant' as const,
          merchant_trigger_reason: 'scheduled' as const,
        },
        successUrl: 'https://example.invalid/return',
      },
    },
    initOptions: { env: 'demo' },
    children: '执行官方托管',
    onLoadingChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: '执行官方托管' })
    );
    await waitFor(() =>
      expect(args.onLoadingChange).toHaveBeenLastCalledWith(false)
    );
  },
};

export const HostedRecurring: Story = {
  name: '官方凭证｜recurring 订阅托管跳转',
  args: {
    target: {
      checkout: {
        mode: 'recurring' as const,
        intent_id: 'mock-intent',
        customer_id: 'mock-customer',
        client_secret: 'mock-secret',
        currency: 'USD',
        recurringOptions: {
          next_triggered_by: 'merchant' as const,
          merchant_trigger_reason: 'scheduled' as const,
        },
        successUrl: 'https://example.invalid/return',
      },
    },
    initOptions: { env: 'demo' },
    children: '执行官方托管',
    onLoadingChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: '执行官方托管' })
    );
    await waitFor(() =>
      expect(args.onLoadingChange).toHaveBeenLastCalledWith(false)
    );
  },
};
