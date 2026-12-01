import { Meta, StoryObj } from '@storybook/react';
import { MWechatButton } from '../components/MWeChat';
import { WECHAT_URL_H5 } from './common';

const metaButton: Meta<typeof MWechatButton> = {
  title: 'Components/MWechat/Button',
  component: MWechatButton,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};

export default metaButton;

type StoryButton = StoryObj<typeof MWechatButton>;

export const MWechatH5: StoryButton = {
  name: '基础｜createOrder 获取 H5 链接｜Mask 蒙层',
  args: {
    displayType: 'mask',
    createOrder: async () => {
      return {
        wechatUrl: WECHAT_URL_H5,
      };
    },
  },
};

export const MWechatH5_1: StoryButton = {
  name: '基础｜直接传入 H5 链接｜确认弹窗',
  args: {
    wechatUrl: WECHAT_URL_H5,
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('MWechat', 'direct', 'modal'),
  name: '参数｜直接传入H5 跳转链接',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('MWechat', 'create', 'modal'),
  name: '参数｜createOrder 获取H5 跳转链接',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('MWechat', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('MWechat', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('MWechat', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('MWechat', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('MWechat', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('MWechat', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'nativeRef', 'modal').play,
};

export const BusinessFailureRetry = {
  ...makeButtonStory('MWechat', 'failure'),
  name: '异常｜业务捕获下单失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'failure').play,
};

export const CreateOrderPriority = {
  ...makeButtonStory('MWechat', 'priority'),
  name: '参数｜createOrder 优先于直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'priority').play,
};

export const RetryConfirmation = {
  ...makeButtonStory('MWechat', 'retry'),
  name: '事件｜点击重新支付通知业务',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'retry').play,
};

export const FinishConfirmation = {
  ...makeButtonStory('MWechat', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'finish').play,
};

export const DirectMask = {
  ...makeButtonStory('MWechat', 'direct', 'mask'),
  name: '参数｜直接传参展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'direct', 'mask').play,
};

export const CreatedMask = {
  ...makeButtonStory('MWechat', 'create', 'mask'),
  name: '参数｜createOrder 返回参数展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MWechat', 'create', 'mask').play,
};
