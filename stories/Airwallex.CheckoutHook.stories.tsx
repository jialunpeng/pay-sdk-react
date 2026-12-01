import type { Meta } from '@storybook/react';
import { OpenPayUrlMode } from '../components';
import { makeCheckoutStory } from './_shared/checkoutScenarios';
const meta: Meta = {
  title: 'Components/Airwallex/CheckoutHook',
  tags: ['autodocs', 'sdk-test'],
  parameters: {
    docs: {
      description: {
        component:
          '`useAirwallexCheckout(options)` 是公开 Hook。示例中的按钮只用于触发 Hook，不会在页面中增加支付占位组件。\n\n| API | 含义 |\n| --- | --- |\n| openCheckout(target / factory) | 执行已有目标或通过 AbortSignal 回调获取目标 |\n| closeCheckout() | 取消待处理流程并关闭自己拥有的窗口 |\n| cancel() | 取消前端执行，不撤销订单 |\n| loading / status / error | 当前前端阶段状态，不代表支付成功 |\n| beforePay / onLoadingChange / onPaymentError / onCancel | 支付前校验与执行事件 |\n| redirectOptions | 打开模式、窗口名称与尺寸、卸载策略、可信消息与窗口事件 |\n| initOptions / target.checkout | 官方初始化与 payment / recurring 托管凭证 |\n',
      },
    },
  },
};
export default meta;

export const HostedUrl = {
  ...makeCheckoutStory('Airwallex', 'direct', false),
  name: '参数｜直接传入托管支付链接',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', false).play,
};

export const CreateOrder = {
  ...makeCheckoutStory('Airwallex', 'create', false),
  name: '参数｜createOrder 获取链接后跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'create', false).play,
};

export const SlowOrder = {
  ...makeCheckoutStory('Airwallex', 'slow', false),
  name: '异步｜慢响应期间阻止重复执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'slow', false).play,
};

export const UnmountPending = {
  ...makeCheckoutStory('Airwallex', 'unmount', false),
  name: '资源｜忽略卸载后返回的支付目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'unmount', false).play,
};

export const FailureRetry = {
  ...makeCheckoutStory('Airwallex', 'failure', false),
  name: '异常｜创建支付目标失败后重试',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'failure', false).play,
};

export const InvalidUrl = {
  ...makeCheckoutStory('Airwallex', 'invalid', false),
  name: '边界｜拒绝无效的跳转地址',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'invalid', false).play,
};

export const BeforePay = {
  ...makeCheckoutStory('Airwallex', 'before', false),
  name: '校验｜beforePay 阻止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'before', false).play,
};

export const NullResult = {
  ...makeCheckoutStory('Airwallex', 'null', false),
  name: '边界｜创建目标返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'null', false).play,
};

export const CancelPending = {
  ...makeCheckoutStory('Airwallex', 'cancel'),
  name: '取消｜中止创建并忽略迟到目标',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'cancel').play,
};

export const BlockedWindow = {
  ...makeCheckoutStory('Airwallex', 'blocked'),
  name: '窗口｜新窗口被浏览器拦截',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'blocked').play,
};

export const WindowClosed = {
  ...makeCheckoutStory('Airwallex', 'windowClose'),
  name: '窗口｜用户手动关闭后触发通知',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'windowClose').play,
};

export const RerenderStable = {
  ...makeCheckoutStory('Airwallex', 'rerender'),
  name: '窗口｜普通重渲染不重复打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'rerender').play,
};

export const RepeatedExecution = {
  ...makeCheckoutStory('Airwallex', 'repeat'),
  name: '窗口｜再次执行替换旧窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'repeat').play,
};

export const TrustedMessage = {
  ...makeCheckoutStory('Airwallex', 'messages'),
  name: '消息｜接收匹配来源与校验器的消息',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'messages').play,
};

export const UnrelatedMessage = {
  ...makeCheckoutStory('Airwallex', 'untrusted'),
  name: '消息｜忽略来源或内容不匹配的消息',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'untrusted').play,
};

export const RetainWindow = {
  ...makeCheckoutStory('Airwallex', 'retainWindow'),
  name: '资源｜卸载时保留支付窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'retainWindow').play,
};

export const CleanupWindow = {
  ...makeCheckoutStory('Airwallex', 'cleanupWindow'),
  name: '资源｜卸载时关闭当前支付窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'cleanupWindow').play,
};

export const CustomWindow = {
  ...makeCheckoutStory('Airwallex', 'customWindow'),
  name: '窗口｜自定义名称与尺寸',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'customWindow').play,
};

export const MultipleInstances = {
  ...makeCheckoutStory('Airwallex', 'multiple'),
  name: '实例｜多个 Hook 独立管理窗口',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'multiple').play,
};

export const CurrentPage = {
  ...makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Href)
    .play,
};

export const ReplacePage = {
  ...makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Replace)
    .play,
};

export const NewWindow = {
  ...makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Window),
  name: '跳转｜Window 在新窗口打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'direct', false, OpenPayUrlMode.Window)
    .play,
};

export const PaymentCredentials = {
  ...makeCheckoutStory('Airwallex', 'payment', false, OpenPayUrlMode.Href),
  name: '官方凭证｜payment 单次支付托管跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'payment', false, OpenPayUrlMode.Href)
    .play,
};

export const RecurringCredentials = {
  ...makeCheckoutStory('Airwallex', 'recurring', false, OpenPayUrlMode.Href),
  name: '官方凭证｜recurring 订阅托管跳转',
  tags: ['sdk-test'],
  play: makeCheckoutStory('Airwallex', 'recurring', false, OpenPayUrlMode.Href)
    .play,
};

export const InitializationFailure = {
  ...makeCheckoutStory('Airwallex', 'initFailure', false, OpenPayUrlMode.Href),
  name: '异常｜官方 Checkout SDK 初始化失败',
  tags: ['sdk-test'],
  play: makeCheckoutStory(
    'Airwallex',
    'initFailure',
    false,
    OpenPayUrlMode.Href
  ).play,
};

export const MissingCredentials = {
  ...makeCheckoutStory(
    'Airwallex',
    'missingCredentials',
    false,
    OpenPayUrlMode.Href
  ),
  name: '边界｜缺少托管必填凭证',
  tags: ['sdk-test'],
  play: makeCheckoutStory(
    'Airwallex',
    'missingCredentials',
    false,
    OpenPayUrlMode.Href
  ).play,
};

export const UnsupportedOpeningMode = {
  ...makeCheckoutStory(
    'Airwallex',
    'unsupportedMode',
    false,
    OpenPayUrlMode.Window
  ),
  name: '边界｜凭证模式拒绝新窗口打开',
  tags: ['sdk-test'],
  play: makeCheckoutStory(
    'Airwallex',
    'unsupportedMode',
    false,
    OpenPayUrlMode.Window
  ).play,
};
