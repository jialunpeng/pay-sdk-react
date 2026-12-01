import type { Meta } from '@storybook/react';
import { Paypal } from '../components';
import { makePaypalStory } from './_shared/paypalScenarios';
const meta: Meta<typeof Paypal.SmartButton> = {
  title: 'Components/Paypal/SmartButton',
  component: Paypal.SmartButton,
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

export const CreateOrder = {
  ...makePaypalStory('order'),
  name: '流程｜一次性订单创建与批准回调',
  tags: ['sdk-test'],
  play: makePaypalStory('order').play,
};

export const CreateSubscription = {
  ...makePaypalStory('subscription'),
  name: '流程｜订阅创建与批准回调',
  tags: ['sdk-test'],
  play: makePaypalStory('subscription').play,
};

export const SharedProvider = {
  ...makePaypalStory('external'),
  name: '参数｜复用外部 Paypal.Provider',
  tags: ['sdk-test'],
  play: makePaypalStory('external').play,
};

export const MissingProvider = {
  ...makePaypalStory('missing'),
  name: '边界｜缺少 Provider 与脚本配置',
  tags: ['sdk-test'],
  play: makePaypalStory('missing').play,
  parameters: {
    docs: {
      story: { inline: false, height: '160px' },
      description: {
        story:
          '此负例故意缺少 Provider，错误边界显示配置错误；对应开发环境错误日志是预期结果。',
      },
    },
  },
};

export const ScriptLoading = {
  ...makePaypalStory('loading'),
  name: '状态｜官方脚本加载中',
  tags: ['sdk-test'],
  play: makePaypalStory('loading').play,
};

export const ScriptFailure = {
  ...makePaypalStory('scriptError'),
  name: '异常｜官方脚本加载失败',
  tags: ['sdk-test'],
  play: makePaypalStory('scriptError').play,
};

export const OrderFailure = {
  ...makePaypalStory('createError'),
  name: '异常｜createOrder 创建失败',
  tags: ['sdk-test'],
  play: makePaypalStory('createError').play,
};

export const UserCancel = {
  ...makePaypalStory('cancel'),
  name: '取消｜接收官方取消回调',
  tags: ['sdk-test'],
  play: makePaypalStory('cancel').play,
};

export const PaymentError = {
  ...makePaypalStory('error'),
  name: '异常｜接收官方按钮错误回调',
  tags: ['sdk-test'],
  play: makePaypalStory('error').play,
};

export const Disabled = {
  ...makePaypalStory('disabled'),
  name: '状态｜禁用官方支付按钮',
  tags: ['sdk-test'],
  play: makePaypalStory('disabled').play,
};

export const OfficialButtonStyle = {
  ...makePaypalStory('style'),
  name: '展示｜自定义官方按钮样式',
  tags: ['sdk-test'],
  play: makePaypalStory('style').play,
};

export const CurrencyReset = {
  ...makePaypalStory('currency'),
  name: '实例｜更换币种重建 Provider',
  tags: ['sdk-test'],
  play: makePaypalStory('currency').play,
};
