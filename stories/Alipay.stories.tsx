import { Meta, StoryObj } from '@storybook/react';
import Alipay from '../components/Alipay';
import { ALIPAY_FORM_HTML } from './common';

const metaButton: Meta<typeof Alipay> = {
  title: 'Components/Alipay/Form',
  component: Alipay,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Alipay>;

export const AlipayForm: StoryButton = {
  name: '基础｜直接传入 HTML｜iframe 收银台',
  args: {
    formHtml: ALIPAY_FORM_HTML,
  },
};

import { makeAlipayStory } from './_shared/alipayScenarios';
export const HtmlSize = {
  ...makeAlipayStory('size'),
  name: '展示｜自定义收银台 iframe 尺寸',
  tags: ['sdk-test'],
  play: makeAlipayStory('size').play,
};
export const SemanticSlots = {
  ...makeAlipayStory('slots'),
  name: '展示｜语义区域样式与覆盖优先级',
  tags: ['sdk-test'],
  play: makeAlipayStory('slots').play,
};
export const LoadingFeedback = {
  ...makeAlipayStory('loading'),
  name: '事件｜iframe 加载反馈与回调',
  tags: ['sdk-test'],
  play: makeAlipayStory('loading').play,
};
export const FrameError = {
  ...makeAlipayStory('error'),
  name: '异常｜iframe 可观测的加载错误',
  tags: ['sdk-test'],
  play: makeAlipayStory('error').play,
};
export const UpdateHtml = {
  ...makeAlipayStory('update'),
  name: '参数｜更新支付 HTML 重新加载 iframe',
  tags: ['sdk-test'],
  play: makeAlipayStory('update').play,
};
export const HiddenTip = {
  ...makeAlipayStory('noTip'),
  name: '展示｜隐藏提示文案',
  tags: ['sdk-test'],
  play: makeAlipayStory('noTip').play,
};
