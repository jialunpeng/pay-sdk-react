import { Meta, StoryObj } from '@storybook/react';
import { MPixButton } from '../components/MPix';
import { PIX_CODE } from './common';

const metaButton: Meta<typeof MPixButton> = {
  title: 'Components/MPix/Button',
  component: MPixButton,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};

export default metaButton;

type StoryButton = StoryObj<typeof MPixButton>;

export const MPixModal: StoryButton = {
  name: '基础｜createOrder 获取跳转地址｜确认弹窗',
  args: {
    displayType: 'modal',
    createOrder: async () => {
      return {
        pixCode: PIX_CODE,
      };
    },
  },
};

export const MPixMask: StoryButton = {
  name: '基础｜createOrder 获取跳转地址｜Mask 蒙层',
  args: {
    displayType: 'mask',
    createOrder: async () => {
      return {
        pixCode: PIX_CODE,
      };
    },
  },
};

export const MPixModal_1: StoryButton = {
  name: '基础｜直接传入跳转地址｜确认弹窗',
  args: {
    pixCode: PIX_CODE,
  },
};

export const MPixMask_1: StoryButton = {
  name: '基础｜直接传入跳转地址｜Mask 蒙层',
  args: {
    pixCode: PIX_CODE,
    displayType: 'mask',
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('MPix', 'direct', 'modal'),
  name: '参数｜直接传入H5 跳转地址',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('MPix', 'create', 'modal'),
  name: '参数｜createOrder 获取H5 跳转地址',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('MPix', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('MPix', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('MPix', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('MPix', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('MPix', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('MPix', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'nativeRef', 'modal').play,
};

export const BusinessFailureRetry = {
  ...makeButtonStory('MPix', 'failure'),
  name: '异常｜业务捕获下单失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'failure').play,
};

export const CreateOrderPriority = {
  ...makeButtonStory('MPix', 'priority'),
  name: '参数｜createOrder 优先于直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'priority').play,
};

export const RetryConfirmation = {
  ...makeButtonStory('MPix', 'retry'),
  name: '事件｜点击重新支付通知业务',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'retry').play,
};

export const FinishConfirmation = {
  ...makeButtonStory('MPix', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'finish').play,
};

export const DirectMask = {
  ...makeButtonStory('MPix', 'direct', 'mask'),
  name: '参数｜直接传参展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'direct', 'mask').play,
};

export const CreatedMask = {
  ...makeButtonStory('MPix', 'create', 'mask'),
  name: '参数｜createOrder 返回参数展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MPix', 'create', 'mask').play,
};
