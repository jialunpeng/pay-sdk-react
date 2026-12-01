import { Meta, StoryObj } from '@storybook/react';
import MAlipay from '../components/MAlipay';
import { ALIPAY_FORM_HTML_H5 } from './common';

const metaButton: Meta<typeof MAlipay.Button> = {
  title: 'Components/MAlipay/Button',
  component: MAlipay.Button,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};

export default metaButton;

type StoryButton = StoryObj<typeof MAlipay.Button>;

export const MAlipayH5: StoryButton = {
  name: '基础｜createOrder 获取 H5 表单｜Mask 蒙层',
  args: {
    displayType: 'mask',
    createOrder: async () => {
      return {
        formHtml: ALIPAY_FORM_HTML_H5,
      };
    },
  },
};

export const MAlipayH5_1: StoryButton = {
  name: '基础｜直接传入 H5 表单｜确认弹窗',
  args: {
    formHtml: ALIPAY_FORM_HTML_H5,
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('MAlipay', 'direct', 'modal'),
  name: '参数｜直接传入H5 表单',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('MAlipay', 'create', 'modal'),
  name: '参数｜createOrder 获取H5 表单',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('MAlipay', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('MAlipay', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('MAlipay', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('MAlipay', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('MAlipay', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('MAlipay', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'nativeRef', 'modal').play,
};

export const BusinessFailureRetry = {
  ...makeButtonStory('MAlipay', 'failure'),
  name: '异常｜业务捕获下单失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'failure').play,
};

export const CreateOrderPriority = {
  ...makeButtonStory('MAlipay', 'priority'),
  name: '参数｜createOrder 优先于直接传参',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'priority').play,
};

export const RetryConfirmation = {
  ...makeButtonStory('MAlipay', 'retry'),
  name: '事件｜点击重新支付通知业务',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'retry').play,
};

export const FinishConfirmation = {
  ...makeButtonStory('MAlipay', 'finish'),
  name: '事件｜点击完成通知业务确认',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'finish').play,
};

export const DirectMask = {
  ...makeButtonStory('MAlipay', 'direct', 'mask'),
  name: '参数｜直接传参展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'direct', 'mask').play,
};

export const CreatedMask = {
  ...makeButtonStory('MAlipay', 'create', 'mask'),
  name: '参数｜createOrder 返回参数展示 Mask 蒙层',
  tags: ['sdk-test'],
  play: makeButtonStory('MAlipay', 'create', 'mask').play,
};
