import type { Meta } from '@storybook/react';
import { OpenPayUrlMode, Stripe } from '../components';
import { makeCheckoutStory } from './_shared/checkoutScenarios';
const meta: Meta<typeof Stripe.CheckoutButton> = {
  title: 'Components/Stripe/CheckoutButton',
  component: Stripe.CheckoutButton,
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

export const HostedUrl = {
  ...makeCheckoutStory('Stripe', 'direct', true),
  name: '参数｜直接传入托管支付链接',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', true).play,
};

export const CreateOrder = {
  ...makeCheckoutStory('Stripe', 'create', true),
  name: '参数｜createOrder 获取链接后跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'create', true).play,
};

export const SlowOrder = {
  ...makeCheckoutStory('Stripe', 'slow', true),
  name: '异步｜慢响应期间阻止重复执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'slow', true).play,
};

export const UnmountPending = {
  ...makeCheckoutStory('Stripe', 'unmount', true),
  name: '资源｜忽略卸载后返回的支付目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'unmount', true).play,
};

export const FailureRetry = {
  ...makeCheckoutStory('Stripe', 'failure', true),
  name: '异常｜创建支付目标失败后重试',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'failure', true).play,
};

export const InvalidUrl = {
  ...makeCheckoutStory('Stripe', 'invalid', true),
  name: '边界｜拒绝无效的跳转地址',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'invalid', true).play,
};

export const BeforePay = {
  ...makeCheckoutStory('Stripe', 'before', true),
  name: '校验｜beforePay 阻止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'before', true).play,
};

export const NullResult = {
  ...makeCheckoutStory('Stripe', 'null', true),
  name: '边界｜创建目标返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'null', true).play,
};

export const Disabled = {
  ...makeCheckoutStory('Stripe', 'disabled', true),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'disabled', true).play,
};

export const Loading = {
  ...makeCheckoutStory('Stripe', 'loading', true),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'loading', true).play,
};

export const Keyboard = {
  ...makeCheckoutStory('Stripe', 'keyboard', true),
  name: '交互｜键盘触发 Checkout 按钮',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'keyboard', true).play,
};

export const PreventDefault = {
  ...makeCheckoutStory('Stripe', 'prevent', true),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'prevent', true).play,
};

export const CurrentPage = {
  ...makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Href).play,
};

export const ReplacePage = {
  ...makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Replace)
    .play,
};

export const NewWindow = {
  ...makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Window),
  name: '跳转｜Window 在新窗口打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', true, OpenPayUrlMode.Window).play,
};
