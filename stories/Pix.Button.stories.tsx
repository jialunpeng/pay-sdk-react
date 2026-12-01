import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Pix from '../components/Pix';
import { PixButtonRef } from '../components/Pix/interface';
import { PIX_CODE } from './common';

const metaButton: Meta<typeof Pix.Button> = {
  title: 'Components/Pix/Button',
  component: Pix.Button,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Pix.Button>;

export const PixButton: StoryButton = {
  name: '基础｜直接传入 Pix 支付码｜Modal',
  args: {
    modalProps: {
      pixProps: {
        pixCode: PIX_CODE,
      },
    },
  },
};

export const PixButton_1: StoryButton = {
  name: '基础｜createOrder 获取 Pix 支付码｜Modal',
  render: (args) => {
    return (
      <Pix.Button
        {...args}
        modalProps={{
          ...args.modalProps,
        }}
      />
    );
  },
  args: {
    createOrder: async () => {
      return {
        pixCode: PIX_CODE,
      };
    },
  },
};

const PixButtonWithRefRenderer: React.FC = () => {
  const pixButtonRef = React.useRef<PixButtonRef>(null);

  return (
    <Pix.Button
      ref={pixButtonRef}
      createOrder={async () => {
        return {
          pixCode: PIX_CODE,
        };
      }}
      onClick={() =>
        pixButtonRef.current?.openModal({
          pixCode: PIX_CODE,
          tipText: '通过 ref 打开的弹窗',
        })
      }
      modalProps={{
        retryButtonProps: {
          onClick: () => {
            pixButtonRef.current?.closeModal();
          },
        },
        finishButtonProps: {
          onClick: () => {
            pixButtonRef.current?.closeModal();
          },
        },
      }}
    />
  );
};

export const PixButtonWithRef: StoryButton = {
  name: '基础｜ref 手动打开扫码弹窗',
  render: () => <PixButtonWithRefRenderer />,
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Pix', 'direct', 'modal'),
  name: '参数｜直接传入Pix 支付码',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Pix', 'create', 'modal'),
  name: '参数｜createOrder 获取Pix 支付码',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Pix', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Pix', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Pix', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Pix', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Pix', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Pix', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Pix', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Pix', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Pix', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Pix', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Pix', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Pix', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Pix', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Pix', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Pix', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'ref', 'modal').play,
};

export const ModalActionRetry = {
  ...makeButtonStory('Pix', 'retry'),
  name: '事件｜点击重新支付触发重试回调',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'retry').play,
};

export const ModalActionFinish = {
  ...makeButtonStory('Pix', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('Pix', 'finish').play,
};
