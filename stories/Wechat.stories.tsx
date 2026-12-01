import { Meta, StoryObj } from '@storybook/react';
import Wechat from '../components/Wechat';
import { WECHAT_URL } from './common';

const metaButton: Meta<typeof Wechat> = {
  title: 'Components/Wechat/Form',
  component: Wechat,
  tags: ['autodocs'],
};

export default metaButton;

type StoryForm = StoryObj<typeof Wechat>;

export const WechatForm: StoryForm = {
  name: '基础｜直接传入内容生成二维码',
  args: {
    wechatUrl: WECHAT_URL,
  },
};

import { makeQrStory } from './_shared/presentationScenarios';

export const DefaultAppearance = {
  ...makeQrStory('Wechat', 'legacy'),
  name: '展示｜保留原有默认外观',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'legacy').play,
};

export const QrSize = {
  ...makeQrStory('Wechat', 'size'),
  name: '展示｜自定义二维码尺寸',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'size').play,
};

export const QrOverlay = {
  ...makeQrStory('Wechat', 'overlay'),
  name: '展示｜二维码中心覆盖内容',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'overlay').play,
};

export const SemanticSlots = {
  ...makeQrStory('Wechat', 'styles'),
  name: '展示｜语义区域样式与覆盖优先级',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'styles').play,
};

export const GenerationLoading = {
  ...makeQrStory('Wechat', 'slow'),
  name: '状态｜二维码生成中的加载反馈',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'slow').play,
};

export const GenerationFailure = {
  ...makeQrStory('Wechat', 'error'),
  name: '异常｜二维码生成失败的反馈',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'error').play,
};

export const UpdatedCode = {
  ...makeQrStory('Wechat', 'update'),
  name: '参数｜更新支付码后重新生成二维码',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'update').play,
};

export const UnmountDuringGeneration = {
  ...makeQrStory('Wechat', 'unmount'),
  name: '资源｜生成二维码时卸载组件',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'unmount').play,
};

export const HiddenTip = {
  ...makeQrStory('Wechat', 'noTip'),
  name: '展示｜隐藏提示文案',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'noTip').play,
};

export const ImageUrl = {
  ...makeQrStory('Wechat', 'image'),
  name: '参数｜直接使用二维码图片地址',
  tags: ['sdk-test'],
  play: makeQrStory('Wechat', 'image').play,
};
