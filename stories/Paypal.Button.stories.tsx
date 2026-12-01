import { Meta, StoryObj } from '@storybook/react';
import React, { useEffect } from 'react'; // Added missing import for React
import { PaypalButton } from '../components/Paypal';
import { PAYPAL_URL } from './common';

const metaButton: Meta<typeof PaypalButton> = {
  title: 'Components/Paypal/Button',
  component: PaypalButton,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof PaypalButton>;

export const PaypalH5: StoryButton = {
  name: '基础｜createOrder 获取支付链接',
  args: {
    createOrder: async () => {
      return {
        paypalUrl: PAYPAL_URL,
      };
    },
  },
};

export const PaypalPc: StoryButton = {
  name: '基础｜直接传入支付链接',
  args: {
    paypalUrl: PAYPAL_URL,
  },
};

export const PaypalWithPolling: StoryButton = {
  name: '基础｜isPayment 外部状态｜卸载保留窗口',
  args: {
    createOrder: async () => {
      return {
        paypalUrl: PAYPAL_URL,
      };
    },
    isPayment: false, // 初始状态为未支付
    closeWindowOnUnmount: false,
  },
};

// 业务场景示例：通过外部状态控制支付流程
export const PaypalBusinessExample: StoryButton = {
  name: '基础｜定时模拟业务确认｜更新 isPayment',
  render: (args) => <PaypalBusinessExampleExample {...args} />,
  args: {
    closeWindowOnUnmount: false,
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Paypal', 'direct', 'modal'),
  name: '参数｜直接传入支付链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Paypal', 'create', 'modal'),
  name: '参数｜createOrder 获取支付链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Paypal', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Paypal', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Paypal', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Paypal', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Paypal', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Paypal', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Paypal', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Paypal', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Paypal', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Paypal', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Paypal', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Paypal', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Paypal', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Paypal', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Paypal', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'ref', 'modal').play,
};

export const BusinessPaymentConfirmation = {
  ...makeButtonStory('Paypal', 'payment'),
  name: '业务衔接｜确认后更新 isPayment 状态',
  tags: ['sdk-test'],
  play: makeButtonStory('Paypal', 'payment').play,
};

const PaypalBusinessExampleExample = (args: any) => {
  const [paymentStatus, setPaymentStatus] = React.useState(false);

  const handleCreateOrder = async () => {
    // 模拟创建订单
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return { paypalUrl: PAYPAL_URL };
  };

  useEffect(() => {
    // 模拟支付完成后的业务逻辑
    const timer = setTimeout(() => {
      setPaymentStatus(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PaypalButton
      {...args}
      createOrder={handleCreateOrder}
      isPayment={paymentStatus}
    />
  );
};
