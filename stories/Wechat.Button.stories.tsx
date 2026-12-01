import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Wechat from '../components/Wechat';
import { WechatButtonRef } from '../components/Wechat/interface';
import { WECHAT_URL } from './common';

const metaButton: Meta<typeof Wechat.Button> = {
  title: 'Components/Wechat/Button',
  component: Wechat.Button,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Wechat.Button>;

export const WechatButton: StoryButton = {
  name: '基础｜直接传入二维码内容｜Modal',
  args: {
    modalProps: {
      wechatProps: {
        wechatType: 'qrcode',
        wechatUrl: WECHAT_URL,
      },
    },
  },
};

export const WechatButton_1: StoryButton = {
  name: '基础｜createOrder 获取二维码内容｜Modal',
  render: (args) => {
    return (
      <Wechat.Button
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
        wechatUrl: WECHAT_URL,
      };
    },
  },
};

export const WechatButtonWithRef: StoryButton = {
  name: '基础｜ref 手动打开扫码弹窗',
  render: (args) => <WechatButtonWithRefExample {...args} />,
  args: {
    createOrder: async () => {
      return {
        wechatUrl: WECHAT_URL,
      };
    },
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Wechat', 'direct', 'modal'),
  name: '参数｜直接传入二维码内容',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Wechat', 'create', 'modal'),
  name: '参数｜createOrder 获取二维码内容',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Wechat', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Wechat', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Wechat', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Wechat', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Wechat', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Wechat', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Wechat', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Wechat', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Wechat', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Wechat', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Wechat', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Wechat', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Wechat', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Wechat', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Wechat', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'ref', 'modal').play,
};

export const ModalActionRetry = {
  ...makeButtonStory('Wechat', 'retry'),
  name: '事件｜点击重新支付触发重试回调',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'retry').play,
};

export const ModalActionFinish = {
  ...makeButtonStory('Wechat', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('Wechat', 'finish').play,
};

const WechatButtonWithRefExample = (args: any) => {
  const wechatButtonRef = React.useRef<WechatButtonRef>(null);

  return (
    <Wechat.Button
      ref={wechatButtonRef}
      {...args}
      onClick={() =>
        wechatButtonRef.current?.openModal({
          wechatUrl: WECHAT_URL,
          wechatType: 'qrcode',
          tipText: '通过 ref 打开的弹窗',
        })
      }
      modalProps={{
        ...args.modalProps,
        retryButtonProps: {
          onClick: () => {
            wechatButtonRef.current?.closeModal();
          },
        },
        finishButtonProps: {
          onClick: () => {
            wechatButtonRef.current?.closeModal();
          },
        },
      }}
    />
  );
};
