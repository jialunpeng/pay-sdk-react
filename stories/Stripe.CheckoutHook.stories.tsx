import type { Meta } from '@storybook/react';
import { OpenPayUrlMode } from '../components';
import { makeCheckoutStory } from './_shared/checkoutScenarios';
const meta: Meta = {
  title: 'Components/Stripe/CheckoutHook',
  tags: ['autodocs', 'sdk-test'],
  parameters: {
    docs: {
      description: {
        component:
          '`useStripeCheckout(options)` 是公开 Hook。示例中的按钮只用于触发 Hook，不会在页面中增加支付占位组件。\n\n| API | 含义 |\n| --- | --- |\n| openCheckout(target / factory) | 执行已有目标或通过 AbortSignal 回调获取目标 |\n| closeCheckout() | 取消待处理流程并关闭自己拥有的窗口 |\n| cancel() | 取消前端执行，不撤销订单 |\n| loading / status / error | 当前前端阶段状态，不代表支付成功 |\n| beforePay / onLoadingChange / onPaymentError / onCancel | 支付前校验与执行事件 |\n| redirectOptions | 打开模式、窗口名称与尺寸、卸载策略、可信消息与窗口事件 |\n',
      },
    },
  },
};
export default meta;

export const HostedUrl = {
  ...makeCheckoutStory('Stripe', 'direct', false),
  name: '参数｜直接传入托管支付链接',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', false).play,
};

export const CreateOrder = {
  ...makeCheckoutStory('Stripe', 'create', false),
  name: '参数｜createOrder 获取链接后跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'create', false).play,
};

export const SlowOrder = {
  ...makeCheckoutStory('Stripe', 'slow', false),
  name: '异步｜慢响应期间阻止重复执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'slow', false).play,
};

export const UnmountPending = {
  ...makeCheckoutStory('Stripe', 'unmount', false),
  name: '资源｜忽略卸载后返回的支付目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'unmount', false).play,
};

export const FailureRetry = {
  ...makeCheckoutStory('Stripe', 'failure', false),
  name: '异常｜创建支付目标失败后重试',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'failure', false).play,
};

export const InvalidUrl = {
  ...makeCheckoutStory('Stripe', 'invalid', false),
  name: '边界｜拒绝无效的跳转地址',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'invalid', false).play,
};

export const BeforePay = {
  ...makeCheckoutStory('Stripe', 'before', false),
  name: '校验｜beforePay 阻止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'before', false).play,
};

export const NullResult = {
  ...makeCheckoutStory('Stripe', 'null', false),
  name: '边界｜创建目标返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'null', false).play,
};

export const CancelPending = {
  ...makeCheckoutStory('Stripe', 'cancel'),
  name: '取消｜中止创建并忽略迟到目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'cancel').play,
};

export const BlockedWindow = {
  ...makeCheckoutStory('Stripe', 'blocked'),
  name: '窗口｜新窗口被浏览器拦截',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'blocked').play,
};

export const WindowClosed = {
  ...makeCheckoutStory('Stripe', 'windowClose'),
  name: '窗口｜用户手动关闭后触发通知',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'windowClose').play,
};

export const RerenderStable = {
  ...makeCheckoutStory('Stripe', 'rerender'),
  name: '窗口｜普通重渲染不重复打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'rerender').play,
};

export const RepeatedExecution = {
  ...makeCheckoutStory('Stripe', 'repeat'),
  name: '窗口｜再次执行替换旧窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'repeat').play,
};

export const TrustedMessage = {
  ...makeCheckoutStory('Stripe', 'messages'),
  name: '消息｜接收匹配来源与校验器的消息',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'messages').play,
};

export const UnrelatedMessage = {
  ...makeCheckoutStory('Stripe', 'untrusted'),
  name: '消息｜忽略来源或内容不匹配的消息',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'untrusted').play,
};

export const RetainWindow = {
  ...makeCheckoutStory('Stripe', 'retainWindow'),
  name: '资源｜卸载时保留支付窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'retainWindow').play,
};

export const CleanupWindow = {
  ...makeCheckoutStory('Stripe', 'cleanupWindow'),
  name: '资源｜卸载时关闭当前支付窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'cleanupWindow').play,
};

export const CustomWindow = {
  ...makeCheckoutStory('Stripe', 'customWindow'),
  name: '窗口｜自定义名称与尺寸',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'customWindow').play,
};

export const MultipleInstances = {
  ...makeCheckoutStory('Stripe', 'multiple'),
  name: '实例｜多个 Hook 独立管理窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'multiple').play,
};

export const CurrentPage = {
  ...makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Href).play,
};

export const ReplacePage = {
  ...makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Replace)
    .play,
};

export const NewWindow = {
  ...makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Window),
  name: '跳转｜Window 在新窗口打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Stripe', 'direct', false, OpenPayUrlMode.Window)
    .play,
};
