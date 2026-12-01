import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Alipay from '../components/Alipay';
import { AlipayButtonRef } from '../components/Alipay/interface';
import { ALIPAY_FORM_HTML } from './common';

const metaButton: Meta<typeof Alipay.Button> = {
  title: 'Components/Alipay/Button',
  component: Alipay.Button,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Alipay.Button>;

export const AlipayPc: StoryButton = {
  name: '基础｜createOrder 获取 HTML｜Modal',
  args: {
    createOrder: async () => {
      return {
        formHtml: ALIPAY_FORM_HTML,
      };
    },
  },
};

export const AlipayPc_1: StoryButton = {
  name: '基础｜直接传入 HTML｜Modal',
  args: {
    modalProps: {
      alipayProps: {
        formHtml: ALIPAY_FORM_HTML,
      },
    },
  },
};

export const AlipayButtonWithRef: StoryButton = {
  name: '基础｜ref 手动打开 HTML 收银台',
  render: (args) => <AlipayButtonWithRefExample {...args} />,
  args: {
    createOrder: async () => {
      return {
        formHtml: ALIPAY_FORM_HTML,
      };
    },
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Alipay', 'direct', 'modal'),
  name: '参数｜直接传入HTML',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Alipay', 'create', 'modal'),
  name: '参数｜createOrder 获取HTML',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Alipay', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Alipay', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Alipay', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Alipay', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Alipay', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Alipay', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Alipay', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Alipay', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Alipay', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Alipay', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Alipay', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Alipay', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Alipay', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Alipay', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Alipay', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'ref', 'modal').play,
};

export const ModalActionRetry = {
  ...makeButtonStory('Alipay', 'retry'),
  name: '事件｜点击重新支付触发重试回调',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'retry').play,
};

export const ModalActionFinish = {
  ...makeButtonStory('Alipay', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('Alipay', 'finish').play,
};

const AlipayButtonWithRefExample = (_args: any) => {
  const alipayButtonRef = React.useRef<AlipayButtonRef>(null);

  return (
    <div>
      <Alipay.Button
        ref={alipayButtonRef}
        onClick={() =>
          alipayButtonRef.current?.openModal({
            formHtml: ALIPAY_FORM_HTML,
            tipText: '通过 ref 打开的弹窗',
          })
        }
        modalProps={{
          retryButtonProps: {
            onClick: () => {
              alipayButtonRef.current?.closeModal();
            },
          },
          finishButtonProps: {
            onClick: () => {
              alipayButtonRef.current?.closeModal();
            },
          },
        }}
      />
    </div>
  );
};
